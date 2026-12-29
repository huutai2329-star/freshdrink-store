const express = require("express");
const path = require("path");
const pool = require("./db");

const app = express();
app.use(express.json({ limit: "1mb" }));

// ---------- Tiện ích ----------
const genCode = prefix =>
  prefix + "-" + Date.now().toString(36).toUpperCase().slice(-6) +
  Math.floor(Math.random() * 36).toString(36).toUpperCase();

const wrap = fn => (req, res) =>
  fn(req, res).catch(err => {
    console.error(err);
    res.status(err.status || 500).json({ error: err.status ? err.message : "Lỗi máy chủ" });
  });

const bad = msg => Object.assign(new Error(msg), { status: 400 });

const ORDER_STATUSES = ["Mới", "Đang giao", "Hoàn tất", "Đã hủy"];
const PAYMENTS = ["Tiền mặt", "Chuyển khoản QR"];
const ICES = ["Đá chung", "Đá riêng", "Không đá"];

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

app.get("/api/orders", wrap(async (req, res) => {
  res.json(await loadOrders());
}));

app.post("/api/orders", wrap(async (req, res) => {
  const { name, phone, address, payment, ice, coupon, items } = req.body || {};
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

    // Kiểm tra mã giảm giá: đúng mã + đúng thứ hôm nay
    let deal = null, dealCats = [];
    if (coupon) {
      const [d] = await conn.query(
        "SELECT * FROM daily_deals WHERE code = ? AND day_of_week = ?",
        [String(coupon).toUpperCase(), new Date().getDay()]);
      if (d.length) {
        deal = d[0];
        const [dc] = await conn.query(
          "SELECT category_id FROM daily_deal_categories WHERE deal_id = ?", [deal.id]);
        dealCats = dc.map(x => x.category_id);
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

    const code = genCode("DH");
    const [r] = await conn.query(
      `INSERT INTO orders (code, customer_name, phone, address, payment_method, ice_option,
                           coupon_code, subtotal, discount, total)
       VALUES (?,?,?,?,?,?,?,?,?,?)`,
      [code, String(name).trim(), String(phone).trim(), String(address).trim(), pay, iceOpt,
       discount > 0 ? deal.code : null, subtotal, discount, subtotal - discount]);
    await conn.query(
      "INSERT INTO order_items (order_id, product_id, product_name, price, qty) VALUES ?",
      [lines.map(l => [r.insertId, l.id, l.name, l.price, l.qty])]);

    await conn.commit();
    res.status(201).json({ code, payment: pay, ice: iceOpt, subtotal, discount, total: subtotal - discount });
  } catch (e) {
    await conn.rollback();
    throw e;
  } finally {
    conn.release();
  }
}));

app.patch("/api/orders/:code/status", wrap(async (req, res) => {
  const { status } = req.body || {};
  if (!ORDER_STATUSES.includes(status)) throw bad("Trạng thái không hợp lệ");
  const [r] = await pool.query("UPDATE orders SET status = ? WHERE code = ?", [status, req.params.code]);
  if (!r.affectedRows) return res.status(404).json({ error: "Không tìm thấy đơn" });
  res.json({ ok: true });
}));

app.delete("/api/orders/:code", wrap(async (req, res) => {
  await pool.query("DELETE FROM orders WHERE code = ?", [req.params.code]);
  res.json({ ok: true });
}));

app.delete("/api/orders", wrap(async (req, res) => {
  await pool.query("DELETE FROM orders");
  res.json({ ok: true });
}));

// ---------- HỒ SƠ ỨNG TUYỂN ----------
app.get("/api/applications", wrap(async (req, res) => {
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
  const { name, phone, email, position, exp, shift, note, cv } = req.body || {};
  if (!name || !phone || !position) throw bad("Thiếu thông tin ứng tuyển");
  const [pos] = await pool.query("SELECT id FROM job_positions WHERE title = ?", [position]);
  if (!pos.length) throw bad("Vị trí tuyển dụng không tồn tại");
  const code = genCode("CV");
  await pool.query(
    `INSERT INTO job_applications (code, full_name, phone, email, position_id, experience, shift, note, cv_file)
     VALUES (?,?,?,?,?,?,?,?,?)`,
    [code, String(name).trim(), String(phone).trim(), email || null, pos[0].id,
     exp || "Chưa có kinh nghiệm", shift || "Toàn thời gian", note || null, cv || null]);
  res.status(201).json({ code });
}));

app.delete("/api/applications/:code", wrap(async (req, res) => {
  await pool.query("DELETE FROM job_applications WHERE code = ?", [req.params.code]);
  res.json({ ok: true });
}));

app.delete("/api/applications", wrap(async (req, res) => {
  await pool.query("DELETE FROM job_applications");
  res.json({ ok: true });
}));

// ---------- LIÊN HỆ ----------
app.post("/api/contact", wrap(async (req, res) => {
  const { name, email, phone, message } = req.body || {};
  if (!name || !email || !message) throw bad("Thiếu thông tin liên hệ");
  await pool.query(
    "INSERT INTO contact_messages (full_name, email, phone, message) VALUES (?,?,?,?)",
    [String(name).trim(), String(email).trim(), phone || null, String(message).trim()]);
  res.status(201).json({ ok: true });
}));

// ---------- PHỤC VỤ WEBSITE ----------
// Chặn các file backend, chỉ cho phép lấy html/css/js/images
app.use((req, res, next) => {
  if (/^\/(server\.js|db\.js|package(-lock)?\.json|node_modules|README\.md)/i.test(req.path)) {
    return res.status(404).end();
  }
  next();
});
app.use(express.static(__dirname, { extensions: ["html"] }));

const PORT = Number(process.env.PORT || 3000);
app.listen(PORT, () => {
  console.log(`FreshDrink chạy tại http://localhost:${PORT}`);
  pool.query("SELECT 1")
    .then(() => console.log("Đã kết nối MySQL thành công"))
    .catch(e => console.error("KHÔNG kết nối được MySQL:", e.message));
});
