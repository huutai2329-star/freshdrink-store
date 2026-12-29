const express = require("express");
const fs = require("fs");
const os = require("os");
const path = require("path");
const crypto = require("crypto");
const pool = require("./db");

const app = express();
app.set("trust proxy", 1);
app.use(express.json({ limit: "5mb" }));

app.get("/api/health", (req, res) => {
  res.json({ ok: true, time: new Date().toISOString() });
});

// Cho phép truy cập từ điện thoại qua mạng LAN hoặc HTTPS Tunnel
app.use((req, res, next) => {
  const origin = req.headers.origin;
  if (origin) {
    const isAllowed =
      /^https:\/\//i.test(origin) ||
      /^http:\/\/(localhost|127\.0\.0\.1|192\.168\.\d+\.\d+|10\.\d+\.\d+\.\d+|172\.(1[6-9]|2\d|3[01])\.\d+\.\d+)(:\d+)?$/i.test(origin);
    if (isAllowed) {
      res.setHeader("Access-Control-Allow-Origin", origin);
      res.setHeader("Access-Control-Allow-Credentials", "true");
      res.setHeader("Vary", "Origin");
    }
    res.setHeader("Access-Control-Allow-Methods", "GET,POST,PUT,PATCH,DELETE,OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
  }
  if (req.method === "OPTIONS") {
    return res.sendStatus(204);
  }
  next();
});

const REVIEW_UPLOAD_DIR = path.join(__dirname, "images", "reviews");

function saveReviewImage(dataUrl) {
  if (!dataUrl) return null;
  const match = /^data:image\/(png|jpeg|jpg|webp|gif);base64,([A-Za-z0-9+/=]+)$/i.exec(String(dataUrl).trim());
  if (!match) throw bad("Ảnh đánh giá không đúng định dạng (chỉ hỗ trợ PNG, JPG, WEBP, GIF)");
  const extRaw = match[1].toLowerCase();
  const ext = extRaw === "jpeg" ? "jpg" : extRaw;
  const buf = Buffer.from(match[2], "base64");
  if (!buf.length) throw bad("Tệp ảnh trống");
  if (buf.length > 3 * 1024 * 1024) throw bad("Ảnh đánh giá vượt quá 3MB");

  fs.mkdirSync(REVIEW_UPLOAD_DIR, { recursive: true });
  const filename = `rev-${Date.now().toString(36)}-${crypto.randomBytes(4).toString("hex")}.${ext}`;
  fs.writeFileSync(path.join(REVIEW_UPLOAD_DIR, filename), buf);
  return `images/reviews/${filename}`;
}

function removeReviewImage(imageUrl) {
  if (!imageUrl || !String(imageUrl).startsWith("images/reviews/")) return;
  const full = path.resolve(__dirname, imageUrl);
  if (!full.startsWith(REVIEW_UPLOAD_DIR + path.sep)) return;
  try {
    if (fs.existsSync(full)) fs.unlinkSync(full);
  } catch {
    // Bỏ qua nếu không xóa được file ảnh cũ
  }
}

// ---------- Tiện ích ----------
const genCode = prefix =>
  prefix + "-" + Date.now().toString(36).toUpperCase().slice(-6) +
  Math.floor(Math.random() * 36).toString(36).toUpperCase();

const wrap = fn => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(err => {
    console.error(err);
    res.status(err.status || 500).json({ error: err.status ? err.message : "Lỗi máy chủ" });
  });

const bad = (msg, status = 400) => Object.assign(new Error(msg), { status });

const ORDER_STATUSES = ["Mới", "Đang giao", "Hoàn tất", "Đã hủy"];
const PAYMENTS = ["Tiền mặt", "Chuyển khoản QR"];
const ICES = ["Đá chung", "Đá riêng", "Không đá"];
const SESSION_COOKIE = "fds_session";

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(String(password), salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

function verifyPassword(password, stored) {
  if (!stored || !stored.includes(":")) return false;
  const [salt, keyHex] = stored.split(":");
  if (!salt || !keyHex) return false;
  const derived = crypto.scryptSync(String(password), salt, 64);
  const keyBuf = Buffer.from(keyHex, "hex");
  if (derived.length !== keyBuf.length) return false;
  return crypto.timingSafeEqual(derived, keyBuf);
}

function parseCookies(req) {
  const header = req.headers.cookie || "";
  const out = {};
  for (const part of header.split(";")) {
    const idx = part.indexOf("=");
    if (idx === -1) continue;
    const k = part.slice(0, idx).trim();
    const v = part.slice(idx + 1).trim();
    if (k) {
      try { out[k] = decodeURIComponent(v); } catch { out[k] = v; }
    }
  }
  return out;
}

function setSessionCookie(res, token, days) {
  const maxAge = days * 24 * 60 * 60;
  res.setHeader(
    "Set-Cookie",
    `${SESSION_COOKIE}=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}`
  );
}

function clearSessionCookie(res) {
  res.setHeader(
    "Set-Cookie",
    `${SESSION_COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`
  );
}

function publicUser(u) {
  if (!u) return null;
  return {
    id: u.id,
    fullName: u.full_name,
    email: u.email,
    phone: u.phone || "",
    address: u.address || "",
    role: u.role,
    createdAt: u.created_at
  };
}

async function createSession(userId, days = 7) {
  const token = crypto.randomBytes(32).toString("hex");
  const expiresAt = new Date(Date.now() + days * 24 * 60 * 60 * 1000);
  await pool.query(
    "INSERT INTO user_sessions (token, user_id, expires_at) VALUES (?,?,?)",
    [token, userId, expiresAt]
  );
  return token;
}

app.use(wrap(async (req, res, next) => {
  const cookies = parseCookies(req);
  const authHeader = req.headers.authorization || "";
  const bearer = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : "";
  const token = cookies[SESSION_COOKIE] || bearer || "";
  if (token) {
    const [rows] = await pool.query(
      `SELECT u.id, u.full_name, u.email, u.phone, u.address, u.password_hash, u.role, u.created_at
       FROM user_sessions s
       JOIN users u ON u.id = s.user_id
       WHERE s.token = ? AND s.expires_at > NOW()
       LIMIT 1`,
      [token]
    );
    if (rows.length) {
      req.user = rows[0];
      req.sessionToken = token;
    }
  }
  next();
}));

function requireAuth(req, res, next) {
  if (!req.user) {
    return res.status(401).json({ error: "Vui lòng đăng nhập để tiếp tục" });
  }
  next();
}

function requireAdmin(req, res, next) {
  if (!req.user) {
    return res.status(401).json({ error: "Vui lòng đăng nhập tài khoản quản trị viên" });
  }
  if (req.user.role !== "admin") {
    return res.status(403).json({ error: "Tài khoản khách hàng không có quyền truy cập chức năng quản lý" });
  }
  next();
}

const COUPON_SCOPES = ["all", "member_only", "member_silver", "member_gold"];

async function computeMemberTier(user, conn = pool) {
  if (!user) return null;
  const phone = String(user.phone || "").trim();
  const [[row]] = await conn.query(
    `SELECT COALESCE(SUM(total), 0) AS spent
     FROM orders
     WHERE status = 'Hoàn tất'
       AND (user_id = ? OR (? <> '' AND user_id IS NULL AND phone = ?))`,
    [user.id, phone, phone]
  );
  const spent = Number(row && row.spent) || 0;
  if (spent >= 500000) {
    return { tier: "gold", label: "Vàng", spent, nextLabel: null, nextThreshold: 500000, remaining: 0 };
  }
  if (spent >= 200000) {
    return { tier: "silver", label: "Bạc", spent, nextLabel: "Vàng", nextThreshold: 500000, remaining: 500000 - spent };
  }
  return { tier: "bronze", label: "Đồng", spent, nextLabel: "Bạc", nextThreshold: 200000, remaining: 200000 - spent };
}

function checkCouponScopeAccess(scope, user, membership) {
  const s = COUPON_SCOPES.includes(scope) ? scope : "all";
  if (s === "all") return null;
  if (!user) return "Mã khuyến mãi này chỉ dành cho thành viên. Vui lòng đăng nhập để sử dụng.";
  const tier = membership ? membership.tier : "bronze";
  if (s === "member_silver" && tier === "bronze") {
    return "Mã này chỉ dành cho thành viên hạng Bạc trở lên (chi tiêu hoàn tất từ 200.000₫).";
  }
  if (s === "member_gold" && tier !== "gold") {
    return "Mã này độc quyền cho thành viên hạng Vàng (chi tiêu hoàn tất từ 500.000₫).";
  }
  return null;
}

// ---------- XÁC THỰC & TÀI KHOẢN ----------
app.get("/api/auth/me", wrap(async (req, res) => {
  const membership = req.user ? await computeMemberTier(req.user) : null;
  res.json({ user: publicUser(req.user), membership });
}));

app.post("/api/auth/register", wrap(async (req, res) => {
  const body = req.body || {};
  const fullName = String(body.fullName || body.name || "").trim();
  const email = String(body.email || "").trim().toLowerCase();
  const phone = String(body.phone || "").trim();
  const address = String(body.address || "").trim();
  const password = String(body.password || "");

  if (!fullName) throw bad("Vui lòng nhập họ và tên");
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw bad("Email không hợp lệ");
  if (password.length < 6) throw bad("Mật khẩu phải có ít nhất 6 ký tự");

  const [exists] = await pool.query("SELECT id FROM users WHERE email = ? LIMIT 1", [email]);
  if (exists.length) throw bad("Email này đã được đăng ký, vui lòng đăng nhập hoặc dùng email khác", 409);

  const passwordHash = hashPassword(password);
  const [r] = await pool.query(
    `INSERT INTO users (full_name, email, phone, address, password_hash, role)
     VALUES (?,?,?,?,?,'customer')`,
    [fullName, email, phone || null, address || null, passwordHash]
  );

  const [rows] = await pool.query("SELECT * FROM users WHERE id = ?", [r.insertId]);
  const user = rows[0];
  const token = await createSession(user.id, 7);
  setSessionCookie(res, token, 7);
  res.status(201).json({ user: publicUser(user) });
}));

app.post("/api/auth/login", wrap(async (req, res) => {
  const body = req.body || {};
  const email = String(body.email || "").trim().toLowerCase();
  const password = String(body.password || "");
  const remember = Boolean(body.remember);

  if (!email || !password) throw bad("Vui lòng nhập đầy đủ email và mật khẩu");

  const [rows] = await pool.query("SELECT * FROM users WHERE email = ? LIMIT 1", [email]);
  if (!rows.length || !verifyPassword(password, rows[0].password_hash)) {
    throw bad("Email hoặc mật khẩu không chính xác", 401);
  }

  const user = rows[0];
  const days = remember ? 30 : 1;
  const token = await createSession(user.id, days);
  setSessionCookie(res, token, days);
  res.json({ user: publicUser(user) });
}));

app.post("/api/auth/logout", wrap(async (req, res) => {
  if (req.sessionToken) {
    await pool.query("DELETE FROM user_sessions WHERE token = ?", [req.sessionToken]);
  }
  clearSessionCookie(res);
  res.json({ ok: true });
}));

const updateProfileHandler = wrap(async (req, res) => {
  const body = req.body || {};
  const fullName = String(body.fullName || body.name || "").trim();
  const phone = String(body.phone || "").trim();
  const address = String(body.address || "").trim();
  const currentPassword = String(body.currentPassword || "");
  const newPassword = String(body.newPassword || "");

  if (!fullName) throw bad("Họ và tên không được để trống");

  let nextHash = req.user.password_hash;
  if (newPassword) {
    if (newPassword.length < 6) throw bad("Mật khẩu mới phải có ít nhất 6 ký tự");
    if (!currentPassword) throw bad("Vui lòng nhập mật khẩu hiện tại để đổi mật khẩu");
    if (!verifyPassword(currentPassword, req.user.password_hash)) {
      throw bad("Mật khẩu hiện tại không đúng");
    }
    nextHash = hashPassword(newPassword);
  }

  await pool.query(
    "UPDATE users SET full_name = ?, phone = ?, address = ?, password_hash = ? WHERE id = ?",
    [fullName, phone || null, address || null, nextHash, req.user.id]
  );

  const [rows] = await pool.query("SELECT * FROM users WHERE id = ?", [req.user.id]);
  res.json({ user: publicUser(rows[0]) });
});

app.put("/api/auth/profile", requireAuth, updateProfileHandler);
app.patch("/api/auth/profile", requireAuth, updateProfileHandler);

app.get("/api/my-orders", requireAuth, wrap(async (req, res) => {
  if (req.user.phone) {
    return res.json(
      await loadOrders("WHERE user_id = ? OR (user_id IS NULL AND phone = ?)", [req.user.id, req.user.phone])
    );
  }
  res.json(await loadOrders("WHERE user_id = ?", [req.user.id]));
}));

// ---------- ĐƠN HÀNG ----------
async function loadOrders(where = "", params = []) {
  const [orders] = await pool.query(
    `SELECT id, code, customer_name, phone, address, payment_method, ice_option,
            coupon_code, subtotal, discount, total, status, created_at
     FROM orders ${where} ORDER BY created_at DESC, id DESC`, params);
  if (!orders.length) return [];
  const [items] = await pool.query(
    `SELECT order_id, product_id, product_name, price, qty FROM order_items WHERE order_id IN (?)`,
    [orders.map(o => o.id)]);
  return orders.map(o => ({
    code: o.code,
    time: o.created_at,
    created_at: o.created_at,
    name: o.customer_name,
    phone: o.phone,
    address: o.address,
    payment: o.payment_method,
    ice: o.ice_option,
    coupon: o.coupon_code || "",
    subtotal: o.subtotal,
    discount: o.discount,
    total: o.total,
    status: o.status,
    items: items.filter(i => i.order_id === o.id)
      .map(i => ({ id: i.product_id, name: i.product_name, price: i.price, qty: i.qty }))
  }));
}

app.get("/api/orders", requireAdmin, wrap(async (req, res) => {
  res.json(await loadOrders());
}));

let couponsSchemaReady = false;
async function ensureCouponsSchema() {
  if (couponsSchemaReady) return;
  await pool.query(`
    CREATE TABLE IF NOT EXISTS custom_coupons (
      code VARCHAR(30) PRIMARY KEY,
      discount_type ENUM('percent','fixed') NOT NULL DEFAULT 'percent',
      discount_value INT UNSIGNED NOT NULL,
      max_uses INT UNSIGNED NULL,
      used_count INT UNSIGNED NOT NULL DEFAULT 0,
      scope VARCHAR(30) NOT NULL DEFAULT 'all',
      is_active TINYINT(1) NOT NULL DEFAULT 1,
      created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) ENGINE=InnoDB
  `);
  const [scopeCol] = await pool.query("SHOW COLUMNS FROM custom_coupons LIKE 'scope'");
  if (!scopeCol.length) {
    await pool.query("ALTER TABLE custom_coupons ADD COLUMN scope VARCHAR(30) NOT NULL DEFAULT 'all' AFTER used_count");
  }
  const [[couponCount]] = await pool.query("SELECT COUNT(*) AS cnt FROM custom_coupons");
  if (couponCount.cnt === 0) {
    await pool.query(`
      INSERT IGNORE INTO custom_coupons (code, discount_type, discount_value, max_uses, used_count, scope, is_active) VALUES
        ('TVMOI10', 'percent', 10, 50, 0, 'member_only', 1),
        ('BAC15',   'percent', 15, 30, 0, 'member_silver', 1),
        ('VANG25K', 'fixed',   25000, 20, 0, 'member_gold', 1)
    `);
  }
  const [fks] = await pool.query(`
    SELECT CONSTRAINT_NAME
    FROM information_schema.KEY_COLUMN_USAGE
    WHERE TABLE_SCHEMA = DATABASE()
      AND TABLE_NAME = 'orders'
      AND COLUMN_NAME = 'coupon_code'
      AND REFERENCED_TABLE_NAME IS NOT NULL
  `);
  for (const fk of fks) {
    await pool.query(`ALTER TABLE orders DROP FOREIGN KEY \`${fk.CONSTRAINT_NAME}\``);
  }
  couponsSchemaReady = true;
}

function mapCouponRow(r) {
  return {
    code: r.code,
    type: r.discount_type,
    value: Number(r.discount_value) || 0,
    maxUses: r.max_uses === null || r.max_uses === undefined ? null : Number(r.max_uses),
    usedCount: Math.max(0, Number(r.used_count) || 0),
    scope: COUPON_SCOPES.includes(r.scope) ? r.scope : "all",
    active: Boolean(Number(r.is_active))
  };
}

app.get("/api/coupons", wrap(async (req, res) => {
  await ensureCouponsSchema();
  const [rows] = await pool.query(
    "SELECT code, discount_type, discount_value, max_uses, used_count, scope, is_active FROM custom_coupons ORDER BY created_at DESC"
  );
  res.json(rows.map(mapCouponRow));
}));

app.post("/api/coupons", requireAdmin, wrap(async (req, res) => {
  await ensureCouponsSchema();
  const body = req.body || {};
  const code = String(body.code || "").trim().toUpperCase();
  const type = body.type === "fixed" ? "fixed" : "percent";
  const value = Math.floor(Number(body.value));
  const maxUsesRaw = body.maxUses ?? body.quantity;
  const maxUses = maxUsesRaw === null || maxUsesRaw === undefined || maxUsesRaw === "" ? null : Math.floor(Number(maxUsesRaw));
  const scope = COUPON_SCOPES.includes(body.scope) ? body.scope : "all";

  if (!code || code.length > 30) throw bad("Mã giảm giá không hợp lệ (tối đa 30 ký tự)");
  if (!Number.isFinite(value) || value <= 0) throw bad("Mức giảm phải lớn hơn 0");
  if (type === "percent" && value > 100) throw bad("Mức giảm phần trăm không được vượt quá 100%");
  if (maxUses !== null && (!Number.isFinite(maxUses) || maxUses <= 0)) {
    throw bad("Số lượng lượt sử dụng phải lớn hơn 0");
  }

  await pool.query(
    `INSERT INTO custom_coupons (code, discount_type, discount_value, max_uses, used_count, scope, is_active)
     VALUES (?, ?, ?, ?, 0, ?, 1)
     ON DUPLICATE KEY UPDATE
       discount_type = VALUES(discount_type),
       discount_value = VALUES(discount_value),
       max_uses = VALUES(max_uses),
       scope = VALUES(scope)`,
    [code, type, value, maxUses, scope]
  );
  const [rows] = await pool.query("SELECT * FROM custom_coupons WHERE code = ?", [code]);
  res.status(201).json(mapCouponRow(rows[0]));
}));

app.patch("/api/coupons/:code/toggle", requireAdmin, wrap(async (req, res) => {
  await ensureCouponsSchema();
  const code = String(req.params.code || "").trim().toUpperCase();
  const [r] = await pool.query("UPDATE custom_coupons SET is_active = 1 - is_active WHERE code = ?", [code]);
  if (!r.affectedRows) return res.status(404).json({ error: "Không tìm thấy mã giảm giá" });
  const [rows] = await pool.query("SELECT * FROM custom_coupons WHERE code = ?", [code]);
  res.json(mapCouponRow(rows[0]));
}));

app.delete("/api/coupons/:code", requireAdmin, wrap(async (req, res) => {
  await ensureCouponsSchema();
  const code = String(req.params.code || "").trim().toUpperCase();
  await pool.query("DELETE FROM custom_coupons WHERE code = ?", [code]);
  res.json({ ok: true });
}));

app.delete("/api/coupons", requireAdmin, wrap(async (req, res) => {
  await ensureCouponsSchema();
  await pool.query("DELETE FROM custom_coupons");
  res.json({ ok: true });
}));

app.post("/api/orders", wrap(async (req, res) => {
  await ensureCouponsSchema();
  const { name, phone, address, payment, ice, coupon, customCoupon, items } = req.body || {};
  if (!name || !phone || !address) throw bad("Thiếu thông tin giao hàng");
  if (!Array.isArray(items) || !items.length) throw bad("Giỏ hàng trống");
  const pay = PAYMENTS.includes(payment) ? payment : "Tiền mặt";
  const iceOpt = ICES.includes(ice) ? ice : "Đá chung";

  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();

    // Lấy giá + danh mục từ DB (không tin giá do trình duyệt gửi)
    const ids = items.map(i => Number(i.id));
    const [prods] = await conn.query(
      "SELECT id, name, price, category_id FROM products WHERE id IN (?) AND is_active = 1", [ids]);
    const map = new Map(prods.map(p => [p.id, p]));

    // Kiểm tra mã giảm giá: ưu đãi theo ngày hoặc mã tự tạo trong custom_coupons
    const upperCoupon = coupon ? String(coupon).trim().toUpperCase() : "";
    let deal = null, dealCats = [], dbCustom = null;
    if (upperCoupon) {
      const [d] = await conn.query(
        "SELECT * FROM daily_deals WHERE code = ? AND day_of_week = ?",
        [upperCoupon, new Date().getDay()]);
      if (d.length) {
        deal = d[0];
        const [dc] = await conn.query(
          "SELECT category_id FROM daily_deal_categories WHERE deal_id = ?", [deal.id]);
        dealCats = dc.map(x => x.category_id);
      } else {
        const [cc] = await conn.query(
          "SELECT * FROM custom_coupons WHERE code = ? FOR UPDATE",
          [upperCoupon]
        );
        if (cc.length) {
          dbCustom = cc[0];
          if (!Number(dbCustom.is_active)) throw bad(`Mã ${upperCoupon} hiện đang tạm tắt`);
          if (dbCustom.max_uses !== null && Number(dbCustom.used_count) >= Number(dbCustom.max_uses)) {
            throw bad("Mã giảm giá đã hết lượt sử dụng");
          }
          const membership = req.user ? await computeMemberTier(req.user, conn) : null;
          const scopeErr = checkCouponScopeAccess(dbCustom.scope, req.user, membership);
          if (scopeErr) throw bad(scopeErr, req.user ? 403 : 401);
        }
      }
    }

    let subtotal = 0, discount = 0;
    const lines = items.map(i => {
      const p = map.get(Number(i.id));
      const qty = Math.floor(Number(i.qty));
      if (!p || !(qty > 0)) throw bad("Sản phẩm hoặc số lượng không hợp lệ");
      subtotal += p.price * qty;
      if (deal && (deal.applies_to_all || dealCats.includes(p.category_id))) {
        discount += Math.round(p.price * qty * deal.percent / 100);
      }
      return { id: p.id, name: p.name, price: p.price, qty };
    });

    let usedCouponCode = deal && discount > 0 ? deal.code : null;
    let usedCustomDbCode = null;
    if (!deal && dbCustom) {
      const cVal = Number(dbCustom.discount_value) || 0;
      if (dbCustom.discount_type === "percent" && cVal > 0) {
        discount = Math.round(subtotal * Math.min(100, cVal) / 100);
      } else if (dbCustom.discount_type === "fixed" && cVal > 0) {
        discount = Math.min(subtotal, Math.round(cVal));
      }
      if (discount > 0) {
        usedCouponCode = dbCustom.code;
        usedCustomDbCode = dbCustom.code;
      }
    } else if (!deal && customCoupon && upperCoupon) {
      const cCode = String(customCoupon.code || "").trim().toUpperCase();
      const cVal = Number(customCoupon.value) || 0;
      if (cCode === upperCoupon && cVal > 0) {
        if (customCoupon.type === "percent") {
          discount = Math.round(subtotal * Math.min(100, cVal) / 100);
        } else if (customCoupon.type === "fixed") {
          discount = Math.min(subtotal, Math.round(cVal));
        }
        if (discount > 0) usedCouponCode = cCode;
      }
    }

    const total = Math.max(0, subtotal - discount);
    const code = genCode("DH");
    const userId = req.user ? req.user.id : null;
    const [r] = await conn.query(
      `INSERT INTO orders (code, user_id, customer_name, phone, address, payment_method, ice_option,
                           coupon_code, subtotal, discount, total)
       VALUES (?,?,?,?,?,?,?,?,?,?,?)`,
      [code, userId, String(name).trim(), String(phone).trim(), String(address).trim(), pay, iceOpt,
       usedCouponCode, subtotal, discount, total]);
    await conn.query(
      "INSERT INTO order_items (order_id, product_id, product_name, price, qty) VALUES ?",
      [lines.map(l => [r.insertId, l.id, l.name, l.price, l.qty])]);

    if (usedCustomDbCode) {
      await conn.query(
        "UPDATE custom_coupons SET used_count = used_count + 1 WHERE code = ?",
        [usedCustomDbCode]
      );
    }

    await conn.commit();
    res.status(201).json({ code, payment: pay, ice: iceOpt, subtotal, discount, total, coupon: usedCouponCode || "" });
  } catch (e) {
    await conn.rollback();
    throw e;
  } finally {
    conn.release();
  }
}));

app.patch("/api/orders/:code/status", requireAdmin, wrap(async (req, res) => {
  const { status } = req.body || {};
  if (!ORDER_STATUSES.includes(status)) throw bad("Trạng thái không hợp lệ");
  const [r] = await pool.query("UPDATE orders SET status = ? WHERE code = ?", [status, req.params.code]);
  if (!r.affectedRows) return res.status(404).json({ error: "Không tìm thấy đơn" });
  res.json({ ok: true });
}));

app.delete("/api/orders/:code", requireAdmin, wrap(async (req, res) => {
  await pool.query("DELETE FROM orders WHERE code = ?", [req.params.code]);
  res.json({ ok: true });
}));

app.delete("/api/orders", requireAdmin, wrap(async (req, res) => {
  await pool.query("DELETE FROM orders");
  res.json({ ok: true });
}));

// ---------- VỊ TRÍ TUYỂN DỤNG & HỒ SƠ ỨNG TUYỂN ----------
let jobPositionsReady = false;
async function ensureJobPositionsSchema() {
  if (jobPositionsReady) return;
  const [cols] = await pool.query("SHOW COLUMNS FROM job_positions LIKE 'is_active'");
  if (!cols.length) {
    await pool.query("ALTER TABLE job_positions ADD COLUMN is_active TINYINT(1) NOT NULL DEFAULT 1 AFTER description");
  }
  jobPositionsReady = true;
}

function parseIsActive(val, defaultVal = 1) {
  if (val === undefined || val === null) return defaultVal;
  if (typeof val === "boolean") return val ? 1 : 0;
  if (typeof val === "number") return val === 0 ? 0 : 1;
  const s = String(val).trim().toLowerCase();
  if (s === "false" || s === "0" || s === "no" || s === "off" || s === "") return 0;
  return 1;
}

function mapJobRow(r) {
  return {
    id: r.id,
    title: r.title,
    type: r.job_type,
    salary: r.salary,
    icon: r.icon || "bi-briefcase",
    desc: r.description || "",
    isActive: r.is_active === undefined ? true : Boolean(Number(r.is_active))
  };
}

app.get("/api/jobs", wrap(async (req, res) => {
  await ensureJobPositionsSchema();
  const includeAll = req.query.all === "1" && req.user && req.user.role === "admin";
  const sql = includeAll
    ? "SELECT id, title, job_type, salary, icon, description, is_active FROM job_positions ORDER BY id ASC"
    : "SELECT id, title, job_type, salary, icon, description, is_active FROM job_positions WHERE is_active = 1 ORDER BY id ASC";
  const [rows] = await pool.query(sql);
  res.json(rows.map(mapJobRow));
}));

app.post("/api/jobs", requireAdmin, wrap(async (req, res) => {
  await ensureJobPositionsSchema();
  const body = req.body || {};
  const title = String(body.title || "").trim();
  const type = String(body.type || "").trim();
  const salary = String(body.salary || "").trim();
  const icon = String(body.icon || "bi-briefcase").trim() || "bi-briefcase";
  const desc = String(body.desc || "").trim();
  const isActive = parseIsActive(body.isActive, 1);

  if (!title || !type || !salary) throw bad("Vui lòng nhập đầy đủ tên vị trí, ca làm và mức lương");

  const [dup] = await pool.query("SELECT id FROM job_positions WHERE title = ? LIMIT 1", [title]);
  if (dup.length) throw bad("Tên vị trí tuyển dụng đã tồn tại", 409);

  const [r] = await pool.query(
    `INSERT INTO job_positions (title, job_type, salary, icon, description, is_active)
     VALUES (?,?,?,?,?,?)`,
    [title, type, salary, icon, desc || null, isActive]
  );
  const [rows] = await pool.query("SELECT * FROM job_positions WHERE id = ?", [r.insertId]);
  res.status(201).json(mapJobRow(rows[0]));
}));

app.put("/api/jobs/:id", requireAdmin, wrap(async (req, res) => {
  await ensureJobPositionsSchema();
  const jobId = Number(req.params.id);
  if (!Number.isInteger(jobId) || jobId <= 0) throw bad("Mã vị trí không hợp lệ");

  const body = req.body || {};
  const title = String(body.title || "").trim();
  const type = String(body.type || "").trim();
  const salary = String(body.salary || "").trim();
  const icon = String(body.icon || "bi-briefcase").trim() || "bi-briefcase";
  const desc = String(body.desc || "").trim();
  const isActive = parseIsActive(body.isActive, 1);

  if (!title || !type || !salary) throw bad("Vui lòng nhập đầy đủ tên vị trí, ca làm và mức lương");

  const [exists] = await pool.query("SELECT id FROM job_positions WHERE id = ? LIMIT 1", [jobId]);
  if (!exists.length) return res.status(404).json({ error: "Không tìm thấy vị trí tuyển dụng" });

  const [dup] = await pool.query("SELECT id FROM job_positions WHERE title = ? AND id <> ? LIMIT 1", [title, jobId]);
  if (dup.length) throw bad("Tên vị trí tuyển dụng đã tồn tại", 409);

  await pool.query(
    `UPDATE job_positions
     SET title = ?, job_type = ?, salary = ?, icon = ?, description = ?, is_active = ?
     WHERE id = ?`,
    [title, type, salary, icon, desc || null, isActive, jobId]
  );
  const [rows] = await pool.query("SELECT * FROM job_positions WHERE id = ?", [jobId]);
  res.json(mapJobRow(rows[0]));
}));

app.delete("/api/jobs/:id", requireAdmin, wrap(async (req, res) => {
  await ensureJobPositionsSchema();
  const jobId = Number(req.params.id);
  if (!Number.isInteger(jobId) || jobId <= 0) throw bad("Mã vị trí không hợp lệ");

  const [[ref]] = await pool.query("SELECT COUNT(*) AS cnt FROM job_applications WHERE position_id = ?", [jobId]);
  if (ref.cnt > 0) {
    throw bad("Vị trí này đã có hồ sơ ứng tuyển. Vui lòng tắt trạng thái tuyển thay vì xóa.");
  }
  const [r] = await pool.query("DELETE FROM job_positions WHERE id = ?", [jobId]);
  if (!r.affectedRows) return res.status(404).json({ error: "Không tìm thấy vị trí tuyển dụng" });
  res.json({ ok: true });
}));

app.get("/api/applications", requireAdmin, wrap(async (req, res) => {
  const [rows] = await pool.query(
    `SELECT a.code, a.created_at, a.full_name, a.phone, a.email, p.title AS position,
            a.experience, a.shift, a.note, a.cv_file, a.status
     FROM job_applications a JOIN job_positions p ON p.id = a.position_id
     ORDER BY a.created_at DESC, a.id DESC`);
  res.json(rows.map(a => ({
    code: a.code, time: a.created_at, name: a.full_name, phone: a.phone, email: a.email || "",
    position: a.position, exp: a.experience, shift: a.shift, note: a.note || "",
    cv: a.cv_file || "", status: a.status
  })));
}));

app.post("/api/applications", wrap(async (req, res) => {
  await ensureJobPositionsSchema();
  const { name, phone, email, position, exp, shift, note, cv } = req.body || {};
  if (!name || !phone || !position) throw bad("Thiếu thông tin ứng tuyển");
  const [pos] = await pool.query("SELECT id, is_active FROM job_positions WHERE title = ?", [position]);
  if (!pos.length) throw bad("Vị trí tuyển dụng không tồn tại");
  if (!pos[0].is_active) throw bad("Vị trí này hiện đang tạm dừng tuyển dụng");
  const code = genCode("CV");
  await pool.query(
    `INSERT INTO job_applications (code, full_name, phone, email, position_id, experience, shift, note, cv_file)
     VALUES (?,?,?,?,?,?,?,?,?)`,
    [code, String(name).trim(), String(phone).trim(), email || null, pos[0].id,
     exp || "Chưa có kinh nghiệm", shift || "Toàn thời gian", note || null, cv || null]);
  res.status(201).json({ code });
}));

app.delete("/api/applications/:code", requireAdmin, wrap(async (req, res) => {
  await pool.query("DELETE FROM job_applications WHERE code = ?", [req.params.code]);
  res.json({ ok: true });
}));

app.delete("/api/applications", requireAdmin, wrap(async (req, res) => {
  await pool.query("DELETE FROM job_applications");
  res.json({ ok: true });
}));

// ---------- THÔNG TIN QUÁN & LIÊN HỆ ----------
const DEFAULT_STORE_INFO = {
  storeName: "FreshDrink Store",
  address: "Trường Đại học Công nghệ Thông tin và Truyền thông Việt - Hàn (VKU), 470 Trần Đại Nghĩa, P. Hòa Quý, Q. Ngũ Hành Sơn, TP. Đà Nẵng",
  phone: "089 642 1115",
  email: "tainh.25it@vku.udn.vn",
  openHours: "7:00 - 22:00 (Tất cả các ngày)",
  facebook: "https://www.facebook.com/huutai.nguyen.56808995?locale=vi_VN",
  zalo: "https://zalo.me/0896421115",
  instagram: "https://www.instagram.com/hur_twr/",
  tiktok: "https://www.tiktok.com/@nhtttttzzz"
};

let storeInfoReady = false;
async function ensureStoreInfoTable() {
  if (storeInfoReady) return;
  await pool.query(`
    CREATE TABLE IF NOT EXISTS store_info (
      id TINYINT UNSIGNED PRIMARY KEY DEFAULT 1,
      store_name VARCHAR(150) NOT NULL,
      address VARCHAR(255) NOT NULL,
      phone VARCHAR(30) NOT NULL,
      email VARCHAR(150) NOT NULL,
      open_hours VARCHAR(150) NOT NULL,
      facebook_url VARCHAR(300) NULL,
      zalo_url VARCHAR(300) NULL,
      instagram_url VARCHAR(300) NULL,
      tiktok_url VARCHAR(300) NULL,
      updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) ENGINE=InnoDB
  `);
  await pool.query(
    `INSERT IGNORE INTO store_info (id, store_name, address, phone, email, open_hours, facebook_url, zalo_url, instagram_url, tiktok_url)
     VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      DEFAULT_STORE_INFO.storeName,
      DEFAULT_STORE_INFO.address,
      DEFAULT_STORE_INFO.phone,
      DEFAULT_STORE_INFO.email,
      DEFAULT_STORE_INFO.openHours,
      DEFAULT_STORE_INFO.facebook,
      DEFAULT_STORE_INFO.zalo,
      DEFAULT_STORE_INFO.instagram,
      DEFAULT_STORE_INFO.tiktok
    ]
  );
  storeInfoReady = true;
}

function sanitizeHttpUrl(val) {
  const s = String(val || "").trim();
  if (!s) return "";
  if (!/^https?:\/\//i.test(s)) throw bad("Liên kết mạng xã hội phải bắt đầu bằng http:// hoặc https://");
  return s.slice(0, 300);
}

function mapStoreInfoRow(row) {
  if (!row) return { ...DEFAULT_STORE_INFO };
  return {
    storeName: row.store_name || DEFAULT_STORE_INFO.storeName,
    address: row.address || DEFAULT_STORE_INFO.address,
    phone: row.phone || DEFAULT_STORE_INFO.phone,
    email: row.email || DEFAULT_STORE_INFO.email,
    openHours: row.open_hours || DEFAULT_STORE_INFO.openHours,
    facebook: row.facebook_url || "",
    zalo: row.zalo_url || "",
    instagram: row.instagram_url || "",
    tiktok: row.tiktok_url || ""
  };
}

app.get("/api/store-info", wrap(async (req, res) => {
  await ensureStoreInfoTable();
  const [rows] = await pool.query("SELECT * FROM store_info WHERE id = 1 LIMIT 1");
  res.json(mapStoreInfoRow(rows[0]));
}));

app.put("/api/store-info", requireAdmin, wrap(async (req, res) => {
  await ensureStoreInfoTable();
  const body = req.body || {};
  const storeName = String(body.storeName || "").trim();
  const address = String(body.address || "").trim();
  const phone = String(body.phone || "").trim();
  const email = String(body.email || "").trim();
  const openHours = String(body.openHours || "").trim();

  if (!storeName || !address || !phone || !email || !openHours) {
    throw bad("Vui lòng điền đầy đủ tên quán, địa chỉ, hotline, email và giờ mở cửa");
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw bad("Email cửa hàng không hợp lệ");
  }

  const facebook = sanitizeHttpUrl(body.facebook);
  const zalo = sanitizeHttpUrl(body.zalo);
  const instagram = sanitizeHttpUrl(body.instagram);
  const tiktok = sanitizeHttpUrl(body.tiktok);

  await pool.query(
    `INSERT INTO store_info (id, store_name, address, phone, email, open_hours, facebook_url, zalo_url, instagram_url, tiktok_url)
     VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?, ?)
     ON DUPLICATE KEY UPDATE
       store_name = VALUES(store_name),
       address = VALUES(address),
       phone = VALUES(phone),
       email = VALUES(email),
       open_hours = VALUES(open_hours),
       facebook_url = VALUES(facebook_url),
       zalo_url = VALUES(zalo_url),
       instagram_url = VALUES(instagram_url),
       tiktok_url = VALUES(tiktok_url)`,
    [storeName, address, phone, email, openHours, facebook || null, zalo || null, instagram || null, tiktok || null]
  );

  const [rows] = await pool.query("SELECT * FROM store_info WHERE id = 1 LIMIT 1");
  res.json(mapStoreInfoRow(rows[0]));
}));

app.get("/api/contact", requireAdmin, wrap(async (req, res) => {
  const [rows] = await pool.query(
    `SELECT id, full_name, email, phone, message, created_at
     FROM contact_messages
     ORDER BY created_at DESC, id DESC`
  );
  res.json(rows.map(m => ({
    id: m.id,
    name: m.full_name,
    email: m.email,
    phone: m.phone || "",
    message: m.message,
    time: m.created_at
  })));
}));

app.post("/api/contact", wrap(async (req, res) => {
  const { name, email, phone, message } = req.body || {};
  if (!name || !email || !message) throw bad("Thiếu thông tin liên hệ");
  await pool.query(
    "INSERT INTO contact_messages (full_name, email, phone, message) VALUES (?,?,?,?)",
    [String(name).trim(), String(email).trim(), phone || null, String(message).trim()]);
  res.status(201).json({ ok: true });
}));

app.delete("/api/contact/:id", requireAdmin, wrap(async (req, res) => {
  const msgId = Number(req.params.id);
  if (!Number.isInteger(msgId) || msgId <= 0) throw bad("Mã lời nhắn không hợp lệ");
  await pool.query("DELETE FROM contact_messages WHERE id = ?", [msgId]);
  res.json({ ok: true });
}));

// ---------- ĐÁNH GIÁ THỨC UỐNG ----------
app.get("/api/products/:id/reviews", wrap(async (req, res) => {
  const productId = Number(req.params.id);
  if (!Number.isInteger(productId) || productId <= 0) throw bad("Mã sản phẩm không hợp lệ");

  const [rows] = await pool.query(
    `SELECT id, product_id, user_id, author_name, rating, comment, image_url, created_at
     FROM product_reviews
     WHERE product_id = ?
     ORDER BY created_at DESC, id DESC`,
    [productId]
  );

  const breakdown = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  let sum = 0;
  for (const r of rows) {
    const star = Math.min(5, Math.max(1, Number(r.rating) || 5));
    breakdown[star]++;
    sum += star;
  }
  const count = rows.length;
  const avg = count ? Math.round((sum / count) * 10) / 10 : 0;

  res.json({
    summary: { avg, count, breakdown },
    reviews: rows.map(r => ({
      id: r.id,
      productId: r.product_id,
      userId: r.user_id,
      authorName: r.author_name,
      rating: r.rating,
      comment: r.comment,
      imageUrl: r.image_url || "",
      time: r.created_at,
      canDelete: Boolean(req.user && (req.user.role === "admin" || req.user.id === r.user_id))
    }))
  });
}));

app.post("/api/products/:id/reviews", wrap(async (req, res) => {
  const productId = Number(req.params.id);
  if (!Number.isInteger(productId) || productId <= 0) throw bad("Mã sản phẩm không hợp lệ");

  const body = req.body || {};
  const rating = Math.round(Number(body.rating));
  const comment = String(body.comment || "").trim();
  const authorName = String(req.user ? req.user.full_name : (body.authorName || body.name || "")).trim();

  if (!authorName) throw bad("Vui lòng nhập tên của bạn");
  if (!(rating >= 1 && rating <= 5)) throw bad("Vui lòng chọn số sao từ 1 đến 5");
  if (comment.length < 3) throw bad("Vui lòng nhập nhận xét tối thiểu 3 ký tự");
  if (comment.length > 1000) throw bad("Nhận xét tối đa 1000 ký tự");

  const [prods] = await pool.query("SELECT id FROM products WHERE id = ? LIMIT 1", [productId]);
  if (!prods.length) throw bad("Không tìm thấy thức uống", 404);

  const imageUrl = saveReviewImage(body.image);
  const userId = req.user ? req.user.id : null;
  let r;
  try {
    [r] = await pool.query(
      "INSERT INTO product_reviews (product_id, user_id, author_name, rating, comment, image_url) VALUES (?,?,?,?,?,?)",
      [productId, userId, authorName, rating, comment, imageUrl]
    );
  } catch (err) {
    removeReviewImage(imageUrl);
    throw err;
  }

  res.status(201).json({
    id: r.insertId,
    productId,
    userId,
    authorName,
    rating,
    comment,
    imageUrl: imageUrl || "",
    time: new Date().toISOString(),
    canDelete: Boolean(req.user)
  });
}));

app.delete("/api/reviews/:id", requireAuth, wrap(async (req, res) => {
  const reviewId = Number(req.params.id);
  if (!Number.isInteger(reviewId) || reviewId <= 0) throw bad("Mã đánh giá không hợp lệ");

  const [rows] = await pool.query("SELECT id, user_id, image_url FROM product_reviews WHERE id = ? LIMIT 1", [reviewId]);
  if (!rows.length) return res.status(404).json({ error: "Không tìm thấy đánh giá" });

  if (req.user.role !== "admin" && rows[0].user_id !== req.user.id) {
    return res.status(403).json({ error: "Bạn không có quyền xóa đánh giá này" });
  }

  await pool.query("DELETE FROM product_reviews WHERE id = ?", [reviewId]);
  removeReviewImage(rows[0].image_url);
  res.json({ ok: true });
}));

// ---------- PHỤC VỤ WEBSITE & TẢI ẢNH SẢN PHẨM ----------
const IMAGES_DIR = path.join(__dirname, "images");
const PRODUCT_IMAGES_DIR = path.join(IMAGES_DIR, "products");
fs.mkdirSync(PRODUCT_IMAGES_DIR, { recursive: true });
app.use("/images", express.static(IMAGES_DIR));

// ---------- SẢN PHẨM (MENU GỐC & TÙY CHỈNH) ----------
app.get("/api/products", wrap(async (req, res) => {
  const [rows] = await pool.query(
    `SELECT p.id, p.name, c.name AS category, p.price, p.image_url AS img, p.description AS \`desc\`
     FROM products p
     JOIN categories c ON c.id = p.category_id
     WHERE p.is_active = 1
     ORDER BY p.id ASC`
  );
  res.json(rows);
}));

app.patch("/api/products/:id", requireAdmin, wrap(async (req, res) => {
  const prodId = Number(req.params.id);
  if (!Number.isInteger(prodId) || prodId <= 0) throw bad("Mã sản phẩm không hợp lệ");

  const body = req.body || {};
  const updates = [];
  const params = [];

  if (body.price !== undefined) {
    const price = Math.round(Number(body.price));
    if (!Number.isFinite(price) || price <= 0) throw bad("Giá sản phẩm phải lớn hơn 0");
    updates.push("price = ?");
    params.push(price);
  }
  if (body.img !== undefined) {
    const img = String(body.img || "").trim();
    if (!img) throw bad("Đường dẫn ảnh không được để trống");
    updates.push("image_url = ?");
    params.push(img.slice(0, 500));
  }
  if (body.name !== undefined) {
    const name = String(body.name || "").trim();
    if (!name) throw bad("Tên sản phẩm không được để trống");
    updates.push("name = ?");
    params.push(name.slice(0, 150));
  }
  if (body.desc !== undefined) {
    updates.push("description = ?");
    params.push(String(body.desc || "").trim());
  }

  if (!updates.length) throw bad("Không có thông tin cần cập nhật");
  params.push(prodId);

  const [r] = await pool.query(`UPDATE products SET ${updates.join(", ")} WHERE id = ? AND is_active = 1`, params);
  if (!r.affectedRows) return res.status(404).json({ error: "Không tìm thấy sản phẩm" });

  const [rows] = await pool.query(
    `SELECT p.id, p.name, c.name AS category, p.price, p.image_url AS img, p.description AS \`desc\`
     FROM products p JOIN categories c ON c.id = p.category_id
     WHERE p.id = ? LIMIT 1`,
    [prodId]
  );
  res.json(rows[0]);
}));

app.delete("/api/products/:id", requireAdmin, wrap(async (req, res) => {
  const prodId = Number(req.params.id);
  if (!Number.isInteger(prodId) || prodId <= 0) throw bad("Mã sản phẩm không hợp lệ");
  const [r] = await pool.query("UPDATE products SET is_active = 0 WHERE id = ?", [prodId]);
  if (!r.affectedRows) return res.status(404).json({ error: "Không tìm thấy sản phẩm" });
  res.json({ ok: true });
}));

app.post("/api/products/fetch-image", requireAdmin, wrap(async (req, res) => {
  const rawUrl = String((req.body && req.body.url) || "").trim();
  let parsed;
  try {
    parsed = new URL(rawUrl);
  } catch {
    throw bad("Đường dẫn ảnh không hợp lệ");
  }
  if (!/^https?:$/i.test(parsed.protocol)) {
    throw bad("Chỉ hỗ trợ tải ảnh từ đường dẫn http:// hoặc https://");
  }
  if (/^(localhost|127\.|0\.0\.0\.0|::1|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/i.test(parsed.hostname)) {
    throw bad("Không hỗ trợ tải ảnh từ địa chỉ nội bộ");
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10000);
  let imgRes;
  try {
    imgRes = await fetch(parsed.toString(), {
      signal: controller.signal,
      headers: { "User-Agent": "FreshDrinkStore/1.0" }
    });
  } finally {
    clearTimeout(timer);
  }

  if (!imgRes.ok) throw bad("Không tải được ảnh từ đường dẫn này");
  const ct = String(imgRes.headers.get("content-type") || "").toLowerCase();
  if (!ct.startsWith("image/")) throw bad("Đường dẫn không phải là tệp ảnh hợp lệ");

  const buf = Buffer.from(await imgRes.arrayBuffer());
  if (!buf.length) throw bad("Tệp ảnh rỗng");
  if (buf.length > 5 * 1024 * 1024) throw bad("Ảnh tải về vượt quá 5MB");

  let ext = "jpg";
  if (ct.includes("png")) ext = "png";
  else if (ct.includes("webp")) ext = "webp";
  else if (ct.includes("gif")) ext = "gif";

  fs.mkdirSync(PRODUCT_IMAGES_DIR, { recursive: true });
  const filename = `prod-${Date.now().toString(36)}-${crypto.randomBytes(4).toString("hex")}.${ext}`;
  fs.writeFileSync(path.join(PRODUCT_IMAGES_DIR, filename), buf);
  res.json({ path: `images/products/${filename}` });
}));

// Chặn các file backend, chỉ cho phép lấy html/css/js/images
app.use((req, res, next) => {
  if (/^\/(server\.js|db\.js|package(-lock)?\.json|node_modules|README\.md)/i.test(req.path)) {
    return res.status(404).end();
  }
  next();
});
app.use(express.static(__dirname, { extensions: ["html"] }));

async function ensureDatabaseSeeded() {
  const [existing] = await pool.query("SHOW TABLES LIKE 'categories'");
  if (existing.length > 0) return;

  const sqlPath = path.join(__dirname, "freshdrink_store.sql");
  if (!fs.existsSync(sqlPath)) return;

  let sql = fs.readFileSync(sqlPath, "utf8");
  sql = sql
    .replace(/^\s*DROP\s+DATABASE\s+IF\s+EXISTS\s+freshdrink_store\s*;\s*$/gim, "")
    .replace(/^\s*CREATE\s+DATABASE\s+.*?;\s*$/gim, "")
    .replace(/^\s*USE\s+freshdrink_store\s*;\s*$/gim, "");

  const statements = sql
    .split(/;\s*(?:\r?\n|$)/)
    .map(s => s.replace(/^\s*--.*$/gm, "").trim())
    .filter(Boolean);

  for (const stmt of statements) {
    await pool.query(stmt);
  }
  console.log(`Đã tự động khởi tạo ${statements.length} lệnh SQL từ freshdrink_store.sql`);
}

const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST || "0.0.0.0";
app.listen(PORT, HOST, () => {
  console.log(`FreshDrink chạy tại http://localhost:${PORT}`);
  const nets = os.networkInterfaces();
  for (const name of Object.keys(nets)) {
    for (const net of nets[name] || []) {
      if (net.family === "IPv4" && !net.internal) {
        console.log(`Mở trên điện thoại (LAN): http://${net.address}:${PORT}`);
      }
    }
  }
  pool.query("SELECT 1")
    .then(async () => {
      console.log("Đã kết nối MySQL thành công");
      await ensureDatabaseSeeded();
    })
    .catch(e => console.error("KHÔNG kết nối được MySQL:", e.message));
});
