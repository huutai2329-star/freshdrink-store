  /* ===== FreshDrinkStore - script.js ===== */

  /* ---------- Dữ liệu sản phẩm (menu đầy đủ) ---------- */
  /* ---------- Dữ liệu sản phẩm (menu đầy đủ) ----------
    Ảnh mỗi món nằm ở trường "img". Muốn đổi ảnh, chỉ cần thay đường dẫn
    trong dấu nháy (dùng link ảnh online, hoặc file trong thư mục images/, ví dụ "images/ca-phe-muoi.jpg"). */
  const PRODUCTS = [
    /* ☕ Cà phê */
    { id: 1, name: "Cà phê đen đá", category: "Cà phê", price: 20000, img: "https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?auto=format&fit=crop&w=600&q=80",
      desc: "Cà phê phin nguyên chất, đậm đắng, thơm nồng, uống cùng đá mát lạnh — lựa chọn kinh điển cho tín đồ cà phê." },
    { id: 2, name: "Cà phê sữa đá", category: "Cà phê", price: 25000, img: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=600&q=80",
      desc: "Cà phê phin hòa quyện sữa đặc béo ngậy, vị đậm đà cân bằng, đánh thức tinh thần mỗi sáng." },
    { id: 3, name: "Bạc xỉu (Nóng/Đá)", category: "Cà phê", price: 29000, img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80",
      desc: "Nhiều sữa ít cà phê, vị ngọt béo dịu nhẹ, thơm thơm — phù hợp cho người thích vị cà phê nhẹ nhàng." },
    { id: 4, name: "Cà phê muối", category: "Cà phê", price: 35000, img: "https://images.unsplash.com/photo-1585409677983-0f6c4150611a?auto=format&fit=crop&w=600&q=80",
      desc: "Lớp kem muối mằn mặn beo béo phủ trên cà phê đậm vị, tạo nên hương vị độc đáo gây nghiện." },
    { id: 5, name: "Espresso", category: "Cà phê", price: 30000, img: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?auto=format&fit=crop&w=600&q=80",
      desc: "Một shot espresso nguyên bản, đậm đặc và thơm lừng, dành cho người yêu hương vị cà phê thuần khiết." },
    { id: 6, name: "Latte đá", category: "Cà phê", price: 45000, img: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=600&q=80",
      desc: "Espresso kết hợp sữa tươi mịn màng, vị béo nhẹ, thơm và mát lạnh, đẹp mắt với lớp foam mềm." },

    /* 🧋 Trà sữa */
    { id: 7, name: "Trà sữa truyền thống", category: "Trà sữa", price: 30000, img: "https://images.unsplash.com/photo-1558857563-b371033873b8?auto=format&fit=crop&w=600&q=80",
      desc: "Trà đen ủ đậm pha cùng sữa, vị béo thơm cân bằng — hương vị trà sữa quen thuộc khó quên." },
    { id: 8, name: "Trà sữa trân châu đen", category: "Trà sữa", price: 35000, img: "https://images.unsplash.com/photo-1571805618149-46b5f6e3c7b7?auto=format&fit=crop&w=600&q=80",
      desc: "Trà sữa thơm béo cùng trân châu đen dai mềm, ngọt dịu — món bán chạy nhất của quán." },
    { id: 9, name: "Trà sữa Thái xanh", category: "Trà sữa", price: 30000, img: "https://images.unsplash.com/photo-1515823662972-da6a2e4d3002?auto=format&fit=crop&w=600&q=80",
      desc: "Trà xanh Thái Lan thơm đặc trưng hòa quyện sữa, màu xanh mát mắt, vị ngọt thanh." },
    { id: 10, name: "Trà sữa Thái đỏ", category: "Trà sữa", price: 30000, img: "https://images.unsplash.com/photo-1541795058-294b2a8d3e9c?auto=format&fit=crop&w=600&q=80",
      desc: "Trà đỏ Thái Lan đậm vị, béo thơm với màu cam đỏ bắt mắt, hương vị đậm đà khó cưỡng." },
    { id: 11, name: "Trà sữa Matcha", category: "Trà sữa", price: 40000, img: "https://images.unsplash.com/photo-1536013455962-4b2c1f6c3b5f?auto=format&fit=crop&w=600&q=80",
      desc: "Bột matcha Nhật Bản nguyên chất hòa cùng sữa tươi, vị trà xanh đắng nhẹ thanh tao và thơm mát." },
    { id: 12, name: "Trà sữa khoai môn", category: "Trà sữa", price: 40000, img: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=600&q=80",
      desc: "Khoai môn bùi béo xay nhuyễn cùng sữa, màu tím dịu, thơm ngậy và ngọt vừa." },
    { id: 13, name: "Sữa tươi trân châu đường đen", category: "Trà sữa", price: 45000, img: "https://images.unsplash.com/photo-1622502120025-ceb8c4c77174?auto=format&fit=crop&w=600&q=80",
      desc: "Sữa tươi nguyên chất quyện trân châu đường đen nóng hổi, vị caramel ngọt đậm và béo thơm." },
    { id: 14, name: "Trà sữa kem socola", category: "Trà sữa", price: 45000, img: "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?auto=format&fit=crop&w=600&q=80",
      desc: "Trà sữa phủ lớp kem socola đậm đà, ngọt ngào và béo mịn cho tín đồ hảo ngọt." },

    /* 🍹 Trà trái cây & Macchiato */
    { id: 15, name: "Trà đào cam sả", category: "Trà trái cây & Macchiato", price: 40000, img: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=600&q=80",
      desc: "Trà đào kết hợp cam tươi và sả thơm, vị thanh mát chua ngọt hài hòa, topping đào giòn ngọt." },
    { id: 16, name: "Trà vải nhiệt đới", category: "Trà trái cây & Macchiato", price: 40000, img: "https://images.unsplash.com/photo-1499638673689-79a0b5115d87?auto=format&fit=crop&w=600&q=80",
      desc: "Trà thanh mát cùng vải ngọt mọng nước, hương nhiệt đới tươi mới, giải nhiệt tuyệt vời." },
    { id: 17, name: "Trà dâu tằm", category: "Trà trái cây & Macchiato", price: 38000, img: "https://images.unsplash.com/photo-1601412436009-d964bd02edbc?auto=format&fit=crop&w=600&q=80",
      desc: "Trà kết hợp siro dâu tằm chua ngọt, màu tím hồng quyến rũ, vị trái cây đậm đà." },
    { id: 18, name: "Trà chanh giã tay", category: "Trà trái cây & Macchiato", price: 25000, img: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80",
      desc: "Trà chanh giã tay tươi mát, chua thanh sảng khoái, thơm mùi vỏ chanh — đơn giản mà cuốn." },
    { id: 19, name: "Trà tắc xí muội", category: "Trà trái cây & Macchiato", price: 25000, img: "https://images.unsplash.com/photo-1563227812-0ea4c22e6cc8?auto=format&fit=crop&w=600&q=80",
      desc: "Trà tắc kết hợp xí muội mặn ngọt độc đáo, vị chua dịu, giải khát và dễ uống." },
    { id: 20, name: "Lục trà lài Macchiato", category: "Trà trái cây & Macchiato", price: 45000, img: "https://images.unsplash.com/photo-1589396575653-c09c794ff6a6?auto=format&fit=crop&w=600&q=80",
      desc: "Lục trà lài thanh khiết phủ lớp macchiato kem mặn béo ngậy, hương lài thơm nhẹ tinh tế." },
    { id: 21, name: "Hồng trà Macchiato", category: "Trà trái cây & Macchiato", price: 45000, img: "https://images.unsplash.com/photo-1578885146059-3da9dbf6797a?auto=format&fit=crop&w=600&q=80",
      desc: "Hồng trà đậm vị cùng lớp kem cheese macchiato béo mặn, tạo trải nghiệm vị giác hài hòa." },
    { id: 22, name: "Trà Ô long hạt sen", category: "Trà trái cây & Macchiato", price: 45000, img: "https://images.unsplash.com/photo-1611162458324-aae1eb4129a4?auto=format&fit=crop&w=600&q=80",
      desc: "Trà ô long thơm dịu kết hợp hạt sen bùi bở, thanh mát và bổ dưỡng." },

    /* 🍉 Nước ép & Sinh tố */
    { id: 23, name: "Nước ép cam tươi", category: "Nước ép & Sinh tố", price: 35000, img: "https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=600&q=80",
      desc: "Nước ép cam nguyên chất 100%, giàu vitamin C, vị chua ngọt tự nhiên, giải khát tức thì." },
    { id: 24, name: "Nước ép dưa hấu", category: "Nước ép & Sinh tố", price: 30000, img: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=600&q=80",
      desc: "Dưa hấu đỏ mọng ép tươi, ngọt mát, nhiều nước — thức uống lý tưởng cho ngày nắng." },
    { id: 25, name: "Nước ép thơm (dứa)", category: "Nước ép & Sinh tố", price: 30000, img: "https://images.unsplash.com/photo-1622597467836-f3285f2131b8?auto=format&fit=crop&w=600&q=80",
      desc: "Nước ép dứa tươi vị chua ngọt nhiệt đới, hỗ trợ tiêu hóa và bổ sung vitamin." },
    { id: 26, name: "Sinh tố bơ", category: "Nước ép & Sinh tố", price: 45000, img: "https://images.unsplash.com/photo-1605807646983-377bc5a76493?auto=format&fit=crop&w=600&q=80",
      desc: "Bơ sáp xay mịn cùng sữa tươi và sữa đặc, béo ngậy, mát lạnh và giàu dinh dưỡng." },
    { id: 27, name: "Sinh tố dâu tây", category: "Nước ép & Sinh tố", price: 45000, img: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=600&q=80",
      desc: "Dâu tây tươi xay cùng sữa chua, chua ngọt tươi mát, màu hồng rực rỡ và thơm lừng." },
    { id: 28, name: "Sinh tố xoài", category: "Nước ép & Sinh tố", price: 40000, img: "https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=600&q=80",
      desc: "Xoài chín vàng xay cùng sữa chua và đá, vị chua ngọt tươi mát, màu sắc bắt mắt." },

    /* 🍮 Topping thêm */
    { id: 29, name: "Trân châu trắng (Giòn)", category: "Topping thêm", price: 10000, img: "https://images.unsplash.com/photo-1558857563-b371033873b8?auto=format&fit=crop&w=600&q=80",
      desc: "Trân châu trắng giòn dai, ngọt nhẹ, thêm vào mọi loại đồ uống để tăng độ thú vị." },
    { id: 30, name: "Thạch trái cây / Pudding trứng", category: "Topping thêm", price: 10000, img: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=600&q=80",
      desc: "Thạch trái cây mát lạnh hoặc pudding trứng béo mịn — topping yêu thích của nhiều khách hàng." },
    { id: 31, name: "Lớp kem Cheese (Macchiato)", category: "Topping thêm", price: 15000, img: "https://images.unsplash.com/photo-1585409677983-0f6c4150611a?auto=format&fit=crop&w=600&q=80",
      desc: "Lớp kem cheese macchiato mặn béo phủ trên mặt ly, tăng độ ngậy và sang chảnh cho thức uống." }
  ];
  const BASE_PRODUCTS = PRODUCTS.map(p => ({ ...p }));

  /* ---------- Ảnh dự phòng theo danh mục (nếu ảnh chính lỗi) ---------- */
  const FALLBACK_IMG = {
    "Cà phê": "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80",
    "Trà sữa": "https://images.unsplash.com/photo-1558857563-b371033873b8?auto=format&fit=crop&w=600&q=80",
    "Trà trái cây & Macchiato": "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=600&q=80",
    "Nước ép & Sinh tố": "https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=600&q=80",
    "Topping thêm": "https://images.unsplash.com/photo-1558857563-b371033873b8?auto=format&fit=crop&w=600&q=80"
  };
  function imgFallback(el, category) {
    el.onerror = null;
    el.src = "images/default-product.jpg";
  }

  /* ---------- Thông tin liên hệ mặc định & đồng bộ toàn trang ---------- */
  const STORE_INFO_KEY = "fds_store_info";
  const CONTACT_MSG_KEY = "fds_contact_messages";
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

  const CONTACT = {
    facebook: DEFAULT_STORE_INFO.facebook,
    zalo: DEFAULT_STORE_INFO.zalo,
    phone: DEFAULT_STORE_INFO.phone.replace(/\s+/g, "")
  };

  function getCachedStoreInfo() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORE_INFO_KEY) || "null");
      if (saved && typeof saved === "object") {
        return { ...DEFAULT_STORE_INFO, ...saved };
      }
    } catch {
      // Bỏ qua nếu localStorage lỗi
    }
    return { ...DEFAULT_STORE_INFO };
  }

  function saveCachedStoreInfo(info) {
    try {
      localStorage.setItem(STORE_INFO_KEY, JSON.stringify(info));
    } catch {
      // Bỏ qua nếu localStorage lỗi
    }
  }

  /* ---------- Ưu đãi theo ngày (mã giảm giá) ----------
    day: 0=Chủ Nhật ... 6=Thứ Bảy
    scope: "all" cho toàn menu, hoặc danh sách categories áp dụng
    code: mã giảm giá nhập tại giỏ hàng
    percent: % giảm                                         */
  const DAILY_DEALS = [
    { day: 0, code: "CHUNHAT20",  percent: 20, scope: "all",  label: "Chủ Nhật giảm 20% toàn bộ menu" },
    { day: 1, code: "CAFE15",     percent: 15, categories: ["Cà phê"], label: "Thứ Hai giảm 15% tất cả Cà phê" },
    { day: 2, code: "TRASUA20",   percent: 20, categories: ["Trà sữa"], label: "Thứ Ba giảm 20% tất cả Trà sữa" },
    { day: 3, code: "TRACAY15",   percent: 15, categories: ["Trà trái cây & Macchiato"], label: "Thứ Tư giảm 15% Trà trái cây & Macchiato" },
    { day: 4, code: "NUOCEP15",   percent: 15, categories: ["Nước ép & Sinh tố"], label: "Thứ Năm giảm 15% Nước ép & Sinh tố" },
    { day: 5, code: "CAFE20",     percent: 20, categories: ["Cà phê"], label: "Thứ Sáu giảm 20% tất cả Cà phê" },
    { day: 6, code: "CUOITUAN10", percent: 10, scope: "all",  label: "Thứ Bảy giảm 10% toàn bộ menu" }
  ];

  function getTodayDeal() {
    const today = new Date().getDay();
    return DAILY_DEALS.find(d => d.day === today) || null;
  }

  function dealAppliesTo(deal, id) {
    if (!deal) return false;
    if (deal.scope === "all") return true;
    const p = findProduct(id);
    return !!(p && deal.categories && deal.categories.includes(p.category));
  }

  function getProductDiscount(id) {
    const deal = getTodayDeal();
    return dealAppliesTo(deal, id) ? deal.percent : 0;
  }

  /* ---------- Vị trí tuyển dụng ---------- */
  const JOBS_STORAGE_KEY = "fds_jobs";
  const LOCAL_APPS_KEY = "fds_job_applications";
  const JOBS = [
    { id: 1, title: "Nhân viên pha chế (Barista)", type: "Toàn thời gian / Bán thời gian", salary: "18.000 - 25.000đ/giờ", icon: "bi-cup-hot",
      desc: "Pha chế trà sữa, cà phê, sinh tố theo công thức của quán. Được đào tạo bài bản.", isActive: true },
    { id: 2, title: "Nhân viên phục vụ", type: "Bán thời gian", salary: "20.000 - 22.000đ/giờ", icon: "bi-people",
      desc: "Đón tiếp, phục vụ và chăm sóc khách hàng tại quán. Ưu tiên bạn nhanh nhẹn, vui vẻ.", isActive: true },
    { id: 3, title: "Thu ngân", type: "Toàn thời gian", salary: "6 - 8 triệu/tháng", icon: "bi-cash-stack",
      desc: "Thực hiện thanh toán, quản lý hóa đơn và tiền mặt. Cẩn thận, trung thực.", isActive: true },
    { id: 4, title: "Nhân viên giao hàng", type: "Linh hoạt theo ca", salary: "Lương cứng + phụ cấp xăng", icon: "bi-bicycle",
      desc: "Giao đồ uống cho khách trong khu vực quanh trường. Có xe máy, biết đường.", isActive: true },
    { id: 5, title: "Quản lý ca", type: "Toàn thời gian", salary: "8 - 12 triệu/tháng", icon: "bi-clipboard-check",
      desc: "Điều phối nhân sự, quản lý ca làm việc và chất lượng dịch vụ. Có kinh nghiệm quản lý.", isActive: true },
    { id: 6, title: "Cộng tác viên Marketing", type: "Part-time / Remote", salary: "Theo dự án", icon: "bi-megaphone",
      desc: "Sáng tạo nội dung, chụp ảnh và quản lý fanpage. Phù hợp với sinh viên năng động.", isActive: true }
  ];

  /* ---------- Tiện ích ---------- */
  const CART_KEY = "fds_cart";
  const COUPON_KEY = "fds_coupon";

  function getCoupon() {
    return localStorage.getItem(COUPON_KEY) || "";
  }
  function setCoupon(code) {
    localStorage.setItem(COUPON_KEY, code || "");
  }

  /* ---------- Lưu trữ đơn hàng & hồ sơ ứng tuyển ---------- */
  /* ---------- Gọi API (Node.js + MySQL) ---------- */
  const API_BASE_URL = (typeof window !== "undefined" && window.API_BASE_URL)
    ? String(window.API_BASE_URL).replace(/\/+$/, "")
    : "";

  async function api(path, method = "GET", body) {
    const res = await fetch(API_BASE_URL + "/api" + path, {
      method,
      credentials: API_BASE_URL ? "include" : "same-origin",
      headers: body ? { "Content-Type": "application/json" } : undefined,
      body: body ? JSON.stringify(body) : undefined
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      const err = new Error(data.error || "Lỗi máy chủ");
      err.status = res.status;
      throw err;
    }
    return data;
  }

  function escHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function genCode(prefix) {
    return prefix + "-" + Date.now().toString(36).toUpperCase().slice(-6);
  }

  function formatVND(n) {
    return n.toLocaleString("vi-VN") + "₫";
  }

  function ensureFreshEmptyCart() {
    try {
      if (!localStorage.getItem("fds_cart_reset_v1")) {
        localStorage.removeItem(CART_KEY);
        localStorage.setItem("fds_cart_reset_v1", "1");
      }
    } catch {
      // Bỏ qua nếu localStorage lỗi
    }
  }

  function getCart() {
    ensureFreshEmptyCart();
    try {
      const raw = JSON.parse(localStorage.getItem(CART_KEY)) || [];
      if (!Array.isArray(raw)) return [];
      return raw.filter(i => i && findProduct(i.id) && Number(i.qty) > 0)
        .map(i => ({ id: Number(i.id), qty: Math.floor(Number(i.qty)) }));
    }
    catch { return []; }
  }

  function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    updateCartBadge();
  }

  function cartCount() {
    return getCart().reduce((sum, item) => sum + item.qty, 0);
  }

  function updateCartBadge() {
    const isAdmin = Boolean(CURRENT_USER && CURRENT_USER.role === "admin");
    const count = cartCount();
    document.querySelectorAll(".cart-badge").forEach(el => {
      el.textContent = count;
      el.style.display = (!isAdmin && count > 0) ? "inline-block" : "none";
    });
  }

  function findProduct(id) {
    return PRODUCTS.find(p => p.id === Number(id));
  }

  function addToCart(id, qty = 1) {
    const product = findProduct(id);
    if (!product) return;
    const cart = getCart();
    const existing = cart.find(i => i.id === product.id);
    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({ id: product.id, qty });
    }
    saveCart(cart);
    showToast(`Đã thêm "${product.name}" vào giỏ hàng`);
  }

  function showToast(message) {
    let toast = document.getElementById("fds-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "fds-toast";
      toast.className = "position-fixed bottom-0 end-0 m-4 px-4 py-3 rounded shadow text-white";
      toast.style.background = "#2e7d32";
      toast.style.zIndex = "1080";
      toast.style.transition = "opacity .3s";
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.style.opacity = "1";
    clearTimeout(toast._t);
    toast._t = setTimeout(() => { toast.style.opacity = "0"; }, 2200);
  }

  /* ---------- Render thẻ sản phẩm ---------- */
  /* ---------- Đánh giá & nhãn sản phẩm (kiểu cửa hàng chuyên nghiệp) ---------- */
  const PRODUCT_TAGS = { 4: "new", 8: "hot", 11: "new", 13: "hot", 15: "hot", 20: "new", 26: "hot", 27: "new" };
  function getMeta(id) {
    // Sinh giá trị ổn định theo id để không phải nhập tay từng món
    const rating = (43 + (id * 7) % 7) / 10;          // 4.3 - 4.9
    const sold = 180 + (id * 137) % 1320;             // 180 - ~1500
    return { rating, sold, tag: PRODUCT_TAGS[id] || "" };
  }
  function starsHTML(rating) {
    let s = "";
    for (let i = 1; i <= 5; i++) {
      if (rating >= i) s += '<i class="bi bi-star-fill"></i>';
      else if (rating >= i - 0.5) s += '<i class="bi bi-star-half"></i>';
      else s += '<i class="bi bi-star"></i>';
    }
    return s;
  }
  function tagBadgeHTML(tag) {
    if (tag === "hot") return '<span class="tag-badge tag-hot"><i class="bi bi-fire"></i> Bán chạy</span>';
    if (tag === "new") return '<span class="tag-badge tag-new">Mới</span>';
    return "";
  }

  function productCardHTML(p) {
    const pct = getProductDiscount(p.id);
    const deal = getTodayDeal();
    const meta = getMeta(p.id);
    const saleBadge = pct > 0
      ? `<span class="sale-ribbon">-${pct}% hôm nay</span>` : "";
    const priceHTML = pct > 0
      ? `<div class="price mb-1">${formatVND(Math.round(p.price * (100 - pct) / 100))}
          <small class="text-muted text-decoration-line-through ms-1">${formatVND(p.price)}</small></div>
        <div class="small text-success mb-2"><i class="bi bi-ticket-perforated"></i> Mã: <strong>${deal.code}</strong></div>`
      : `<div class="price mb-3">${formatVND(p.price)}</div>`;
    return `
      <div class="col-6 col-md-4 col-lg-3 reveal">
        <div class="card product-card position-relative">
          ${saleBadge}
          ${tagBadgeHTML(meta.tag)}
          <a href="product-detail.html?id=${p.id}" class="img-wrap d-block">
            <img src="${p.img}" alt="${p.name}" loading="lazy" onerror="imgFallback(this,'${p.category}')">
            <span class="quick-add" onclick="event.preventDefault();addToCart(${p.id});" title="Thêm nhanh">
              <i class="bi bi-cart-plus"></i>
            </span>
          </a>
          <div class="card-body d-flex flex-column">
            <span class="badge badge-cat align-self-start mb-2">${p.category}</span>
            <h6 class="fw-bold mb-1">
              <a href="product-detail.html?id=${p.id}" class="text-dark">${p.name}</a>
            </h6>
            <div class="rating mb-2">
              <span class="stars">${starsHTML(meta.rating)}</span>
              <small class="text-muted ms-1">${meta.rating.toFixed(1)} · Đã bán ${meta.sold.toLocaleString("vi-VN")}</small>
            </div>
            ${priceHTML}
            <button class="btn btn-orange btn-sm mt-auto" onclick="addToCart(${p.id})">
              <i class="bi bi-cart-plus"></i> Thêm vào giỏ
            </button>
          </div>
        </div>
      </div>`;
  }

  function renderProducts(list, containerId) {
    const el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = list.map(productCardHTML).join("");
    observeReveals();
  }

  /* ---------- Trang sản phẩm: lọc theo danh mục ---------- */
  function initProductsPage() {
    const container = document.getElementById("product-list");
    if (!container) return;

    const categories = ["Tất cả", ...new Set(PRODUCTS.map(p => p.category))];
    const urlCat = new URLSearchParams(location.search).get("cat");
    const activeCat = categories.includes(urlCat) ? urlCat : "Tất cả";
    const filterBox = document.getElementById("category-filter");
    if (filterBox) {
      filterBox.innerHTML = categories.map(c =>
        `<button class="btn ${c === activeCat ? "btn-green" : "btn-outline-green"} btn-sm me-2 mb-2 filter-btn" data-cat="${c}">${c}</button>`
      ).join("");

      filterBox.addEventListener("click", e => {
        const btn = e.target.closest(".filter-btn");
        if (!btn) return;
        filterBox.querySelectorAll(".filter-btn").forEach(b => {
          b.classList.remove("btn-green"); b.classList.add("btn-outline-green");
        });
        btn.classList.add("btn-green"); btn.classList.remove("btn-outline-green");
        const cat = btn.dataset.cat;
        const filtered = cat === "Tất cả" ? PRODUCTS : PRODUCTS.filter(p => p.category === cat);
        renderProducts(filtered, "product-list");
      });
    }

    // Ô tìm kiếm
    const search = document.getElementById("search-input");
    if (search) {
      search.addEventListener("input", () => {
        const kw = search.value.trim().toLowerCase();
        const filtered = PRODUCTS.filter(p => p.name.toLowerCase().includes(kw));
        renderProducts(filtered, "product-list");
      });
    }

    const initial = activeCat === "Tất cả" ? PRODUCTS : PRODUCTS.filter(p => p.category === activeCat);
    renderProducts(initial, "product-list");
  }

  /* ---------- Trang chi tiết sản phẩm ---------- */
  function initDetailPage() {
    const wrap = document.getElementById("detail-wrap");
    if (!wrap) return;
    const id = new URLSearchParams(location.search).get("id");
    const p = findProduct(id);

    if (!p) {
      wrap.innerHTML = `<div class="col-12 text-center py-5">
        <h4>Không tìm thấy sản phẩm</h4>
        <a href="products.html" class="btn btn-green mt-3">Về trang sản phẩm</a></div>`;
      return;
    }

    document.title = p.name + " - FreshDrink Store";
    const pct = getProductDiscount(p.id);
    const deal = getTodayDeal();
    const priceBlock = pct > 0
      ? `<div class="mb-3">
          <span class="h3" style="color:#ef6c00;">${formatVND(Math.round(p.price * (100 - pct) / 100))}</span>
          <span class="text-muted text-decoration-line-through ms-2">${formatVND(p.price)}</span>
          <span class="badge bg-danger ms-2">-${pct}%</span>
          <div class="small text-success mt-1"><i class="bi bi-ticket-perforated"></i>
            Nhập mã <strong>${deal.code}</strong> tại giỏ hàng để được giảm giá hôm nay</div>
        </div>`
      : `<div class="price h3 mb-3" style="color:#ef6c00;">${formatVND(p.price)}</div>`;
    wrap.innerHTML = `
      <div class="col-md-6">
        <img src="${p.img}" alt="${p.name}" class="detail-img" onerror="imgFallback(this,'${p.category}')">
      </div>
      <div class="col-md-6">
        <span class="badge badge-cat mb-2">${p.category}</span>
        <h2 class="fw-bold">${p.name}</h2>
        ${priceBlock}
        <p class="text-muted">${p.desc}</p>
        <div class="d-flex align-items-center gap-2 my-3">
          <span class="fw-semibold">Số lượng:</span>
          <button class="btn btn-outline-secondary qty-btn" id="d-minus">−</button>
          <input id="d-qty" value="1" class="form-control text-center" style="width:60px" readonly>
          <button class="btn btn-outline-secondary qty-btn" id="d-plus">+</button>
        </div>
        <div class="d-flex gap-2">
          <button class="btn btn-orange btn-lg" id="d-add"><i class="bi bi-cart-plus"></i> Thêm vào giỏ</button>
          <a href="cart.html" class="btn btn-green btn-lg" id="d-buy">Đặt hàng ngay</a>
        </div>
      </div>`;

    const qtyInput = document.getElementById("d-qty");
    document.getElementById("d-minus").onclick = () => {
      qtyInput.value = Math.max(1, parseInt(qtyInput.value) - 1);
    };
    document.getElementById("d-plus").onclick = () => {
      qtyInput.value = parseInt(qtyInput.value) + 1;
    };
    document.getElementById("d-add").onclick = () => addToCart(p.id, parseInt(qtyInput.value));
    document.getElementById("d-buy").onclick = () => addToCart(p.id, parseInt(qtyInput.value));

    // Sản phẩm liên quan
    const related = PRODUCTS.filter(x => x.category === p.category && x.id !== p.id).slice(0, 4);
    if (related.length) renderProducts(related, "related-list");

    // Khởi tạo khu vực đánh giá thức uống
    initProductReviews(p.id);
  }

  /* ---------- Đánh giá thức uống trên trang chi tiết ---------- */
  const STAR_LABELS = {
    1: "Rất tệ (1/5)",
    2: "Chưa hài lòng (2/5)",
    3: "Bình thường (3/5)",
    4: "Khá ngon (4/5)",
    5: "Tuyệt vời (5/5)"
  };

  function initProductReviews(productId) {
    const section = document.getElementById("product-reviews-section");
    if (!section) return;
    section.classList.remove("d-none");

    const picker = document.getElementById("star-picker");
    const ratingInput = document.getElementById("rev-rating-input");
    const ratingLabel = document.getElementById("star-picker-label");
    const form = document.getElementById("product-review-form");
    const alertBox = document.getElementById("product-review-alert");
    const authorInput = document.getElementById("rev-author-name");
    const commentInput = document.getElementById("rev-comment");
    const imageInput = document.getElementById("rev-image-input");
    const previewWrap = document.getElementById("rev-image-preview-wrap");
    const previewImg = document.getElementById("rev-image-preview");
    const clearImgBtn = document.getElementById("rev-image-clear");
    const submitBtn = document.getElementById("rev-submit-btn");

    let selectedRating = 5;
    let selectedImageDataUrl = "";

    function readFileAsDataUrl(file) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || ""));
        reader.onerror = () => reject(new Error("Không đọc được tệp ảnh"));
        reader.readAsDataURL(file);
      });
    }

    async function prepareReviewImage(file) {
      if (!file) return "";
      const validType = /^image\/(png|jpeg|jpg|webp|gif)$/i.test(file.type || "");
      const validExt = /\.(png|jpe?g|webp|gif)$/i.test(file.name || "");
      if (!validType && !validExt) {
        throw new Error("Vui lòng chọn tệp ảnh PNG, JPG, WEBP hoặc GIF.");
      }
      if (file.type === "image/gif" || /\.gif$/i.test(file.name || "")) {
        if (file.size > 2.5 * 1024 * 1024) throw new Error("Ảnh GIF tối đa 2.5MB.");
        return readFileAsDataUrl(file);
      }
      const rawUrl = await readFileAsDataUrl(file);
      return new Promise((resolve) => {
        const img = new Image();
        img.onload = () => {
          const maxSide = 960;
          let { width, height } = img;
          if (width > maxSide || height > maxSide) {
            const ratio = Math.min(maxSide / width, maxSide / height);
            width = Math.round(width * ratio);
            height = Math.round(height * ratio);
          }
          const canvas = document.createElement("canvas");
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d");
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, width, height);
          ctx.drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL("image/jpeg", 0.82));
        };
        img.onerror = () => resolve(rawUrl);
        img.src = rawUrl;
      });
    }

    function clearSelectedImage() {
      selectedImageDataUrl = "";
      if (imageInput) imageInput.value = "";
      if (previewImg) previewImg.src = "";
      if (previewWrap) previewWrap.classList.add("d-none");
    }

    if (imageInput && !imageInput.dataset.bound) {
      imageInput.dataset.bound = "1";
      imageInput.addEventListener("change", async () => {
        const file = imageInput.files && imageInput.files[0];
        if (!file) { clearSelectedImage(); return; }
        try {
          selectedImageDataUrl = await prepareReviewImage(file);
          if (previewImg) previewImg.src = selectedImageDataUrl;
          if (previewWrap) previewWrap.classList.remove("d-none");
        } catch (err) {
          clearSelectedImage();
          showFormAlert(alertBox, "danger", escHtml(err.message));
        }
      });
    }

    if (clearImgBtn && !clearImgBtn.dataset.bound) {
      clearImgBtn.dataset.bound = "1";
      clearImgBtn.addEventListener("click", clearSelectedImage);
    }

    function paintStars(val) {
      if (!picker) return;
      picker.querySelectorAll(".star-btn").forEach(btn => {
        const v = Number(btn.dataset.value);
        btn.classList.toggle("active", v <= val);
      });
      if (ratingLabel) ratingLabel.textContent = STAR_LABELS[val] || "";
    }

    if (picker && !picker.dataset.bound) {
      picker.dataset.bound = "1";
      picker.querySelectorAll(".star-btn").forEach(btn => {
        btn.addEventListener("mouseenter", () => paintStars(Number(btn.dataset.value)));
        btn.addEventListener("click", () => {
          selectedRating = Number(btn.dataset.value);
          if (ratingInput) ratingInput.value = String(selectedRating);
          paintStars(selectedRating);
        });
      });
      picker.addEventListener("mouseleave", () => paintStars(selectedRating));
    }

    function syncAuthorField() {
      if (!authorInput) return;
      if (CURRENT_USER && CURRENT_USER.fullName) {
        authorInput.value = CURRENT_USER.fullName;
        authorInput.readOnly = true;
      } else {
        authorInput.readOnly = false;
      }
    }
    syncAuthorField();
    window.syncReviewAuthorField = syncAuthorField;

    async function loadReviews() {
      const avgEl = document.getElementById("rev-avg-score");
      const starsEl = document.getElementById("rev-avg-stars");
      const countEl = document.getElementById("rev-total-count");
      const breakdownEl = document.getElementById("rev-breakdown");
      const listEl = document.getElementById("product-reviews-list");
      try {
        const data = await api("/products/" + encodeURIComponent(productId) + "/reviews");
        const { avg, count, breakdown } = data.summary || { avg: 0, count: 0, breakdown: {} };
        const reviews = data.reviews || [];

        if (avgEl) avgEl.textContent = count ? Number(avg).toFixed(1) : "0.0";
        if (starsEl) starsEl.innerHTML = starsHTML(avg);
        if (countEl) countEl.textContent = count ? `${count} lượt đánh giá` : "Chưa có đánh giá nào";

        if (breakdownEl) {
          breakdownEl.innerHTML = [5, 4, 3, 2, 1].map(star => {
            const c = Number(breakdown[star] || 0);
            const pct = count ? Math.round((c / count) * 100) : 0;
            return `
              <div class="d-flex align-items-center gap-2 mb-2 small">
                <span class="text-nowrap fw-semibold" style="width:42px;">${star} <i class="bi bi-star-fill text-warning"></i></span>
                <div class="progress flex-grow-1" style="height:8px;">
                  <div class="progress-bar bg-success" style="width:${pct}%"></div>
                </div>
                <span class="text-muted text-end" style="width:28px;">${c}</span>
              </div>`;
          }).join("");
        }

        if (listEl) {
          if (!reviews.length) {
            listEl.innerHTML = `
              <div class="card admin-card p-4 text-center text-muted">
                <i class="bi bi-chat-dots fs-2 mb-1"></i>
                <p class="mb-0">Chưa có đánh giá nào cho thức uống này. Hãy là người đầu tiên nhận xét nhé!</p>
              </div>`;
          } else {
            listEl.innerHTML = reviews.map(r => `
              <div class="card admin-card p-3 mb-3">
                <div class="d-flex justify-content-between align-items-start gap-2">
                  <div class="d-flex align-items-center gap-2">
                    <div class="review-user-avatar">${escHtml(getUserInitial(r.authorName))}</div>
                    <div>
                      <div class="fw-bold d-flex align-items-center gap-2 flex-wrap">
                        <span>${escHtml(r.authorName)}</span>
                        ${r.userId ? '<span class="badge bg-success-subtle text-success small fw-normal"><i class="bi bi-patch-check-fill"></i> Thành viên</span>' : ""}
                      </div>
                      <div class="d-flex align-items-center gap-2 small">
                        <span class="stars">${starsHTML(r.rating)}</span>
                        <span class="text-muted">${escHtml(fmtDateTime(r.time))}</span>
                      </div>
                    </div>
                  </div>
                  ${r.canDelete ? `
                    <button type="button" class="btn btn-sm btn-outline-danger" onclick="deleteProductReview(${r.id})" title="Xóa đánh giá">
                      <i class="bi bi-trash"></i>
                    </button>` : ""}
                </div>
                <p class="mb-0 mt-2 text-dark">${escHtml(r.comment)}</p>
                ${r.imageUrl ? `
                  <div class="mt-2">
                    <img src="${escHtml(r.imageUrl)}" alt="Ảnh đánh giá từ ${escHtml(r.authorName)}"
                      class="review-photo-thumb" loading="lazy" onclick="openReviewPhoto('${escHtml(r.imageUrl)}')">
                  </div>` : ""}
              </div>`).join("");
          }
        }
      } catch (err) {
        if (listEl) {
          listEl.innerHTML = `<div class="alert alert-warning mb-0">Không tải được đánh giá: ${escHtml(err.message)}</div>`;
        }
      }
    }

    window.reloadProductReviews = loadReviews;
    window.openReviewPhoto = (url) => {
      const modalEl = document.getElementById("review-photo-modal");
      const modalImg = document.getElementById("review-photo-modal-img");
      if (modalEl && modalImg && typeof bootstrap !== "undefined" && bootstrap.Modal) {
        modalImg.src = url;
        bootstrap.Modal.getOrCreateInstance(modalEl).show();
      } else {
        window.open(url, "_blank", "noopener");
      }
    };
    window.deleteProductReview = async (reviewId) => {
      if (!confirm("Bạn muốn xóa đánh giá này?")) return;
      try {
        await api("/reviews/" + encodeURIComponent(reviewId), "DELETE");
        showToast("Đã xóa đánh giá");
        await loadReviews();
      } catch (err) {
        alert("Không thể xóa đánh giá: " + err.message);
      }
    };

    if (form && !form.dataset.bound) {
      form.dataset.bound = "1";
      form.addEventListener("submit", async e => {
        e.preventDefault();
        const authorName = authorInput ? authorInput.value.trim() : "";
        const comment = commentInput ? commentInput.value.trim() : "";
        const rating = Number(ratingInput ? ratingInput.value : selectedRating);

        if (!authorName) {
          showFormAlert(alertBox, "danger", "Vui lòng nhập tên của bạn.");
          return;
        }
        if (comment.length < 3) {
          showFormAlert(alertBox, "danger", "Vui lòng nhập nhận xét tối thiểu 3 ký tự.");
          return;
        }

        if (submitBtn) submitBtn.disabled = true;
        try {
          await api("/products/" + encodeURIComponent(productId) + "/reviews", "POST", {
            authorName,
            rating,
            comment,
            image: selectedImageDataUrl || null
          });
          showFormAlert(alertBox, "success", '<i class="bi bi-check-circle-fill me-1"></i>Cảm ơn bạn đã gửi đánh giá!');
          if (commentInput) commentInput.value = "";
          clearSelectedImage();
          selectedRating = 5;
          if (ratingInput) ratingInput.value = "5";
          paintStars(5);
          await loadReviews();
        } catch (err) {
          showFormAlert(alertBox, "danger", escHtml(err.message));
        } finally {
          if (submitBtn) submitBtn.disabled = false;
        }
      });
    }

    loadReviews();
  }

  /* ---------- Cấu hình chuyển khoản VietQR động ---------- */
  const VIETQR_CONFIG = {
    bankId: "TCB",                 // Techcombank (970407)
    accountNo: "19075312948010",
    accountName: "NGUYEN HUU TAI",
    template: "compact2"
  };

  function toAsciiUpper(str) {
    return String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[đĐ]/g, "D")
      .replace(/[^a-zA-Z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .toUpperCase();
  }

  window.copyText = function (text) {
    if (!text) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast("Đã sao chép: " + text));
    } else {
      showToast("Nội dung: " + text);
    }
  };

  /* ---------- Trang giỏ hàng ---------- */
  function initCartPage() {
    const tbody = document.getElementById("cart-body");
    if (!tbody) return;
    let currentGrandTotal = 0;

    function buildTransferContent() {
      const form = document.getElementById("checkout-form");
      const nameVal = form ? toAsciiUpper(form.querySelector("[name='name']")?.value) : "";
      const phoneVal = form ? String(form.querySelector("[name='phone']")?.value || "").replace(/\D/g, "") : "";
      const parts = ["FDS"];
      if (nameVal) parts.push(nameVal.slice(0, 22));
      if (phoneVal) parts.push(phoneVal);
      if (parts.length === 1) parts.push("THANH TOAN DON HANG");
      return parts.join(" ").slice(0, 50);
    }

    function updateVietQR() {
      const img = document.getElementById("qr-payment-img");
      const contentEl = document.getElementById("qr-transfer-content");
      const copyBtn = document.getElementById("copy-qr-content-btn");
      const addInfo = buildTransferContent();
      if (contentEl) contentEl.textContent = addInfo;
      if (copyBtn) copyBtn.onclick = () => window.copyText(addInfo);
      if (!img) return;

      const amount = Math.max(0, Math.round(currentGrandTotal));
      const params = new URLSearchParams({
        amount: String(amount),
        addInfo,
        accountName: VIETQR_CONFIG.accountName
      });
      img.src = `https://img.vietqr.io/image/${VIETQR_CONFIG.bankId}-${VIETQR_CONFIG.accountNo}-${VIETQR_CONFIG.template}.png?${params.toString()}`;
    }

    window.updateVietQR = updateVietQR;
    let appliedCoupon = "";
    // Không tự động điền hoặc áp dụng lại mã giảm giá cũ khi mở giỏ hàng
    setCoupon("");
    const couponInputInit = document.getElementById("coupon-input");
    if (couponInputInit) couponInputInit.value = "";
    window.resetCartCouponState = () => {
      appliedCoupon = "";
      if (couponInputInit) couponInputInit.value = "";
    };
    window.refreshCartView = renderCart;

    async function syncCartCouponsFromApi() {
      try {
        const rows = await api("/coupons");
        if (Array.isArray(rows)) {
          localStorage.setItem("freshdrink_coupons", JSON.stringify(rows));
        }
      } catch {
        // Giữ dữ liệu localStorage nếu chưa kết nối API
      }
      renderMemberCouponHints();
    }

    function renderMemberCouponHints() {
      const box = document.getElementById("member-coupon-hints");
      if (!box) return;
      if (!CURRENT_USER || CURRENT_USER.role === "admin") {
        box.classList.add("d-none");
        box.innerHTML = "";
        return;
      }
      let customCoupons = [];
      try {
        customCoupons = JSON.parse(localStorage.getItem("freshdrink_coupons") || "[]");
        if (!Array.isArray(customCoupons)) customCoupons = [];
      } catch {
        customCoupons = [];
      }
      const membership = CURRENT_MEMBERSHIP || computeTierFromSpent(0);
      const eligible = customCoupons.filter(c => {
        if (!c || c.active === false) return false;
        const maxUses = Number(c.maxUses ?? c.quantity);
        const usedCount = Math.max(0, Number(c.usedCount) || 0);
        if (Number.isFinite(maxUses) && maxUses > 0 && usedCount >= maxUses) return false;
        return !checkMemberCouponError(c, CURRENT_USER, membership);
      });

      if (!eligible.length) {
        box.classList.add("d-none");
        box.innerHTML = "";
        return;
      }
      box.classList.remove("d-none");
      box.innerHTML = `
        <div class="small text-muted mb-1">
          <i class="bi bi-award text-warning me-1"></i>Ưu đãi thành viên (<strong>Hạng ${escHtml(membership.label)}</strong>):
        </div>
        <div class="d-flex flex-wrap gap-1">
          ${eligible.map(c => {
            const discText = c.type === "percent" ? `-${c.value}%` : `-${formatVND(Number(c.value) || 0)}`;
            return `<button type="button" class="btn btn-sm btn-outline-success py-0 px-2 member-hint-pill" data-code="${escHtml(c.code)}">
              <i class="bi bi-ticket-perforated me-1"></i>${escHtml(c.code)} (${discText})
            </button>`;
          }).join("")}
        </div>`;

      box.querySelectorAll(".member-hint-pill").forEach(btn => {
        btn.addEventListener("click", () => {
          const input = document.getElementById("coupon-input");
          const apply = document.getElementById("apply-coupon");
          if (input && apply) {
            input.value = btn.dataset.code || "";
            apply.click();
          }
        });
      });
    }
    window.renderMemberCouponHints = renderMemberCouponHints;
    syncCartCouponsFromApi();

    function renderCart() {
      const cart = getCart();
      const emptyBox = document.getElementById("cart-empty");
      const cartContent = document.getElementById("cart-content");

      if (cart.length === 0) {
        appliedCoupon = "";
        setCoupon("");
        emptyBox.classList.remove("d-none");
        cartContent.classList.add("d-none");
        return;
      }
      emptyBox.classList.add("d-none");
      cartContent.classList.remove("d-none");

      let total = 0;
      tbody.innerHTML = cart.map(item => {
        const p = findProduct(item.id);
        const sub = p.price * item.qty;
        total += sub;
        return `
          <tr>
            <td>
              <div class="d-flex align-items-center gap-2">
                <img src="${p.img}" class="cart-thumb" alt="${p.name}" onerror="imgFallback(this,'${p.category}')">
                <div><div class="fw-semibold">${p.name}</div>
                  <small class="text-muted">${p.category}</small></div>
              </div>
            </td>
            <td class="text-nowrap">${formatVND(p.price)}</td>
            <td>
              <div class="d-flex align-items-center gap-1">
                <button class="btn btn-sm btn-outline-secondary qty-btn" onclick="changeQty(${p.id},-1)">−</button>
                <span class="px-2">${item.qty}</span>
                <button class="btn btn-sm btn-outline-secondary qty-btn" onclick="changeQty(${p.id},1)">+</button>
              </div>
            </td>
            <td class="text-nowrap fw-semibold">${formatVND(sub)}</td>
            <td><button class="btn btn-sm btn-outline-danger" onclick="removeItem(${p.id})"><i class="bi bi-trash"></i></button></td>
          </tr>`;
      }).join("");

      // ----- Tính giảm giá từ mã do khách tự nhập và bấm Áp dụng -----
      const deal = getTodayDeal();
      const upperCode = appliedCoupon ? appliedCoupon.trim().toUpperCase() : "";
      let discount = 0;
      let appliedLabel = "";
      let appliedDesc = "";
      let customInactive = false;
      let customExhausted = false;
      let customScopeError = "";
      const couponMsg = document.getElementById("coupon-msg");
      const discountRow = document.getElementById("discount-row");

      if (upperCode && deal && upperCode === deal.code) {
        discount = cart.reduce((sum, item) => {
          const p = findProduct(item.id);
          if (dealAppliesTo(deal, item.id)) {
            return sum + Math.round(p.price * item.qty * deal.percent / 100);
          }
          return sum;
        }, 0);
        if (discount > 0) {
          appliedLabel = deal.code;
          appliedDesc = `giảm ${deal.percent}%`;
        }
      } else if (upperCode) {
        let customCoupons = [];
        try {
          customCoupons = JSON.parse(localStorage.getItem("freshdrink_coupons") || "[]");
          if (!Array.isArray(customCoupons)) customCoupons = [];
        } catch {
          customCoupons = [];
        }
        const matched = customCoupons.find(c => c && String(c.code || "").trim().toUpperCase() === upperCode);
        if (matched) {
          const maxUses = Number(matched.maxUses ?? matched.quantity);
          const usedCount = Math.max(0, Number(matched.usedCount) || 0);
          const scopeErr = checkMemberCouponError(matched, CURRENT_USER, CURRENT_MEMBERSHIP);
          if (matched.active === false) {
            customInactive = true;
          } else if (Number.isFinite(maxUses) && maxUses > 0 && usedCount >= maxUses) {
            customExhausted = true;
          } else if (scopeErr) {
            customScopeError = scopeErr;
          } else {
            const val = Number(matched.value) || 0;
            if (matched.type === "percent" && val > 0) {
              const pct = Math.min(100, val);
              discount = Math.round(total * pct / 100);
              appliedLabel = upperCode;
              appliedDesc = `giảm ${pct}%`;
            } else if (matched.type === "fixed" && val > 0) {
              discount = Math.min(total, Math.round(val));
              appliedLabel = upperCode;
              appliedDesc = `giảm ${formatVND(Math.round(val))}`;
            }
          }
        }
      }

      const grandTotal = Math.max(0, total - discount);
      currentGrandTotal = grandTotal;

      document.getElementById("cart-total").textContent = formatVND(total);
      if (discountRow) {
        if (discount > 0) {
          discountRow.classList.remove("d-none");
          document.getElementById("discount-amount").textContent = "-" + formatVND(discount);
          document.getElementById("discount-label").textContent = `Giảm giá (${appliedLabel})`;
        } else {
          discountRow.classList.add("d-none");
        }
      }
      const grandEl = document.getElementById("cart-grand");
      if (grandEl) grandEl.textContent = formatVND(grandTotal);
      const tInput = document.getElementById("checkout-total");
      if (tInput) tInput.textContent = formatVND(grandTotal);
      updateVietQR();

      // Thông báo trạng thái mã
      if (couponMsg) {
        if (upperCode && discount > 0) {
          couponMsg.className = "small text-success mt-1";
          couponMsg.textContent = `Đã áp dụng mã ${appliedLabel} (${appliedDesc}).`;
        } else if (customScopeError) {
          couponMsg.className = "small text-danger mt-1";
          couponMsg.textContent = customScopeError;
        } else if (customExhausted) {
          couponMsg.className = "small text-danger mt-1";
          couponMsg.textContent = "Mã giảm giá đã hết lượt sử dụng";
        } else if (customInactive) {
          couponMsg.className = "small text-danger mt-1";
          couponMsg.textContent = `Mã ${upperCode} hiện đang tạm tắt.`;
        } else if (upperCode && discount === 0) {
          couponMsg.className = "small text-danger mt-1";
          couponMsg.textContent = "Mã không hợp lệ hoặc không áp dụng cho sản phẩm trong giỏ hôm nay.";
        } else {
          couponMsg.textContent = "";
        }
      }
    }

    // expose để dùng inline
    window.changeQty = (id, delta) => {
      const cart = getCart();
      const item = cart.find(i => i.id === id);
      if (!item) return;
      item.qty += delta;
      if (item.qty <= 0) {
        const idx = cart.indexOf(item);
        cart.splice(idx, 1);
      }
      saveCart(cart);
      renderCart();
    };

    window.removeItem = (id) => {
      let cart = getCart().filter(i => i.id !== id);
      saveCart(cart);
      renderCart();
    };

    const clearCartBtn = document.getElementById("clear-cart-btn");
    if (clearCartBtn && !clearCartBtn.dataset.bound) {
      clearCartBtn.dataset.bound = "1";
      clearCartBtn.addEventListener("click", () => {
        if (!confirm("Xóa toàn bộ sản phẩm trong giỏ hàng?")) return;
        saveCart([]);
        setCoupon("");
        renderCart();
        showToast("Đã làm trống giỏ hàng");
      });
    }

    // Áp dụng / xóa mã giảm giá (chỉ tính khi khách tự nhập và bấm Áp dụng)
    const applyBtn = document.getElementById("apply-coupon");
    const couponInput = document.getElementById("coupon-input");
    if (applyBtn && couponInput) {
      couponInput.value = "";
      applyBtn.addEventListener("click", async () => {
        await syncCartCouponsFromApi();
        appliedCoupon = couponInput.value.trim().toUpperCase();
        setCoupon(appliedCoupon);
        renderCart();
      });
      couponInput.addEventListener("keydown", e => {
        if (e.key === "Enter") { e.preventDefault(); applyBtn.click(); }
      });
    }

    // Phương thức thanh toán: hiển thị QR khi chọn chuyển khoản
    const qrBox = document.getElementById("qr-box");
    document.querySelectorAll("input[name='pay']").forEach(radio => {
      radio.addEventListener("change", () => {
        const showQr = radio.value === "bank" && radio.checked;
        if (qrBox) qrBox.classList.toggle("d-none", !showQr);
        if (showQr) updateVietQR();
      });
    });

    // Cập nhật lại mã QR khi khách nhập/sửa tên hoặc SĐT
    const checkoutFormEl = document.getElementById("checkout-form");
    if (checkoutFormEl) {
      let qrTimer = null;
      ["name", "phone"].forEach(field => {
        const inp = checkoutFormEl.querySelector(`[name='${field}']`);
        if (inp) {
          inp.addEventListener("input", () => {
            clearTimeout(qrTimer);
            qrTimer = setTimeout(updateVietQR, 350);
          });
        }
      });
    }

    // Hoàn tất đặt hàng
    const form = document.getElementById("checkout-form");
    if (form) {
      form.addEventListener("submit", async e => {
        e.preventDefault();
        const cart = getCart();
        if (cart.length === 0) return;

        const pay = document.querySelector("input[name='pay']:checked");
        const method = pay && pay.value === "bank" ? "Chuyển khoản QR" : "Tiền mặt";
        const iceRadio = document.querySelector("input[name='ice']:checked");
        const ice = iceRadio ? iceRadio.value : "Đá chung";

        const couponCode = (appliedCoupon || getCoupon()).trim().toUpperCase();
        let customCoupon = null;
        if (couponCode) {
          try {
            const list = JSON.parse(localStorage.getItem("freshdrink_coupons") || "[]");
            if (Array.isArray(list)) {
              const found = list.find(c => c && c.active !== false && String(c.code || "").trim().toUpperCase() === couponCode);
              if (found) {
                const maxUses = Number(found.maxUses ?? found.quantity);
                const usedCount = Math.max(0, Number(found.usedCount) || 0);
                if (Number.isFinite(maxUses) && maxUses > 0 && usedCount >= maxUses) {
                  alert("Mã giảm giá đã hết lượt sử dụng");
                  renderCart();
                  return;
                }
                const scopeErr = checkMemberCouponError(found, CURRENT_USER, CURRENT_MEMBERSHIP);
                if (scopeErr) {
                  alert(scopeErr);
                  renderCart();
                  return;
                }
                customCoupon = { code: couponCode, type: found.type, value: Number(found.value) || 0, scope: found.scope || "all" };
              }
            }
          } catch {}
        }

        let order;
        try {
          order = await api("/orders", "POST", {
            name: form.querySelector("[name='name']").value.trim(),
            phone: form.querySelector("[name='phone']").value.trim(),
            address: form.querySelector("[name='address']").value.trim(),
            payment: method,
            ice,
            coupon: couponCode,
            customCoupon,
            items: cart.map(i => ({ id: i.id, qty: i.qty }))
          });
        } catch (err) {
          alert("Đặt hàng thất bại: " + err.message);
          return;
        }

        // Chỉ tăng usedCount lên 1 khi đặt hàng thành công và có áp dụng mã tự tạo
        if (customCoupon && Number(order.discount) > 0) {
          try {
            const list = JSON.parse(localStorage.getItem("freshdrink_coupons") || "[]");
            if (Array.isArray(list)) {
              const idx = list.findIndex(c => c && String(c.code || "").trim().toUpperCase() === customCoupon.code);
              if (idx >= 0) {
                list[idx].usedCount = Math.max(0, Number(list[idx].usedCount) || 0) + 1;
                localStorage.setItem("freshdrink_coupons", JSON.stringify(list));
              }
            }
          } catch {}
          await syncCartCouponsFromApi();
        }

        const msg = document.getElementById("order-success");
        msg.classList.remove("d-none");
        let trackHtml = `Bạn có thể <a href="dang-nhap.html" class="alert-link">đăng nhập</a> để theo dõi đơn hàng dễ dàng hơn.`;
        if (CURRENT_USER && CURRENT_USER.role === "admin") {
          trackHtml = `Bạn có thể theo dõi đơn trong trang <a href="quan-ly.html" class="alert-link">Quản lý đơn</a>.`;
        } else if (CURRENT_USER) {
          trackHtml = `Bạn có thể theo dõi đơn trong trang <a href="tai-khoan.html" class="alert-link">Tài khoản của tôi</a>.`;
        }
        msg.innerHTML = `<i class="bi bi-check-circle-fill me-1"></i>
          Đặt hàng thành công! Mã đơn <strong>${order.code}</strong> · Phương thức: <strong>${method}</strong> · Loại đá: <strong>${ice}</strong>.
          ${trackHtml}`;
        saveCart([]);
        setCoupon("");
        renderCart();
        form.reset();
        if (qrBox) qrBox.classList.add("d-none");
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  /* ---------- Đồng bộ thông tin quán lên Header / Footer / Floating / Contact ---------- */
  let CURRENT_STORE_INFO = getCachedStoreInfo();

  function formatBrandHTML(name) {
    const clean = String(name || DEFAULT_STORE_INFO.storeName).trim();
    const parts = clean.split(/\s+/);
    if (parts.length >= 2) {
      const last = parts.pop();
      return `<i class="bi bi-cup-straw leaf"></i> ${escHtml(parts.join(" "))} <span class="leaf">${escHtml(last)}</span>`;
    }
    return `<i class="bi bi-cup-straw leaf"></i> ${escHtml(clean)}`;
  }

  function applyStoreInfoToPage(info) {
    const data = { ...DEFAULT_STORE_INFO, ...(info || {}) };
    CURRENT_STORE_INFO = data;
    const telHref = "tel:" + String(data.phone || "").replace(/[^\d+]/g, "");

    CONTACT.facebook = data.facebook || DEFAULT_STORE_INFO.facebook;
    CONTACT.zalo = data.zalo || DEFAULT_STORE_INFO.zalo;
    CONTACT.phone = String(data.phone || "").replace(/[^\d+]/g, "") || "0896421115";

    // Header / Top bar
    const topbarPhone = document.getElementById("topbar-phone-link");
    if (topbarPhone) {
      topbarPhone.href = telHref;
      topbarPhone.textContent = data.phone;
    }
    const topbarHours = document.getElementById("topbar-hours-text");
    if (topbarHours) {
      topbarHours.textContent = `Mở cửa ${data.openHours}`;
    }

    // Navbar brand
    const navBrand = document.querySelector(".navbar .navbar-brand");
    if (navBrand) {
      navBrand.innerHTML = formatBrandHTML(data.storeName);
    }

    // Nút liên hệ nổi
    const fcFb = document.querySelector("#float-contact .fc-fb");
    const fcZalo = document.querySelector("#float-contact .fc-zalo");
    const fcPhone = document.querySelector("#float-contact .fc-phone");
    if (fcFb) {
      fcFb.href = data.facebook || "#";
      fcFb.classList.toggle("d-none", !data.facebook);
    }
    if (fcZalo) {
      fcZalo.href = data.zalo || "#";
      fcZalo.classList.toggle("d-none", !data.zalo);
    }
    if (fcPhone) fcPhone.href = telHref;

    // Footer toàn trang
    const footerBrand = document.querySelector("footer h5");
    if (footerBrand) {
      footerBrand.innerHTML = `<i class="bi bi-cup-straw"></i> ${escHtml(data.storeName)}`;
    }
    const footerAddrIcon = document.querySelector("footer .bi-geo-alt");
    if (footerAddrIcon && footerAddrIcon.parentElement) {
      footerAddrIcon.parentElement.innerHTML = `<i class="bi bi-geo-alt"></i> ${escHtml(data.address)}`;
    }
    const footerPhoneIcon = document.querySelector("footer .bi-telephone");
    if (footerPhoneIcon && footerPhoneIcon.parentElement) {
      footerPhoneIcon.parentElement.innerHTML = `<i class="bi bi-telephone"></i> ${escHtml(data.phone)}`;
    }
    const footerEmailIcon = document.querySelector("footer .bi-envelope");
    if (footerEmailIcon && footerEmailIcon.parentElement) {
      footerEmailIcon.parentElement.innerHTML = `<i class="bi bi-envelope"></i> ${escHtml(data.email)}`;
    }
    const footerCopy = document.querySelector("footer p.text-center");
    if (footerCopy) {
      footerCopy.textContent = `© 2026 ${data.storeName}. All rights reserved.`;
    }

    // Trang contact.html (khối hiển thị cho khách)
    const nameEl = document.getElementById("info-store-name");
    const addrEl = document.getElementById("info-store-address");
    const phoneEl = document.getElementById("info-store-phone");
    const emailEl = document.getElementById("info-store-email");
    const hoursEl = document.getElementById("info-store-hours");
    const socialBox = document.getElementById("info-social-links");
    const mapFrame = document.getElementById("contact-map-iframe");

    if (nameEl) nameEl.textContent = data.storeName;
    if (addrEl) addrEl.textContent = data.address;
    if (phoneEl) phoneEl.textContent = data.phone;
    if (emailEl) emailEl.textContent = data.email;
    if (hoursEl) hoursEl.textContent = data.openHours;

    if (socialBox) {
      const links = [];
      if (data.facebook) {
        links.push(`<a href="${escHtml(data.facebook)}" target="_blank" rel="noopener" class="btn btn-sm text-white" style="background:#1877f2;"><i class="bi bi-facebook"></i> Facebook</a>`);
      }
      if (data.zalo) {
        links.push(`<a href="${escHtml(data.zalo)}" target="_blank" rel="noopener" class="btn btn-sm text-white" style="background:#0068ff;"><i class="bi bi-chat-dots-fill"></i> Zalo</a>`);
      }
      if (data.instagram) {
        links.push(`<a href="${escHtml(data.instagram)}" target="_blank" rel="noopener" class="btn btn-outline-green btn-sm"><i class="bi bi-instagram"></i> Instagram</a>`);
      }
      if (data.tiktok) {
        links.push(`<a href="${escHtml(data.tiktok)}" target="_blank" rel="noopener" class="btn btn-outline-green btn-sm"><i class="bi bi-tiktok"></i> TikTok</a>`);
      }
      socialBox.innerHTML = links.length
        ? links.join("")
        : '<span class="small text-muted">Chưa cập nhật liên kết mạng xã hội.</span>';
    }

    if (mapFrame && data.address) {
      const nextMapSrc = `https://www.google.com/maps?q=${encodeURIComponent(data.address)}&output=embed`;
      if (mapFrame.dataset.addr !== data.address) {
        mapFrame.dataset.addr = data.address;
        if (data.address !== DEFAULT_STORE_INFO.address) {
          mapFrame.src = nextMapSrc;
        }
      }
    }

    // Điền form sửa của Admin nếu có
    fillStoreAdminForm(data);
  }

  function fillStoreAdminForm(data) {
    const map = {
      "edit-store-name": data.storeName,
      "edit-store-address": data.address,
      "edit-store-phone": data.phone,
      "edit-store-email": data.email,
      "edit-store-hours": data.openHours,
      "edit-store-fb": data.facebook,
      "edit-store-zalo": data.zalo,
      "edit-store-ig": data.instagram,
      "edit-store-tiktok": data.tiktok
    };
    for (const [id, val] of Object.entries(map)) {
      const el = document.getElementById(id);
      if (el) el.value = val || "";
    }
  }

  async function loadLatestStoreInfo() {
    applyStoreInfoToPage(getCachedStoreInfo());
    try {
      const fresh = await api("/store-info");
      if (fresh && typeof fresh === "object") {
        const merged = { ...DEFAULT_STORE_INFO, ...fresh };
        saveCachedStoreInfo(merged);
        applyStoreInfoToPage(merged);
      }
    } catch {
      // Nếu không có API server thì giữ dữ liệu từ localStorage
    }
  }

  function getLocalContactMessages() {
    try {
      const list = JSON.parse(localStorage.getItem(CONTACT_MSG_KEY) || "[]");
      return Array.isArray(list) ? list : [];
    } catch {
      return [];
    }
  }

  function saveLocalContactMessages(list) {
    try {
      localStorage.setItem(CONTACT_MSG_KEY, JSON.stringify(list));
    } catch {
      // Bỏ qua nếu localStorage lỗi
    }
  }

  async function loadAdminContactMessages() {
    const listEl = document.getElementById("contact-messages-list");
    const countEl = document.getElementById("contact-msg-count");
    if (!listEl) return;

    listEl.innerHTML = `<div class="text-muted small py-3"><i class="bi bi-hourglass-split me-1"></i> Đang tải lời nhắn...</div>`;
    let messages = [];
    let fromApi = true;
    try {
      messages = await api("/contact");
    } catch (err) {
      if (err && (err.status === 401 || err.status === 403)) {
        listEl.innerHTML = `<div class="alert alert-warning mb-0">${escHtml(err.message)}</div>`;
        return;
      }
      fromApi = false;
      messages = getLocalContactMessages();
    }

    if (countEl) countEl.textContent = messages.length;
    if (!messages.length) {
      listEl.innerHTML = `
        <div class="text-center text-muted py-5">
          <i class="bi bi-inbox display-5"></i>
          <p class="mt-2 mb-0">Chưa có lời nhắn nào từ khách hàng.</p>
        </div>`;
      return;
    }

    listEl.innerHTML = messages.map(m => `
      <div class="border rounded-3 p-3 mb-2 bg-light-subtle">
        <div class="d-flex flex-wrap justify-content-between align-items-start gap-2">
          <div>
            <div class="fw-bold">${escHtml(m.name)}</div>
            <div class="small text-muted">
              <a href="mailto:${escHtml(m.email)}" class="text-success me-2"><i class="bi bi-envelope"></i> ${escHtml(m.email)}</a>
              ${m.phone ? `<a href="tel:${escHtml(m.phone)}" class="text-success"><i class="bi bi-telephone"></i> ${escHtml(m.phone)}</a>` : ""}
            </div>
          </div>
          <div class="d-flex align-items-center gap-2">
            <small class="text-muted">${m.time ? escHtml(fmtDateTime(m.time)) : ""}</small>
            <button type="button" class="btn btn-sm btn-outline-danger" onclick="adminDeleteContactMsg('${escHtml(m.id)}', ${fromApi})" title="Xóa lời nhắn">
              <i class="bi bi-trash"></i>
            </button>
          </div>
        </div>
        <p class="mb-0 mt-2 small text-dark">${escHtml(m.message)}</p>
      </div>`).join("");
  }

  window.adminDeleteContactMsg = async (id, fromApi) => {
    if (!confirm("Xóa lời nhắn này?")) return;
    if (fromApi) {
      try {
        await api("/contact/" + encodeURIComponent(id), "DELETE");
      } catch (err) {
        alert("Không xóa được lời nhắn: " + err.message);
        return;
      }
    } else {
      saveLocalContactMessages(getLocalContactMessages().filter(m => String(m.id) !== String(id)));
    }
    showToast("Đã xóa lời nhắn");
    loadAdminContactMessages();
  };

  function syncContactPageMode(user) {
    const viewBox = document.getElementById("store-info-view");
    const adminWrap = document.getElementById("store-info-admin-wrap");
    const adminBadge = document.getElementById("store-admin-badge");
    const guestBox = document.getElementById("contact-guest-box");
    const adminMsgsBox = document.getElementById("contact-admin-messages-box");
    if (!viewBox && !adminWrap && !guestBox && !adminMsgsBox) return;

    const isAdmin = Boolean(user && user.role === "admin");
    if (viewBox) viewBox.classList.toggle("d-none", isAdmin);
    if (adminWrap) adminWrap.classList.toggle("d-none", !isAdmin);
    if (adminBadge) adminBadge.classList.toggle("d-none", !isAdmin);
    if (guestBox) guestBox.classList.toggle("d-none", isAdmin);
    if (adminMsgsBox) adminMsgsBox.classList.toggle("d-none", !isAdmin);

    if (isAdmin) {
      fillStoreAdminForm(CURRENT_STORE_INFO);
      loadAdminContactMessages();
    }
  }

  /* ---------- Trang liên hệ ---------- */
  function initContactPage() {
    const form = document.getElementById("contact-form");
    if (form && !form.dataset.bound) {
      form.dataset.bound = "1";
      form.addEventListener("submit", async e => {
        e.preventDefault();
        const f = form.querySelectorAll("input, textarea");
        const payload = {
          name: f[0].value.trim(),
          email: f[1].value.trim(),
          phone: f[2].value.trim(),
          message: f[3].value.trim()
        };
        try {
          await api("/contact", "POST", payload);
        } catch (err) {
          if (err && err.status && err.status < 500 && err.status !== 404) {
            alert("Gửi liên hệ thất bại: " + err.message);
            return;
          }
          // Fallback localStorage nếu không có backend API
          const localList = getLocalContactMessages();
          localList.unshift({ id: genCode("MSG"), ...payload, time: new Date().toISOString() });
          saveLocalContactMessages(localList);
        }
        const okBox = document.getElementById("contact-success");
        if (okBox) okBox.classList.remove("d-none");
        form.reset();
      });
    }

    const storeForm = document.getElementById("store-info-form");
    if (storeForm && !storeForm.dataset.bound) {
      storeForm.dataset.bound = "1";
      storeForm.addEventListener("submit", async e => {
        e.preventDefault();
        const alertEl = document.getElementById("store-info-alert");
        const saveBtn = document.getElementById("store-info-save-btn");
        const payload = {
          storeName: document.getElementById("edit-store-name").value.trim(),
          address: document.getElementById("edit-store-address").value.trim(),
          phone: document.getElementById("edit-store-phone").value.trim(),
          email: document.getElementById("edit-store-email").value.trim(),
          openHours: document.getElementById("edit-store-hours").value.trim(),
          facebook: document.getElementById("edit-store-fb").value.trim(),
          zalo: document.getElementById("edit-store-zalo").value.trim(),
          instagram: document.getElementById("edit-store-ig").value.trim(),
          tiktok: document.getElementById("edit-store-tiktok").value.trim()
        };

        if (!payload.storeName || !payload.address || !payload.phone || !payload.email || !payload.openHours) {
          showFormAlert(alertEl, "danger", "Vui lòng điền đầy đủ tên quán, địa chỉ, hotline, email và giờ mở cửa.");
          return;
        }

        if (saveBtn) saveBtn.disabled = true;
        try {
          let savedInfo = payload;
          let savedMode = "MySQL";
          try {
            savedInfo = await api("/store-info", "PUT", payload);
          } catch (err) {
            if (err && (err.status === 400 || err.status === 401 || err.status === 403)) {
              throw err;
            }
            savedMode = "localStorage";
          }
          const merged = { ...DEFAULT_STORE_INFO, ...savedInfo };
          saveCachedStoreInfo(merged);
          applyStoreInfoToPage(merged);
          showFormAlert(
            alertEl,
            "success",
            `<i class="bi bi-check-circle-fill me-1"></i>Đã lưu thông tin quán (${savedMode}) và đồng bộ giao diện.`
          );
          showToast("Đã cập nhật thông tin quán");
        } catch (err) {
          showFormAlert(alertEl, "danger", escHtml(err.message));
        } finally {
          if (saveBtn) saveBtn.disabled = false;
        }
      });
    }

    const refreshBtn = document.getElementById("contact-msg-refresh");
    if (refreshBtn && !refreshBtn.dataset.bound) {
      refreshBtn.dataset.bound = "1";
      refreshBtn.addEventListener("click", loadAdminContactMessages);
    }
  }

  /* ---------- Nút liên hệ nổi: Facebook & Zalo ---------- */
  function injectFloatingContact() {
    if (document.getElementById("float-contact")) return;
    const box = document.createElement("div");
    box.id = "float-contact";
    box.innerHTML = `
      <a href="${CONTACT.facebook}" target="_blank" rel="noopener" class="fc-btn fc-fb" title="Facebook">
        <i class="bi bi-facebook"></i>
      </a>
      <a href="${CONTACT.zalo}" target="_blank" rel="noopener" class="fc-btn fc-zalo" title="Zalo">Zalo</a>
      <a href="tel:${CONTACT.phone}" class="fc-btn fc-phone" title="Gọi điện">
        <i class="bi bi-telephone-fill"></i>
      </a>`;
    document.body.appendChild(box);
  }

  /* ---------- Giới thiệu các loại đồ uống (carousel) ---------- */
  const DRINK_TYPES = [
    {
      name: "Trà sữa",
      cat: "Trà sữa",
      tag: "Bán chạy nhất",
      priceFrom: "30.000₫",
      rating: "4.9",
      sold: "1.5k+ ly/tháng",
      signature: "Trà sữa trân châu đen",
      highlights: ["Trà ủ nguyên lá đậm vị", "Trân châu nấu mới mỗi ngày", "Tùy chỉnh đường & đá"],
      img: "https://images.unsplash.com/photo-1558857563-b371033873b8?auto=format&fit=crop&w=1000&q=80",
      desc: "Sự kết hợp béo ngậy giữa trà thơm và sữa, cùng trân châu dai mềm. Ngọt dịu, mát lạnh — món tủ của giới trẻ."
    },
    {
      name: "Trà trái cây",
      cat: "Trà trái cây & Macchiato",
      tag: "Giải nhiệt tức thì",
      priceFrom: "25.000₫",
      rating: "4.8",
      sold: "1.1k+ ly/tháng",
      signature: "Trà đào cam sả",
      highlights: ["Trái cây tươi cắt mới", "Vị chua ngọt thanh mát", "Giàu vitamin C tự nhiên"],
      img: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=1000&q=80",
      desc: "Trà thanh mát hòa quyện trái cây tươi như đào, cam, sả... Vị chua ngọt tự nhiên, giàu vitamin, giải nhiệt tức thì."
    },
    {
      name: "Cà phê",
      cat: "Cà phê",
      tag: "Đậm vị phin Việt",
      priceFrom: "20.000₫",
      rating: "4.9",
      sold: "1.3k+ ly/tháng",
      signature: "Cà phê muối",
      highlights: ["Hạt rang mộc nguyên chất", "Kem muối béo mặn độc đáo", "Tỉnh táo suốt ngày dài"],
      img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=1000&q=80",
      desc: "Cà phê phin nguyên chất, đậm đà và thơm lừng. Một ly cà phê sữa đá đánh thức năng lượng cho cả ngày dài."
    },
    {
      name: "Sinh tố",
      cat: "Nước ép & Sinh tố",
      tag: "Béo mịn bổ dưỡng",
      priceFrom: "40.000₫",
      rating: "4.8",
      sold: "850+ ly/tháng",
      signature: "Sinh tố bơ sáp",
      highlights: ["Trái cây chín cây chọn lọc", "Xay mịn cùng sữa tươi", "Không chất bảo quản"],
      img: "https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?auto=format&fit=crop&w=1000&q=80",
      desc: "Trái cây tươi xay mịn cùng sữa, béo ngậy và giàu dinh dưỡng. Bơ, xoài, dâu... đủ vị cho bạn lựa chọn."
    },
    {
      name: "Nước ép",
      cat: "Nước ép & Sinh tố",
      tag: "100% nguyên chất",
      priceFrom: "30.000₫",
      rating: "4.7",
      sold: "720+ ly/tháng",
      signature: "Nước ép cam tươi",
      highlights: ["Ép lạnh giữ trọn dưỡng chất", "Không đường tinh luyện", "Thanh lọc & đẹp da"],
      img: "https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=1000&q=80",
      desc: "Nước ép nguyên chất 100% từ cam, dứa, dưa hấu... Không đường tinh luyện, thanh lọc cơ thể và bổ sung vitamin."
    }
  ];

  function renderDrinkIntro() {
    const el = document.getElementById("drink-intro");
    if (!el) return;

    const total = DRINK_TYPES.length;
    const navTabs = DRINK_TYPES.map((d, i) => `
      <button type="button" data-bs-target="#drinkCarousel" data-bs-slide-to="${i}"
        class="drink-tab-btn ${i === 0 ? "active" : ""}" aria-label="${d.name}">
        <span class="drink-tab-dot"></span>${d.name}
      </button>`).join("");

    const slides = DRINK_TYPES.map((d, i) => `
      <div class="carousel-item ${i === 0 ? "active" : ""}">
        <div class="row g-0 align-items-center drink-slide position-relative">
          <div class="col-lg-6 order-lg-2 text-center py-4 py-lg-5 px-3">
            <div class="showcase-3d">
              <div class="orbit-ring"></div>
              <div class="blob-wrap">
                <span class="blob-bg"></span>
                <img src="${d.img}" class="drink-blob-img" alt="${d.name}">
                <span class="drop drop-1"></span>
                <span class="drop drop-2"></span>
                <span class="drop drop-3"></span>
                <span class="drop drop-4"></span>
              </div>
              <div class="float-chip chip-top-left anim-chip">
                <span class="chip-icon bg-warning-subtle text-warning"><i class="bi bi-star-fill"></i></span>
                <div class="text-start lh-sm">
                  <div class="fw-bold small text-dark">${d.rating} ★ Đánh giá</div>
                  <small class="text-muted">${d.sold}</small>
                </div>
              </div>
              <div class="float-chip chip-bottom-right anim-chip">
                <span class="chip-icon bg-success-subtle text-success"><i class="bi bi-cup-hot-fill"></i></span>
                <div class="text-start lh-sm">
                  <small class="text-muted d-block">Món nổi bật</small>
                  <div class="fw-bold small text-dark">${d.signature}</div>
                </div>
              </div>
            </div>
          </div>

          <div class="col-lg-6 order-lg-1 d-flex flex-column justify-content-center p-4 p-lg-5">
            <div class="d-flex align-items-center gap-2 mb-2 anim-item">
              <span class="badge drink-badge-pill"><i class="bi bi-sparkles me-1"></i>${d.tag}</span>
              <span class="slide-counter">0${i + 1} / 0${total}</span>
            </div>
            <h3 class="fw-bold mb-2 anim-item">${d.name}</h3>
            <p class="text-muted mb-3 anim-item">${d.desc}</p>
            <div class="d-flex flex-wrap gap-2 mb-4 anim-item">
              ${d.highlights.map(h => `<span class="drink-highlight-chip"><i class="bi bi-check-circle-fill text-success me-1"></i>${h}</span>`).join("")}
            </div>
            <div class="d-flex flex-wrap align-items-center gap-3 anim-item">
              <a href="products.html?cat=${encodeURIComponent(d.cat)}" class="btn btn-orange px-4">
                <i class="bi bi-cup-straw me-1"></i> Khám phá ${d.name}
              </a>
              <div class="drink-price-hint">
                <small class="text-muted d-block">Giá chỉ từ</small>
                <strong class="text-success fs-5">${d.priceFrom}</strong>
              </div>
            </div>
          </div>
        </div>
      </div>`).join("");

    el.innerHTML = `
      <div id="drinkCarousel" class="carousel slide carousel-fade drink-carousel"
          data-bs-ride="carousel" data-bs-interval="3000" data-bs-pause="false" data-bs-wrap="true">
        <div class="drink-deco-bubbles" aria-hidden="true">
          <span></span><span></span><span></span><span></span>
        </div>
        <div class="carousel-inner">${slides}</div>
        <div class="drink-carousel-footer">
          <div class="drink-tabs-wrap">${navTabs}</div>
          <div class="drink-progress-track"><div class="drink-progress-bar"></div></div>
        </div>
      </div>`;

    const carouselEl = document.getElementById("drinkCarousel");
    if (carouselEl) {
      if (typeof bootstrap !== "undefined" && bootstrap.Carousel) {
        const instance = bootstrap.Carousel.getOrCreateInstance(carouselEl, {
          interval: 3000,
          ride: "carousel",
          pause: false,
          wrap: true
        });
        instance.cycle();
      }
      carouselEl.addEventListener("slide.bs.carousel", e => {
        carouselEl.querySelectorAll(".drink-tab-btn").forEach((b, idx) => {
          b.classList.toggle("active", idx === e.to);
        });
        const bar = carouselEl.querySelector(".drink-progress-bar");
        if (bar) {
          bar.style.animation = "none";
          void bar.offsetWidth;
          bar.style.animation = "";
        }
      });
    }
  }

  /* ---------- Banner ưu đãi hôm nay ---------- */
  function renderTodayDeal() {
    const el = document.getElementById("today-deal-banner");
    if (!el) return;
    const deal = getTodayDeal();
    if (!deal) { el.innerHTML = ""; return; }
    el.innerHTML = `
      <div class="deal-banner p-3 d-flex flex-column flex-sm-row align-items-sm-center justify-content-between">
        <div><i class="bi bi-megaphone-fill me-2"></i><strong>Ưu đãi hôm nay:</strong> ${deal.label}</div>
        <div class="mt-2 mt-sm-0">
          Nhập mã <span class="deal-code">${deal.code}</span> để giảm ${deal.percent}%
        </div>
      </div>`;
  }

  /* ---------- Trang tuyển dụng (Khách + Trình sửa Admin) ---------- */
  const JOB_ICON_OPTIONS = [
    ["bi-cup-hot", "Ly cà phê"],
    ["bi-people", "Phục vụ"],
    ["bi-cash-stack", "Thu ngân"],
    ["bi-bicycle", "Giao hàng"],
    ["bi-clipboard-check", "Quản lý"],
    ["bi-megaphone", "Marketing"],
    ["bi-briefcase", "Khác"]
  ];

  let CURRENT_JOBS = [];

  function toJobBool(val, fallback = true) {
    if (val === undefined || val === null) return fallback;
    if (typeof val === "boolean") return val;
    if (typeof val === "number") return val !== 0;
    const s = String(val).trim().toLowerCase();
    if (s === "false" || s === "0" || s === "no" || s === "off" || s === "") return false;
    if (s === "true" || s === "1" || s === "yes" || s === "on") return true;
    return Boolean(val);
  }

  function normalizeJobItem(j, idx) {
    const rawActive = j.isActive !== undefined ? j.isActive : (j.active !== undefined ? j.active : j.is_active);
    return {
      id: Number(j.id) || (idx + 1),
      title: String(j.title || "").trim(),
      type: String(j.type || j.job_type || "").trim(),
      salary: String(j.salary || "").trim(),
      icon: String(j.icon || "bi-briefcase").trim() || "bi-briefcase",
      desc: String(j.desc ?? j.description ?? "").trim(),
      isActive: toJobBool(rawActive, true)
    };
  }

  function getCachedJobs() {
    try {
      const saved = JSON.parse(localStorage.getItem(JOBS_STORAGE_KEY) || "null");
      if (Array.isArray(saved) && saved.length) {
        return saved.map(normalizeJobItem);
      }
    } catch {
      // Bỏ qua nếu localStorage lỗi
    }
    return JOBS.map(normalizeJobItem);
  }

  function saveCachedJobs(list) {
    try {
      const normalized = (Array.isArray(list) ? list : []).map(normalizeJobItem);
      localStorage.setItem(JOBS_STORAGE_KEY, JSON.stringify(normalized));
    } catch {
      // Bỏ qua nếu localStorage lỗi
    }
  }

  function getLocalApplications() {
    try {
      const list = JSON.parse(localStorage.getItem(LOCAL_APPS_KEY) || "[]");
      return Array.isArray(list) ? list : [];
    } catch {
      return [];
    }
  }

  function saveLocalApplications(list) {
    try {
      localStorage.setItem(LOCAL_APPS_KEY, JSON.stringify(list));
    } catch {
      // Bỏ qua nếu localStorage lỗi
    }
  }

  function renderGuestJobsList(jobs) {
    const list = document.getElementById("job-list");
    const select = document.getElementById("job-position");
    const activeJobs = (Array.isArray(jobs) ? jobs : []).map(normalizeJobItem).filter(j => j.isActive === true);

    if (list) {
      if (!activeJobs.length) {
        list.innerHTML = `
          <div class="col-12">
            <div class="bg-white rounded-4 shadow-sm p-5 text-center text-muted">
              <i class="bi bi-briefcase display-5"></i>
              <p class="mt-2 mb-0">Hiện tại cửa hàng chưa mở đợt tuyển dụng mới. Vui lòng quay lại sau nhé!</p>
            </div>
          </div>`;
      } else {
        list.innerHTML = activeJobs.map(j => `
          <div class="col-md-6 col-lg-4 reveal">
            <div class="card job-card h-100 p-4">
              <div class="job-icon mb-3"><i class="bi ${escHtml(j.icon)}"></i></div>
              <h5 class="fw-bold">${escHtml(j.title)}</h5>
              <p class="text-muted small mb-2">${escHtml(j.desc)}</p>
              <ul class="list-unstyled small mb-3">
                <li><i class="bi bi-briefcase text-success me-1"></i> ${escHtml(j.type)}</li>
                <li><i class="bi bi-cash-coin text-success me-1"></i> ${escHtml(j.salary)}</li>
              </ul>
              <button class="btn btn-outline-green btn-sm mt-auto job-apply-btn" data-job="${escHtml(j.title)}">
                <i class="bi bi-pencil-square"></i> Ứng tuyển
              </button>
            </div>
          </div>`).join("");
        observeReveals();
      }
    }

    if (select) {
      const prev = select.value;
      select.innerHTML = '<option value="" selected disabled>-- Chọn vị trí --</option>';
      activeJobs.forEach(j => {
        const opt = document.createElement("option");
        opt.value = j.title;
        opt.textContent = j.title;
        select.appendChild(opt);
      });
      if (prev && activeJobs.some(j => j.title === prev)) {
        select.value = prev;
      }
    }
  }

  function renderAdminJobsEditor(jobs) {
    const box = document.getElementById("job-admin-list");
    if (!box) return;

    if (!jobs.length) {
      box.innerHTML = `
        <div class="col-12">
          <div class="bg-white rounded-4 shadow-sm p-4 text-center text-muted">
            Chưa có vị trí tuyển dụng nào. Hãy thêm vị trí mới ở biểu mẫu phía trên.
          </div>
        </div>`;
      return;
    }

    box.innerHTML = jobs.map(j => `
      <div class="col-md-6">
        <form class="card admin-card p-3 h-100 job-edit-form" data-id="${Number(j.id)}">
          <div class="d-flex justify-content-between align-items-center mb-2 pb-2 border-bottom">
            <span class="badge job-status-badge ${j.isActive === true ? "bg-success" : "bg-secondary"}">
              ${j.isActive === true ? "Đang tuyển" : "Tạm dừng tuyển"}
            </span>
            <div class="form-check form-switch mb-0">
              <input class="form-check-input job-edit-active" type="checkbox" id="job-act-${Number(j.id)}" ${j.isActive === true ? "checked" : ""}>
              <label class="form-check-label small fw-semibold" for="job-act-${Number(j.id)}">Bật tuyển</label>
            </div>
          </div>

          <div class="mb-2">
            <label class="form-label small fw-semibold mb-1">Tên vị trí</label>
            <input type="text" class="form-control form-control-sm job-edit-title" value="${escHtml(j.title)}" required>
          </div>

          <div class="row g-2 mb-2">
            <div class="col-sm-6">
              <label class="form-label small fw-semibold mb-1">Ca làm / Hình thức</label>
              <input type="text" class="form-control form-control-sm job-edit-type" value="${escHtml(j.type)}" required>
            </div>
            <div class="col-sm-6">
              <label class="form-label small fw-semibold mb-1">Mức lương</label>
              <input type="text" class="form-control form-control-sm job-edit-salary" value="${escHtml(j.salary)}" required>
            </div>
          </div>

          <div class="mb-2">
            <label class="form-label small fw-semibold mb-1">Biểu tượng</label>
            <select class="form-select form-select-sm job-edit-icon">
              ${JOB_ICON_OPTIONS.map(([val, label]) =>
                `<option value="${val}" ${j.icon === val ? "selected" : ""}>${label}</option>`
              ).join("")}
            </select>
          </div>

          <div class="mb-3">
            <label class="form-label small fw-semibold mb-1">Mô tả công việc</label>
            <textarea class="form-control form-control-sm job-edit-desc" rows="2">${escHtml(j.desc)}</textarea>
          </div>

          <div class="mt-auto d-flex justify-content-end gap-2">
            <button type="submit" class="btn btn-sm btn-green">
              <i class="bi bi-save me-1"></i> Lưu
            </button>
            <button type="button" class="btn btn-sm btn-outline-danger job-delete-btn" data-id="${Number(j.id)}">
              <i class="bi bi-trash"></i> Xóa
            </button>
          </div>
        </form>
      </div>`).join("");
  }

  async function loadJobPageApplications() {
    const listEl = document.getElementById("job-admin-apps-list");
    const countEl = document.getElementById("job-apps-count");
    if (!listEl) return;

    listEl.innerHTML = `<div class="text-muted small py-3"><i class="bi bi-hourglass-split me-1"></i> Đang tải hồ sơ ứng tuyển...</div>`;
    let apps = [];
    let fromApi = true;
    try {
      apps = await api("/applications");
    } catch (err) {
      if (err && (err.status === 401 || err.status === 403)) {
        listEl.innerHTML = `<div class="alert alert-warning mb-0">${escHtml(err.message)}</div>`;
        return;
      }
      fromApi = false;
      apps = getLocalApplications();
    }

    if (countEl) countEl.textContent = apps.length;
    if (!apps.length) {
      listEl.innerHTML = `
        <div class="text-center text-muted py-5">
          <i class="bi bi-file-person display-5"></i>
          <p class="mt-2 mb-0">Chưa có hồ sơ ứng tuyển nào.</p>
        </div>`;
      return;
    }

    listEl.innerHTML = apps.map(a => `
      <div class="border rounded-3 p-3 mb-2 bg-light-subtle">
        <div class="d-flex flex-wrap justify-content-between align-items-start gap-2">
          <div>
            <h6 class="fw-bold mb-1">
              <i class="bi bi-person-badge me-1"></i>${escHtml(a.name)}
              <span class="badge bg-info text-dark ms-1">${escHtml(a.position)}</span>
            </h6>
            <div class="small text-muted">
              <a href="tel:${escHtml(a.phone)}" class="text-success me-2"><i class="bi bi-telephone"></i> ${escHtml(a.phone)}</a>
              ${a.email ? `<span class="me-2"><i class="bi bi-envelope"></i> ${escHtml(a.email)}</span>` : ""}
              <span><i class="bi bi-clock"></i> ${a.time ? escHtml(fmtDateTime(a.time)) : ""}</span>
            </div>
          </div>
          <button type="button" class="btn btn-sm btn-outline-danger" onclick="jobPageDeleteApp('${escHtml(a.code)}', ${fromApi})">
            <i class="bi bi-trash"></i> Xóa
          </button>
        </div>
        <div class="small mt-2">
          <span class="me-3"><i class="bi bi-mortarboard"></i> Kinh nghiệm: ${escHtml(a.exp)}</span>
          <span><i class="bi bi-clock-history"></i> Ca: ${escHtml(a.shift)}</span>
          ${a.cv ? `<span class="ms-3"><i class="bi bi-paperclip"></i> CV: <strong>${escHtml(a.cv)}</strong></span>` : ""}
        </div>
        ${a.note ? `<div class="small text-dark mt-1"><i class="bi bi-chat-left-text"></i> ${escHtml(a.note)}</div>` : ""}
      </div>`).join("");
  }

  window.jobPageDeleteApp = async (code, fromApi) => {
    if (!confirm("Xóa hồ sơ ứng tuyển này?")) return;
    if (fromApi) {
      try {
        await api("/applications/" + encodeURIComponent(code), "DELETE");
      } catch (err) {
        alert("Không xóa được hồ sơ: " + err.message);
        return;
      }
    } else {
      saveLocalApplications(getLocalApplications().filter(a => a.code !== code));
    }
    showToast("Đã xóa hồ sơ ứng tuyển");
    loadJobPageApplications();
  };

  async function refreshJobsData(isAdmin) {
    let jobs = getCachedJobs();
    try {
      const path = isAdmin ? "/jobs?all=1" : "/jobs";
      const rows = await api(path);
      if (Array.isArray(rows)) {
        jobs = rows.map(normalizeJobItem);
        if (isAdmin) {
          saveCachedJobs(jobs);
        } else {
          // Đồng bộ danh sách đang bật từ API với cache (giữ các vị trí tạm dừng nếu có trong cache)
          const cached = getCachedJobs();
          const inactiveCached = cached.filter(c => !c.isActive && !jobs.some(j => j.id === c.id || j.title === c.title));
          saveCachedJobs([...jobs, ...inactiveCached]);
        }
      }
    } catch {
      // Nếu chưa bật backend API thì dùng dữ liệu localStorage
    }
    CURRENT_JOBS = jobs;
    renderGuestJobsList(jobs);
    if (isAdmin) {
      renderAdminJobsEditor(jobs);
    }
  }

  function syncJobPageMode(user) {
    const list = document.getElementById("job-list");
    const adminWrap = document.getElementById("job-admin-wrap");
    const adminBadge = document.getElementById("jobs-admin-badge");
    const titleEl = document.getElementById("jobs-section-title");
    const heroCta = document.getElementById("jobs-hero-cta");
    const guestApplyBox = document.getElementById("job-guest-apply-box");
    const adminAppsBox = document.getElementById("job-admin-apps-box");
    if (!list && !adminWrap) return;

    const isAdmin = Boolean(user && user.role === "admin");
    if (list) list.classList.toggle("d-none", isAdmin);
    if (adminWrap) adminWrap.classList.toggle("d-none", !isAdmin);
    if (adminBadge) adminBadge.classList.toggle("d-none", !isAdmin);
    if (guestApplyBox) guestApplyBox.classList.toggle("d-none", isAdmin);
    if (adminAppsBox) adminAppsBox.classList.toggle("d-none", !isAdmin);

    if (titleEl) titleEl.textContent = isAdmin ? "Quản lý vị trí tuyển dụng" : "Vị trí đang tuyển";
    if (heroCta) {
      heroCta.innerHTML = isAdmin
        ? 'Xem hồ sơ ứng tuyển <i class="bi bi-arrow-down"></i>'
        : 'Đăng ký ngay <i class="bi bi-arrow-down"></i>';
    }

    refreshJobsData(isAdmin);

   if (isAdmin) {
      loadJobPageApplications();
    }
  }

  function initJobPage() {
    const list = document.getElementById("job-list");
    const adminWrap = document.getElementById("job-admin-wrap");
    if (!list && !adminWrap) return;

    // Hiển thị nhanh từ cache trước khi fetch API
    CURRENT_JOBS = getCachedJobs();
    renderGuestJobsList(CURRENT_JOBS);

    // Bấm "Ứng tuyển" -> chọn sẵn vị trí và cuộn tới form
    if (list && !list.dataset.bound) {
      list.dataset.bound = "1";
      list.addEventListener("click", e => {
        const btn = e.target.closest(".job-apply-btn");
        if (!btn) return;
        const select = document.getElementById("job-position");
        if (select) select.value = btn.dataset.job;
        const target = document.getElementById("dang-ky");
        if (target) target.scrollIntoView({ behavior: "smooth" });
      });
    }

    // Gửi hồ sơ ứng tuyển (Khách)
    const form = document.getElementById("job-form");
    if (form && !form.dataset.bound) {
      form.dataset.bound = "1";
      form.addEventListener("submit", async e => {
        e.preventDefault();
        const cvInput = form.querySelector("[name='cv']");
        const cvName = cvInput && cvInput.files.length ? cvInput.files[0].name : "";
        const app = {
          name: form.querySelector("[name='name']").value.trim(),
          phone: form.querySelector("[name='phone']").value.trim(),
          email: form.querySelector("[name='email']").value.trim(),
          position: form.querySelector("[name='position']").value,
          exp: form.querySelector("[name='exp']").value,
          shift: form.querySelector("[name='shift']").value,
          note: form.querySelector("[name='note']").value.trim(),
          cv: cvName
        };
        try {
          app.code = (await api("/applications", "POST", app)).code;
        } catch (err) {
          if (err && err.status && err.status < 500 && err.status !== 404) {
            alert("Gửi hồ sơ thất bại: " + err.message);
            return;
          }
          app.code = genCode("CV");
          const localList = getLocalApplications();
          localList.unshift({ ...app, time: new Date().toISOString(), status: "Mới" });
          saveLocalApplications(localList);
        }

        const box = document.getElementById("job-success");
        if (box) {
          box.classList.remove("d-none");
          box.innerHTML = `<i class="bi bi-check-circle-fill me-1"></i>
            Cảm ơn <strong>${escHtml(app.name)}</strong>! Hồ sơ ứng tuyển vị trí <strong>${escHtml(app.position)}</strong>
            (mã <strong>${escHtml(app.code)}</strong>) đã được gửi. Bộ phận nhân sự sẽ liên hệ với bạn sớm.`;
          box.scrollIntoView({ behavior: "smooth", block: "center" });
        }
        form.reset();
      });
    }

    // Thêm vị trí mới (Admin)
    const addForm = document.getElementById("job-add-form");
    const adminAlert = document.getElementById("job-admin-alert");
    if (addForm && !addForm.dataset.bound) {
      addForm.dataset.bound = "1";
      addForm.addEventListener("submit", async e => {
        e.preventDefault();
        const btn = document.getElementById("new-job-submit");
        const payload = {
          title: document.getElementById("new-job-title").value.trim(),
          type: document.getElementById("new-job-type").value.trim(),
          salary: document.getElementById("new-job-salary").value.trim(),
          icon: document.getElementById("new-job-icon").value,
          desc: document.getElementById("new-job-desc").value.trim(),
          isActive: document.getElementById("new-job-active").checked
        };
        if (!payload.title || !payload.type || !payload.salary) {
          showFormAlert(adminAlert, "danger", "Vui lòng nhập đầy đủ tên vị trí, ca làm và mức lương.");
          return;
        }
        if (btn) btn.disabled = true;
        try {
          let created = null;
          let mode = "MySQL";
          try {
            created = normalizeJobItem(await api("/jobs", "POST", payload), CURRENT_JOBS.length);
          } catch (err) {
            if (err && (err.status === 400 || err.status === 401 || err.status === 403 || err.status === 409)) {
              throw err;
            }
            mode = "localStorage";
            const nextId = CURRENT_JOBS.reduce((m, x) => Math.max(m, Number(x.id) || 0), 0) + 1;
            created = normalizeJobItem({ ...payload, id: nextId }, CURRENT_JOBS.length);
          }
          CURRENT_JOBS = [...CURRENT_JOBS, created];
          saveCachedJobs(CURRENT_JOBS);
          renderGuestJobsList(CURRENT_JOBS);
          renderAdminJobsEditor(CURRENT_JOBS);
          addForm.reset();
          document.getElementById("new-job-active").checked = true;
          showFormAlert(adminAlert, "success", `<i class="bi bi-check-circle-fill me-1"></i>Đã thêm vị trí <strong>${escHtml(created.title)}</strong> (${mode}).`);
          showToast("Đã thêm vị trí tuyển dụng");
        } catch (err) {
          showFormAlert(adminAlert, "danger", escHtml(err.message));
        } finally {
          if (btn) btn.disabled = false;
        }
      });
    }

    // Lưu / Xóa vị trí (Admin)
    const adminList = document.getElementById("job-admin-list");
    if (adminList && !adminList.dataset.bound) {
      adminList.dataset.bound = "1";
      adminList.addEventListener("change", e => {
        const toggle = e.target.closest(".job-edit-active");
        if (!toggle) return;
        const formEl = toggle.closest(".job-edit-form");
        const badge = formEl && formEl.querySelector(".job-status-badge");
        if (badge) {
          const on = Boolean(toggle.checked);
          badge.className = `badge job-status-badge ${on ? "bg-success" : "bg-secondary"}`;
          badge.textContent = on ? "Đang tuyển" : "Tạm dừng tuyển";
        }
      });

      adminList.addEventListener("submit", async e => {
        const editForm = e.target.closest(".job-edit-form");
        if (!editForm) return;
        e.preventDefault();
        const id = Number(editForm.dataset.id);
        const isChecked = Boolean(editForm.querySelector(".job-edit-active").checked);
        const payload = {
          title: editForm.querySelector(".job-edit-title").value.trim(),
          type: editForm.querySelector(".job-edit-type").value.trim(),
          salary: editForm.querySelector(".job-edit-salary").value.trim(),
          icon: editForm.querySelector(".job-edit-icon").value,
          desc: editForm.querySelector(".job-edit-desc").value.trim(),
          isActive: isChecked
        };
        if (!payload.title || !payload.type || !payload.salary) {
          showFormAlert(adminAlert, "danger", "Tên vị trí, ca làm và mức lương không được để trống.");
          return;
        }
        try {
          let updated = null;
          let mode = "MySQL";
          try {
            updated = normalizeJobItem(await api("/jobs/" + encodeURIComponent(id), "PUT", payload), 0);
          } catch (err) {
            if (err && (err.status === 400 || err.status === 401 || err.status === 403 || err.status === 409)) {
              throw err;
            }
            mode = "localStorage";
            updated = normalizeJobItem({ ...payload, id, isActive: isChecked }, 0);
          }
          CURRENT_JOBS = CURRENT_JOBS.map(j => (Number(j.id) === id ? updated : j));
          saveCachedJobs(CURRENT_JOBS);
          renderGuestJobsList(CURRENT_JOBS);
          renderAdminJobsEditor(CURRENT_JOBS);
          showFormAlert(
            adminAlert,
            "success",
            `<i class="bi bi-check-circle-fill me-1"></i>Đã lưu thay đổi cho <strong>${escHtml(updated.title)}</strong> (${updated.isActive ? "Đang tuyển" : "Tạm dừng tuyển"} · ${mode}).`
          );
          showToast("Đã lưu vị trí tuyển dụng");
        } catch (err) {
          showFormAlert(adminAlert, "danger", escHtml(err.message));
        }
      });

      adminList.addEventListener("click", async e => {
        const delBtn = e.target.closest(".job-delete-btn");
        if (!delBtn) return;
        const id = Number(delBtn.dataset.id);
        if (!confirm("Xóa vị trí tuyển dụng này?")) return;
        try {
          let mode = "MySQL";
          try {
            await api("/jobs/" + encodeURIComponent(id), "DELETE");
          } catch (err) {
            if (err && (err.status === 400 || err.status === 401 || err.status === 403)) {
              throw err;
            }
            mode = "localStorage";
          }
          CURRENT_JOBS = CURRENT_JOBS.filter(j => Number(j.id) !== id);
          saveCachedJobs(CURRENT_JOBS);
          renderGuestJobsList(CURRENT_JOBS);
          renderAdminJobsEditor(CURRENT_JOBS);
          showFormAlert(adminAlert, "success", `<i class="bi bi-check-circle-fill me-1"></i>Đã xóa vị trí (${mode}).`);
          showToast("Đã xóa vị trí tuyển dụng");
        } catch (err) {
          showFormAlert(adminAlert, "danger", escHtml(err.message));
        }
      });
    }

    const appsRefreshBtn = document.getElementById("job-apps-refresh");
    if (appsRefreshBtn && !appsRefreshBtn.dataset.bound) {
      appsRefreshBtn.dataset.bound = "1";
      appsRefreshBtn.addEventListener("click", loadJobPageApplications);
    }
  }

  /* ---------- Hiệu ứng: gợn nước khi bấm + ripple cho nút ---------- */
  function initRippleEffects() {
    document.addEventListener("click", e => {
      // Ripple bên trong nút bấm (kiểu material)
      const btn = e.target.closest(".btn, button");
      if (btn && !btn.classList.contains("navbar-toggler")) {
        const rect = btn.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const circle = document.createElement("span");
        circle.className = "btn-ripple";
        circle.style.width = circle.style.height = size + "px";
        circle.style.left = (e.clientX - rect.left - size / 2) + "px";
        circle.style.top = (e.clientY - rect.top - size / 2) + "px";
        btn.appendChild(circle);
        setTimeout(() => circle.remove(), 650);
      }
      // Hiệu ứng đọng nước trên toàn màn hình
      createWaterRipple(e.clientX, e.clientY);
    });
  }

  function createWaterRipple(x, y) {
    for (let i = 0; i < 2; i++) {
      const r = document.createElement("div");
      r.className = "screen-ripple";
      r.style.left = x + "px";
      r.style.top = y + "px";
      r.style.animationDelay = (i * 0.14) + "s";
      document.body.appendChild(r);
      setTimeout(() => r.remove(), 1100 + i * 160);
    }
  }

  /* ---------- Hiệu ứng cuộn (scroll reveal) ---------- */
  let _revealObserver = null;
  function observeReveals() {
    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll(".reveal").forEach(el => el.classList.add("visible"));
      return;
    }
    if (!_revealObserver) {
      _revealObserver = new IntersectionObserver(entries => {
        entries.forEach(en => {
          if (en.isIntersecting) {
            en.target.classList.add("visible");
            _revealObserver.unobserve(en.target);
          }
        });
      }, { threshold: 0.12 });
    }
    document.querySelectorAll(".reveal:not(.reveal-bound)").forEach(el => {
      el.classList.add("reveal-bound");
      _revealObserver.observe(el);
    });
  }

  function applyReveals() {
    const selectors = [
      "#gioi-thieu .col-md-6",
      ".promo",
      ".section-title",
      "#counter-band",
      ".summary-box",
      "footer .col-md-4"
    ];
    document.querySelectorAll(selectors.join(",")).forEach(el => el.classList.add("reveal"));
    observeReveals();
  }

  /* ---------- Số liệu đếm tăng dần ---------- */
  function initCounters() {
    const nums = document.querySelectorAll(".counter-num");
    if (!nums.length || !("IntersectionObserver" in window)) {
      nums.forEach(runCount);
      return;
    }
    const obs = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) { runCount(en.target); obs.unobserve(en.target); }
      });
    }, { threshold: 0.4 });
    nums.forEach(n => obs.observe(n));
  }
  function runCount(el) {
    const target = Number(el.dataset.target) || 0;
    const suffix = el.dataset.suffix || "";
    const dur = 1600, start = performance.now();
    function tick(now) {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.floor(eased * target).toLocaleString("vi-VN") + (p === 1 ? suffix : "");
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* ---------- Navbar đổi trạng thái khi cuộn ---------- */
  function initNavbarScroll() {
    const nav = document.querySelector(".navbar");
    if (!nav) return;
    const onScroll = () => nav.classList.toggle("navbar-scrolled", window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- Nút lên đầu trang ---------- */
  function injectBackToTop() {
    if (document.getElementById("back-to-top")) return;
    const btn = document.createElement("button");
    btn.id = "back-to-top";
    btn.setAttribute("aria-label", "Lên đầu trang");
    btn.innerHTML = '<i class="bi bi-arrow-up"></i>';
    btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    document.body.appendChild(btn);
    const toggle = () => btn.classList.toggle("show", window.scrollY > 300);
    toggle();
    window.addEventListener("scroll", toggle, { passive: true });
  }

  /* ---------- Thanh tiện ích trên cùng (top bar) ---------- */
  function injectTopBar() {
    if (document.getElementById("top-bar")) return;
    const bar = document.createElement("div");
    bar.id = "top-bar";
    bar.innerHTML = `
      <div class="container d-flex justify-content-between align-items-center h-100">
        <span class="tb-item"><i class="bi bi-telephone-fill"></i> Hotline:
          <a href="tel:${CONTACT.phone}" id="topbar-phone-link">${escHtml(CURRENT_STORE_INFO.phone)}</a></span>
        <span class="tb-item tb-center d-none d-md-inline">
          <i class="bi bi-truck"></i> Miễn phí giao hàng cho đơn từ 100.000₫ quanh khu vực VKU</span>
        <span class="tb-item"><i class="bi bi-clock"></i> <span id="topbar-hours-text">Mở cửa ${escHtml(CURRENT_STORE_INFO.openHours)}</span>
          <a href="quan-ly.html" id="topbar-admin-link" class="ms-3 d-none"><i class="bi bi-clipboard-data"></i> Quản lý</a></span>
      </div>`;
    document.body.prepend(bar);
  }

  /* ---------- Danh mục nổi bật (tiles) ---------- */
  function renderPopularCategories() {
    const el = document.getElementById("popular-cats");
    if (!el) return;
    el.innerHTML = DRINK_TYPES.map(d => `
      <div class="col reveal">
        <a href="products.html?cat=${encodeURIComponent(d.name)}" class="cat-tile">
          <span class="cat-img" style="background-image:url('${d.img}')"></span>
          <span class="cat-name">${d.name}</span>
        </a>
      </div>`).join("");
    observeReveals();
  }

  /* ---------- Cảm nhận khách hàng ---------- */
  const REVIEWS = [
    { name: "Minh Anh", role: "Sinh viên VKU", rating: 5,
      avatar: "https://i.pravatar.cc/100?img=47",
      text: "Trà sữa ở đây béo vừa, trân châu dai ngon. Quán ngay cạnh trường nên tan học là ghé liền!" },
    { name: "Quốc Bảo", role: "Khách quen", rating: 5,
      avatar: "https://i.pravatar.cc/100?img=12",
      text: "Cà phê đậm đà, giao hàng nhanh, nhân viên thân thiện. Mình đặt gần như mỗi sáng." },
    { name: "Thu Hà", role: "Nhân viên văn phòng", rating: 4.5,
      avatar: "https://i.pravatar.cc/100?img=32",
      text: "Sinh tố và nước ép rất tươi, đúng vị tự nhiên. Mã giảm giá theo ngày cũng rất hời." }
  ];
  function renderReviews() {
    const el = document.getElementById("review-list");
    if (!el) return;
    el.innerHTML = REVIEWS.map(r => `
      <div class="col-md-4 reveal">
        <div class="review-card h-100">
          <div class="stars mb-2">${starsHTML(r.rating)}</div>
          <p class="review-text">“${r.text}”</p>
          <div class="d-flex align-items-center gap-2 mt-3">
            <img src="${r.avatar}" class="review-avatar" alt="${r.name}">
            <div>
              <div class="fw-bold">${r.name}</div>
              <small class="text-muted">${r.role}</small>
            </div>
          </div>
        </div>
      </div>`).join("");
    observeReveals();
  }

  /* ---------- Đăng ký nhận tin ---------- */
  function initNewsletter() {
    const form = document.getElementById("newsletter-form");
    if (!form) return;
    form.addEventListener("submit", e => {
      e.preventDefault();
      const msg = document.getElementById("newsletter-msg");
      msg.className = "small text-white mt-2";
      msg.innerHTML = '<i class="bi bi-check-circle-fill"></i> Cảm ơn bạn đã đăng ký nhận ưu đãi!';
      form.reset();
    });
  }

  /* ---------- Trang quản lý: đơn hàng & hồ sơ ứng tuyển ---------- */
  function fmtDateTime(iso) {
    const d = new Date(iso);
    return d.toLocaleString("vi-VN", { hour: "2-digit", minute: "2-digit", day: "2-digit", month: "2-digit", year: "numeric" });
  }
  function statusClass(s) {
    return { "Mới": "bg-primary", "Đang giao": "bg-warning text-dark", "Hoàn tất": "bg-success", "Đã hủy": "bg-secondary" }[s] || "bg-primary";
  }
function syncCustomProductsToMenu() {
  try {
    const customList = JSON.parse(localStorage.getItem("freshdrink_custom_products") || "[]");
    const overrides = JSON.parse(localStorage.getItem("freshdrink_product_overrides") || "{}");
    const deletedIds = new Set(
      (JSON.parse(localStorage.getItem("freshdrink_deleted_product_ids") || "[]") || []).map(Number)
    );

    const rebuilt = [];
    const seenIds = new Set();

    if (Array.isArray(customList)) {
      for (const item of customList) {
        if (!item) continue;
        const id = Number(item.id);
        if (!id || deletedIds.has(id) || seenIds.has(id)) continue;
        const ov = overrides && typeof overrides === "object" ? overrides[id] : null;
        rebuilt.push(ov ? { ...item, ...ov, id } : { ...item, id });
        seenIds.add(id);
      }
    }

    for (const base of BASE_PRODUCTS) {
      const id = Number(base.id);
      if (deletedIds.has(id) || seenIds.has(id)) continue;
      const ov = overrides && typeof overrides === "object" ? overrides[id] : null;
      rebuilt.push(ov ? { ...base, ...ov, id } : { ...base });
      seenIds.add(id);
    }

    PRODUCTS.splice(0, PRODUCTS.length, ...rebuilt);
  } catch {
    // Bỏ qua nếu localStorage lỗi
  }
}

async function syncProductsFromApi() {
  try {
    const rows = await api("/products");
    if (!Array.isArray(rows) || !rows.length) return;
    const activeById = new Map(rows.map(r => [Number(r.id), r]));
    let overrides = {};
    try {
      overrides = JSON.parse(localStorage.getItem("freshdrink_product_overrides") || "{}") || {};
    } catch { overrides = {}; }
    let deletedIds = [];
    try {
      deletedIds = JSON.parse(localStorage.getItem("freshdrink_deleted_product_ids") || "[]") || [];
    } catch { deletedIds = []; }
    const deletedSet = new Set(deletedIds.map(Number));

    for (const base of BASE_PRODUCTS) {
      const id = Number(base.id);
      const dbRow = activeById.get(id);
      if (!dbRow) {
        deletedSet.add(id);
      } else {
        deletedSet.delete(id);
        const diff = {};
        if (Number(dbRow.price) !== Number(base.price)) diff.price = Number(dbRow.price);
        if (dbRow.img && dbRow.img !== base.img) diff.img = dbRow.img;
        if (dbRow.name && dbRow.name !== base.name) diff.name = dbRow.name;
        if (Object.keys(diff).length) {
          overrides[id] = { ...(overrides[id] || {}), ...diff };
        }
      }
    }

    localStorage.setItem("freshdrink_product_overrides", JSON.stringify(overrides));
    localStorage.setItem("freshdrink_deleted_product_ids", JSON.stringify(Array.from(deletedSet)));
    syncCustomProductsToMenu();

    if (document.getElementById("featured-list")) renderProducts(PRODUCTS.slice(0, 4), "featured-list");
    if (document.getElementById("product-list")) initProductsPage();
    if (document.getElementById("detail-wrap")) initDetailPage();
    if (typeof window.refreshCartView === "function") window.refreshCartView();
    if (typeof window.renderAdminProducts === "function") window.renderAdminProducts();
  } catch {
    // Giữ dữ liệu localStorage nếu chưa kết nối API
  }
}
  function initAdminPage(user) {
    const adminPage = document.getElementById("admin-page");
    const ordersBox = document.getElementById("admin-orders");
    const appsBox = document.getElementById("admin-apps");
    if (!adminPage && !ordersBox && !appsBox) return;

    const guard = document.getElementById("admin-guard");
    const content = document.getElementById("admin-content");
    const guardTitle = document.getElementById("admin-guard-title");
    const guardDesc = document.getElementById("admin-guard-desc");
    const guardActions = document.getElementById("admin-guard-actions");

    const isAdmin = Boolean(user && user.role === "admin");
    if (!isAdmin) {
      if (content) content.classList.add("d-none");
      if (guard) guard.classList.remove("d-none");
      if (!user) {
        if (guardTitle) guardTitle.textContent = "Bạn chưa đăng nhập";
        if (guardDesc) guardDesc.textContent = "Trang quản lý chỉ dành cho Quản trị viên (Admin). Vui lòng đăng nhập để tiếp tục.";
        if (guardActions) {
          guardActions.innerHTML = `
            <a href="dang-nhap.html?next=quan-ly.html" class="btn btn-green me-2"><i class="bi bi-box-arrow-in-right"></i> Đăng nhập Admin</a>
            <a href="index.html" class="btn btn-outline-green">Về trang chủ</a>`;
        }
      } else {
        if (guardTitle) guardTitle.textContent = "Không có quyền truy cập";
        if (guardDesc) guardDesc.textContent = "Tài khoản khách hàng không có chức năng quản lý cửa hàng.";
        if (guardActions) {
          guardActions.innerHTML = `
            <a href="tai-khoan.html" class="btn btn-green me-2"><i class="bi bi-bag-check"></i> Xem đơn hàng của tôi</a>
            <a href="index.html" class="btn btn-outline-green">Về trang chủ</a>`;
        }
      }
      return;
    }

    if (guard) guard.classList.add("d-none");
    if (content) content.classList.remove("d-none");

    const ORDER_STATUSES = ["Mới", "Đang giao", "Hoàn tất", "Đã hủy"];
    let adminOrdersCache = [];
    let filteredOrdersCache = [];

    api("/store-info")
      .then(fresh => {
        if (fresh && typeof fresh === "object") {
          const merged = { ...DEFAULT_STORE_INFO, ...fresh };
          saveCachedStoreInfo(merged);
          applyStoreInfo(merged);
        }
      })
      .catch(() => {});

    function formatInvoiceStatus(status) {
      const s = String(status || "").trim();
      if (s === "Mới") return "Chờ xác nhận";
      if (s === "Đang giao") return "Đang pha chế / giao";
      return s || "Chờ xác nhận";
    }

    function buildInvoiceContentHTML(o) {
      const store = CURRENT_STORE_INFO || DEFAULT_STORE_INFO;
      const subtotal = Number(o.subtotal || o.total || 0);
      const discount = Number(o.discount || 0);
      const total = Number(o.total || 0);
      const shippingFee = Math.max(0, total - Math.max(0, subtotal - discount));
      const totalQty = (o.items || []).reduce((s, it) => s + Number(it.qty || 0), 0);
      const staffName = CURRENT_USER ? CURRENT_USER.fullName : "Quản trị viên";
      const printedAt = fmtDateTime(new Date().toISOString());

      return `
        <div class="inv-header">
          <div class="inv-brand">${escHtml(String(store.storeName || "FreshDrink Store").toUpperCase())}</div>
          <div class="inv-sub">${escHtml(store.address || DEFAULT_STORE_INFO.address)}</div>
          <div class="inv-sub">Hotline: ${escHtml(store.phone || DEFAULT_STORE_INFO.phone)} · Mở cửa: ${escHtml(store.openHours || DEFAULT_STORE_INFO.openHours)}</div>
        </div>
        <div class="inv-divider"></div>
        <div class="inv-title">HÓA ĐƠN BÁN HÀNG</div>
        <div class="inv-meta">
          <div><span>Mã đơn:</span><strong>${escHtml(o.code)}</strong></div>
          <div><span>Ngày đặt:</span><span>${escHtml(fmtDateTime(o.time))}</span></div>
          <div><span>Thu ngân:</span><span>${escHtml(staffName)}</span></div>
          <div><span>Trạng thái:</span><strong>${escHtml(formatInvoiceStatus(o.status))}</strong></div>
        </div>
        <div class="inv-divider"></div>
        <div class="inv-meta">
          <div><span>Khách hàng:</span><strong>${escHtml(o.name)}</strong></div>
          <div><span>Điện thoại:</span><span>${escHtml(o.phone)}</span></div>
          <div><span>Địa chỉ:</span><span>${escHtml(o.address)}</span></div>
          <div><span>Ghi chú đá:</span><span>${escHtml(o.ice || "Đá chung")}</span></div>
          <div><span>Thanh toán:</span><span>${escHtml(o.payment || "Tiền mặt")}</span></div>
        </div>
        <div class="inv-divider"></div>
        <table class="inv-table">
          <thead>
            <tr>
              <th>Món</th>
              <th class="num">SL</th>
              <th class="num">Đ.Giá</th>
              <th class="num">T.Tiền</th>
            </tr>
          </thead>
          <tbody>
            ${(o.items || []).map(it => `
              <tr>
                <td>${escHtml(it.name)}</td>
                <td class="num">${Number(it.qty)}</td>
                <td class="num">${Number(it.price).toLocaleString("vi-VN")}₫</td>
                <td class="num">${(Number(it.price) * Number(it.qty)).toLocaleString("vi-VN")}₫</td>
              </tr>`).join("")}
          </tbody>
        </table>
        <div class="inv-divider"></div>
        <div class="inv-totals">
          <div><span>Tổng số lượng:</span><span>${totalQty} ly/món</span></div>
          <div><span>Tạm tính:</span><span>${formatVND(subtotal)}</span></div>
          ${(discount > 0 || o.coupon) ? `<div><span>Mã giảm giá (${escHtml(o.coupon || "KM")}):</span><span>-${formatVND(discount)}</span></div>` : ""}
          <div><span>Phí giao hàng:</span><span>${shippingFee > 0 ? formatVND(shippingFee) : "Miễn phí"}</span></div>
          <div class="inv-grand"><span>TỔNG THANH TOÁN:</span><span>${formatVND(total)}</span></div>
        </div>
        <div class="inv-divider"></div>
        <div class="inv-footer">
          <div><strong>Cảm ơn quý khách đã ủng hộ ${escHtml(store.storeName || "FreshDrink Store")}!</strong></div>
          <div>Hẹn gặp lại quý khách lần sau.</div>
          <div class="inv-printed">In lúc: ${escHtml(printedAt)}</div>
        </div>`;
    }

    function buildStandaloneInvoiceDocument(o, paperSize = "k80") {
      const isA5 = paperSize === "a5";
      const pageRule = isA5 ? "size: A5 portrait; margin: 10mm;" : "size: 80mm auto; margin: 4mm;";
      const bodyWidth = isA5 ? "128mm" : "76mm";
      const fontSize = isA5 ? "13px" : "12px";

      return `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <title>Hóa đơn ${escHtml(o.code)} - ${escHtml(CURRENT_STORE_INFO.storeName || "FreshDrink Store")}</title>
  <style>
    @page { ${pageRule} }
    * { box-sizing: border-box; }
    body {
      font-family: "Segoe UI", Arial, sans-serif;
      color: #111;
      margin: 0;
      padding: ${isA5 ? "14px" : "8px"};
      font-size: ${fontSize};
      line-height: 1.45;
      width: 100%;
      max-width: ${bodyWidth};
      margin-inline: auto;
    }
    .inv-header { text-align: center; }
    .inv-brand { font-size: ${isA5 ? "18px" : "16px"}; font-weight: 800; letter-spacing: .5px; color: #1f5c3a; }
    .inv-sub { font-size: 11px; color: #444; }
    .inv-title { text-align: center; font-size: ${isA5 ? "16px" : "14px"}; font-weight: 800; margin: 8px 0; letter-spacing: .5px; }
    .inv-divider { border-top: 1px dashed #666; margin: 8px 0; }
    .inv-meta > div, .inv-totals > div { display: flex; justify-content: space-between; gap: 8px; margin: 2px 0; }
    .inv-meta span:last-child, .inv-meta strong:last-child { text-align: right; }
    .inv-table { width: 100%; border-collapse: collapse; margin: 4px 0; }
    .inv-table th, .inv-table td { padding: 4px 2px; vertical-align: top; }
    .inv-table th { border-bottom: 1px solid #333; font-size: 11px; text-align: left; }
    .inv-table .num { text-align: right; white-space: nowrap; }
    .inv-grand { font-size: ${isA5 ? "15px" : "14px"}; font-weight: 800; margin-top: 6px !important; padding-top: 4px; border-top: 1px solid #222; color: #c62828; }
    .inv-footer { text-align: center; font-size: 11px; margin-top: 8px; }
    .inv-printed { color: #666; font-size: 10px; margin-top: 4px; }
  </style>
</head>
<body>${buildInvoiceContentHTML(o)}</body>
</html>`;
    }

    function printOrderReceipt(o, paperSize = "k80") {
      const oldFrame = document.getElementById("fds-print-frame");
      if (oldFrame) oldFrame.remove();

      const iframe = document.createElement("iframe");
      iframe.id = "fds-print-frame";
      iframe.style.position = "fixed";
      iframe.style.width = "0";
      iframe.style.height = "0";
      iframe.style.border = "0";
      iframe.style.visibility = "hidden";
      document.body.appendChild(iframe);

      const doc = iframe.contentWindow.document;
      doc.open();
      doc.write(buildStandaloneInvoiceDocument(o, paperSize));
      doc.close();

      setTimeout(() => {
        iframe.contentWindow.focus();
        iframe.contentWindow.print();
      }, 150);
    }

    function downloadInvoiceHTML(o, paperSize = "k80") {
      if (!CURRENT_USER || CURRENT_USER.role !== "admin") return;
      const html = buildStandaloneInvoiceDocument(o, paperSize);
      const blob = new Blob([html], { type: "text/html;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `hoa-don-${o.code || "don-hang"}.html`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }

    function exportFilteredOrdersCSV() {
      if (!CURRENT_USER || CURRENT_USER.role !== "admin") return;
      if (!filteredOrdersCache.length) {
        alert("Không có đơn hàng nào để xuất CSV.");
        return;
      }
      const csvEscape = (val) => `"${String(val ?? "").replace(/"/g, '""')}"`;
      const header = [
        "Mã đơn", "Ngày giờ đặt", "Trạng thái", "Khách hàng", "Số điện thoại",
        "Địa chỉ", "Loại đá", "Thanh toán", "Chi tiết món",
        "Tạm tính", "Mã giảm giá", "Số tiền giảm", "Tổng cộng"
      ];
      const rows = filteredOrdersCache.map(o => {
        const itemsText = (o.items || [])
          .map(it => `${it.name} x${Number(it.qty)} (${Number(it.price).toLocaleString("vi-VN")}d)`)
          .join("; ");
        return [
          o.code,
          fmtDateTime(o.time),
          formatInvoiceStatus(o.status),
          o.name,
          o.phone,
          o.address,
          o.ice || "Đá chung",
          o.payment || "Tiền mặt",
          itemsText,
          Number(o.subtotal || o.total || 0),
          o.coupon || "",
          Number(o.discount || 0),
          Number(o.total || 0)
        ].map(csvEscape).join(",");
      });
      const csvContent = "\uFEFF" + [header.map(csvEscape).join(","), ...rows].join("\r\n");
      const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `don-hang-${toLocalDateKey(new Date())}.csv`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }

    function toLocalDateKey(iso) {
      const d = new Date(iso);
      if (Number.isNaN(d.getTime())) return "unknown";
      const y = d.getFullYear();
      const m = String(d.getMonth() + 1).padStart(2, "0");
      const day = String(d.getDate()).padStart(2, "0");
      return `${y}-${m}-${day}`;
    }

    function fmtTimeOnly(iso) {
      const d = new Date(iso);
      if (Number.isNaN(d.getTime())) return "";
      return d.toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" });
    }

    function formatDayHeading(dateKey) {
      if (!dateKey || dateKey === "unknown") return "Không rõ ngày";
      const parts = dateKey.split("-").map(Number);
      const d = new Date(parts[0], parts[1] - 1, parts[2]);
      const todayKey = toLocalDateKey(new Date());
      const yesterdayDate = new Date();
      yesterdayDate.setDate(yesterdayDate.getDate() - 1);
      const yesterdayKey = toLocalDateKey(yesterdayDate);
      const weekdays = ["Chủ Nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"];
      const dateStr = `${String(parts[2]).padStart(2, "0")}/${String(parts[1]).padStart(2, "0")}/${parts[0]}`;
      const base = `${weekdays[d.getDay()]}, ${dateStr}`;
      if (dateKey === todayKey) return `Hôm nay · ${base}`;
      if (dateKey === yesterdayKey) return `Hôm qua · ${base}`;
      return base;
    }

    function renderFilteredOrders() {
      const dateInput = document.getElementById("order-date-filter");
      const statusInput = document.getElementById("order-status-filter");
      const searchInput = document.getElementById("order-search-filter");
      const summaryEl = document.getElementById("order-day-summary");

      const dateVal = dateInput ? dateInput.value.trim() : "";
      const statusVal = statusInput ? statusInput.value : "";
      const kw = searchInput ? searchInput.value.trim().toLowerCase() : "";

      const filtered = adminOrdersCache.filter(o => {
        if (dateVal && toLocalDateKey(o.time) !== dateVal) return false;
        if (statusVal && o.status !== statusVal) return false;
        if (kw) {
          const haystack = `${o.code || ""} ${o.name || ""} ${o.phone || ""}`.toLowerCase();
          if (!haystack.includes(kw)) return false;
        }
        return true;
      });
      filteredOrdersCache = filtered;

      if (summaryEl) {
        if (!adminOrdersCache.length) {
          summaryEl.classList.add("d-none");
        } else {
          const valid = filtered.filter(o => o.status !== "Đã hủy");
          const rev = valid.reduce((s, o) => s + Number(o.total || 0), 0);
          const itemCount = valid.reduce((s, o) =>
            s + (o.items || []).reduce((k, it) => k + Number(it.qty || 0), 0), 0);
          const scopeLabel = dateVal
            ? `Ngày ${formatDayHeading(dateVal)}`
            : "Tất cả ngày";
          summaryEl.classList.remove("d-none");
          summaryEl.innerHTML = `
            <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 small">
              <span class="fw-semibold text-success">
                <i class="bi bi-calendar2-week me-1"></i>${escHtml(scopeLabel)}
              </span>
              <div class="d-flex flex-wrap gap-2">
                <span class="badge bg-light text-dark border">Số đơn: <strong>${filtered.length}</strong></span>
                <span class="badge bg-light text-dark border">Số món bán: <strong>${itemCount}</strong></span>
                <span class="badge bg-success-subtle text-success border border-success-subtle">Doanh thu: <strong>${formatVND(rev)}</strong></span>
              </div>
            </div>`;
        }
      }

      if (!adminOrdersCache.length) {
        ordersBox.innerHTML = `<div class="text-center text-muted py-5">
          <i class="bi bi-inbox display-4"></i><p class="mt-2">Chưa có đơn hàng nào.</p></div>`;
        return;
      }

      if (!filtered.length) {
        ordersBox.innerHTML = `
          <div class="bg-white rounded-4 shadow-sm text-center text-muted py-5 px-3">
            <i class="bi bi-calendar-x display-5 text-secondary"></i>
            <p class="mt-2 mb-3">Không có đơn hàng nào${dateVal ? ` trong ngày <strong>${escHtml(dateVal.split("-").reverse().join("/"))}</strong>` : " khớp bộ lọc"}.</p>
            <button type="button" class="btn btn-sm btn-outline-green" id="btn-empty-reset-orders">
              <i class="bi bi-arrow-counterclockwise"></i> Xem tất cả đơn hàng
            </button>
          </div>`;
        const resetBtn = document.getElementById("btn-empty-reset-orders");
        if (resetBtn) {
          resetBtn.onclick = () => {
            if (dateInput) dateInput.value = "";
            if (statusInput) statusInput.value = "";
            if (searchInput) searchInput.value = "";
            renderFilteredOrders();
          };
        }
        return;
      }

      const groupsMap = new Map();
      for (const o of filtered) {
        const key = toLocalDateKey(o.time);
        if (!groupsMap.has(key)) groupsMap.set(key, []);
        groupsMap.get(key).push(o);
      }

      const dayKeys = Array.from(groupsMap.keys()).sort((a, b) => b.localeCompare(a));

      ordersBox.innerHTML = dayKeys.map(dayKey => {
        const dayOrders = groupsMap.get(dayKey);
        const dayValid = dayOrders.filter(o => o.status !== "Đã hủy");
        const dayRev = dayValid.reduce((s, o) => s + Number(o.total || 0), 0);
        const dayQty = dayValid.reduce((s, o) =>
          s + (o.items || []).reduce((k, it) => k + Number(it.qty || 0), 0), 0);

        const rowsHTML = dayOrders.map(o => `
          <tr>
            <td class="text-nowrap">
              <div class="fw-bold">${escHtml(o.code)}</div>
              <div class="small text-muted">
                <i class="bi bi-clock"></i> ${escHtml(fmtTimeOnly(o.time))}
                <span class="badge ${statusClass(o.status)} ms-1">${escHtml(o.status)}</span>
              </div>
            </td>
            <td>
              <div class="fw-semibold">${escHtml(o.name)}
                <a href="tel:${escHtml(o.phone)}" class="small text-success ms-1">${escHtml(o.phone)}</a>
              </div>
              <div class="small text-muted text-truncate" style="max-width:230px;" title="${escHtml(o.address)}">
                <i class="bi bi-geo-alt"></i> ${escHtml(o.address)}
              </div>
            </td>
            <td>
              <ul class="list-unstyled mb-0 small">
                ${(o.items || []).map(it => `<li>${escHtml(it.name)} <span class="text-muted">×${Number(it.qty)}</span></li>`).join("")}
              </ul>
              <div class="small text-muted mt-1">
                ${escHtml(o.payment)}${o.ice ? ` · ${escHtml(o.ice)}` : ""}
              </div>
              ${o.discount > 0 || o.coupon ? `
                <div class="small text-success fw-semibold mt-1">
                  <i class="bi bi-ticket-perforated"></i> Mã: <strong>${escHtml(o.coupon || "KM")}</strong> · Giảm -${formatVND(o.discount || 0)}
                </div>` : ""}
            </td>
            <td class="text-end text-nowrap">
              <div class="fw-bold text-danger">${formatVND(o.total)}</div>
            </td>
            <td class="text-end text-nowrap">
              <div class="d-inline-flex align-items-center gap-1">
                <select class="form-select form-select-sm" style="width:auto" aria-label="Trạng thái đơn ${escHtml(o.code)}"
                  onchange="adminSetOrderStatus('${escHtml(o.code)}', this.value)">
                  ${ORDER_STATUSES.map(s => `<option ${s === o.status ? "selected" : ""}>${s}</option>`).join("")}
                </select>
                <button class="btn btn-sm btn-outline-success" type="button" title="Xem / In / Xuất hóa đơn" onclick="adminPrintInvoice('${escHtml(o.code)}')">
                  <i class="bi bi-receipt-cutoff"></i> Xuất hóa đơn
                </button>
                <button class="btn btn-sm btn-outline-danger" type="button" title="Xóa đơn" onclick="adminDeleteOrder('${escHtml(o.code)}')">
                  <i class="bi bi-trash"></i>
                </button>
              </div>
            </td>
          </tr>`).join("");

        return `
          <div class="order-day-group mb-3">
            <div class="order-day-header d-flex flex-wrap justify-content-between align-items-center gap-2">
              <div class="fw-bold">
                <i class="bi bi-calendar3 me-1"></i> ${escHtml(formatDayHeading(dayKey))}
              </div>
              <div class="d-flex flex-wrap align-items-center gap-2 small">
                <span class="badge bg-white text-dark">${dayOrders.length} đơn</span>
                <span class="badge bg-white text-dark">${dayQty} món</span>
                <span class="badge bg-warning text-dark">Doanh thu: ${formatVND(dayRev)}</span>
              </div>
            </div>
            <div class="table-responsive bg-white">
              <table class="table table-hover align-middle mb-0 admin-order-table">
                <thead>
                  <tr>
                    <th>Mã đơn</th>
                    <th>Khách hàng</th>
                    <th>Chi tiết món</th>
                    <th class="text-end">Tổng tiền</th>
                    <th class="text-end">Xử lý</th>
                  </tr>
                </thead>
                <tbody>${rowsHTML}</tbody>
              </table>
            </div>
          </div>`;
      }).join("");
    }

    const orderDateInput = document.getElementById("order-date-filter");
    const orderStatusInput = document.getElementById("order-status-filter");
    const orderSearchInput = document.getElementById("order-search-filter");
    const btnOrdersToday = document.getElementById("btn-orders-today");
    const btnOrdersAll = document.getElementById("btn-orders-all");

    if (orderDateInput) orderDateInput.addEventListener("change", renderFilteredOrders);
    if (orderStatusInput) orderStatusInput.addEventListener("change", renderFilteredOrders);
    if (orderSearchInput) orderSearchInput.addEventListener("input", renderFilteredOrders);
    if (btnOrdersToday && orderDateInput) {
      btnOrdersToday.addEventListener("click", () => {
        orderDateInput.value = toLocalDateKey(new Date());
        renderFilteredOrders();
      });
    }
    if (btnOrdersAll) {
      btnOrdersAll.addEventListener("click", () => {
        if (orderDateInput) orderDateInput.value = "";
        renderFilteredOrders();
      });
    }
    const btnExportCsv = document.getElementById("btn-export-orders-csv");
    if (btnExportCsv) {
      btnExportCsv.addEventListener("click", exportFilteredOrdersCSV);
    }

    async function renderOrders() {
      let orders = [];
      try { orders = await api("/orders"); }
      catch (err) {
        ordersBox.innerHTML = `<div class="alert alert-danger">Không tải được đơn hàng: ${err.message}.<br>Hãy chạy <code>npm start</code> và mở trang qua địa chỉ server (VD: <code>http://&lt;IP-máy-chủ&gt;:3000</code> hoặc <code>http://localhost:3000</code>).</div>`;
        return;
      }
      adminOrdersCache = orders;
      const statOrders = document.getElementById("stat-orders");
      const statRevenue = document.getElementById("stat-revenue");
      if (statOrders) statOrders.textContent = orders.length;
      if (statRevenue) {
        const rev = orders.filter(o => o.status !== "Đã hủy").reduce((s, o) => s + o.total, 0);
        statRevenue.textContent = formatVND(rev);
      }
      document.getElementById("badge-orders").textContent = orders.length;
      if (typeof window.renderRevenueCharts === "function") {
        window.renderRevenueCharts(orders);
      }

      renderFilteredOrders();
    }

    async function renderApps() {
      let apps = [];
      try { apps = await api("/applications"); }
      catch (err) {
        appsBox.innerHTML = `<div class="alert alert-danger">Không tải được hồ sơ: ${err.message}</div>`;
        return;
      }
      const statApps = document.getElementById("stat-apps");
      if (statApps) statApps.textContent = apps.length;
      document.getElementById("badge-apps").textContent = apps.length;

      if (!apps.length) {
        appsBox.innerHTML = `<div class="text-center text-muted py-5">
          <i class="bi bi-file-person display-4"></i><p class="mt-2">Chưa có hồ sơ ứng tuyển nào.</p></div>`;
        return;
      }
      appsBox.innerHTML = apps.map(a => `
        <div class="card admin-card mb-3">
          <div class="card-body">
            <div class="d-flex flex-wrap justify-content-between align-items-start gap-2">
              <h6 class="fw-bold mb-1"><i class="bi bi-person-badge"></i> ${a.name}
                <span class="badge bg-info text-dark ms-1">${a.position}</span></h6>
              <small class="text-muted"><i class="bi bi-clock"></i> ${fmtDateTime(a.time)}</small>
            </div>
            <div class="row g-2 small mt-1">
              <div class="col-md-6">
                <div><i class="bi bi-telephone"></i> <a href="tel:${a.phone}">${a.phone}</a></div>
                <div><i class="bi bi-envelope"></i> ${a.email || "—"}</div>
                <div><i class="bi bi-mortarboard"></i> Kinh nghiệm: ${a.exp}</div>
                <div><i class="bi bi-clock-history"></i> Thời gian làm: ${a.shift}</div>
              </div>
              <div class="col-md-6">
                <div><i class="bi bi-paperclip"></i> CV: ${a.cv ? `<strong>${a.cv}</strong>` : "<span class='text-muted'>không đính kèm</span>"}</div>
                ${a.note ? `<div class="mt-1"><i class="bi bi-chat-left-text"></i> ${a.note}</div>` : ""}
              </div>
            </div>
            <div class="text-end mt-2">
              <a href="tel:${a.phone}" class="btn btn-sm btn-green"><i class="bi bi-telephone"></i> Gọi ứng viên</a>
              <button class="btn btn-sm btn-outline-danger" onclick="adminDeleteApp('${a.code}')">
                <i class="bi bi-trash"></i> Xóa
              </button>
            </div>
          </div>
        </div>`).join("");
    }

    const run = async (fn, after) => {
      try { await fn(); await after(); }
      catch (err) { alert("Lỗi: " + err.message); }
    };
    window.adminPrintInvoice = (code) => {
      if (!CURRENT_USER || CURRENT_USER.role !== "admin") {
        alert("Chỉ Quản trị viên (Admin) mới có quyền xem và xuất hóa đơn.");
        return;
      }
      const order = adminOrdersCache.find(o => o.code === code);
      if (!order) {
        alert("Không tìm thấy thông tin đơn hàng để in.");
        return;
      }
      const previewEl = document.getElementById("invoice-preview-body");
      const modalEl = document.getElementById("invoice-modal");
      const printBtn = document.getElementById("btn-print-invoice-now");
      const downloadBtn = document.getElementById("btn-download-invoice-html");
      const paperSelect = document.getElementById("invoice-paper-size");
      const getPaperSize = () => (paperSelect ? paperSelect.value : "k80");

      if (previewEl && modalEl && typeof bootstrap !== "undefined" && bootstrap.Modal) {
        previewEl.innerHTML = buildInvoiceContentHTML(order);
        previewEl.classList.toggle("paper-a5", getPaperSize() === "a5");
        if (paperSelect) {
          paperSelect.onchange = () => {
            previewEl.classList.toggle("paper-a5", getPaperSize() === "a5");
          };
        }
        if (printBtn) {
          printBtn.onclick = () => printOrderReceipt(order, getPaperSize());
        }
        if (downloadBtn) {
          downloadBtn.onclick = () => downloadInvoiceHTML(order, getPaperSize());
        }
        bootstrap.Modal.getOrCreateInstance(modalEl).show();
      } else {
        printOrderReceipt(order, getPaperSize());
      }
    };
    window.adminSetOrderStatus = (code, status) =>
      run(() => api("/orders/" + encodeURIComponent(code) + "/status", "PATCH", { status }), renderOrders);
    window.adminDeleteOrder = (code) => {
      if (!confirm("Xóa đơn hàng này?")) return;
      run(() => api("/orders/" + encodeURIComponent(code), "DELETE"), renderOrders);
    };
    window.adminDeleteApp = (code) => {
      if (!confirm("Xóa hồ sơ này?")) return;
      run(() => api("/applications/" + encodeURIComponent(code), "DELETE"), renderApps);
    };
    window.adminClearOrders = () => {
      if (!confirm("Xóa TẤT CẢ đơn hàng?")) return;
      run(() => api("/orders", "DELETE"), renderOrders);
    };
    window.adminClearApps = () => {
      if (!confirm("Xóa TẤT CẢ hồ sơ ứng tuyển?")) return;
      run(() => api("/applications", "DELETE"), renderApps);
    };

    renderOrders();
    renderApps();

    const targetTab = new URLSearchParams(location.search).get("tab");
    if (targetTab === "apps" && typeof bootstrap !== "undefined" && bootstrap.Tab) {
      const appsTabBtn = document.querySelector('[data-bs-target="#tab-apps"]');
      if (appsTabBtn) bootstrap.Tab.getOrCreateInstance(appsTabBtn).show();
    }
  }

  /* ---------- Xác thực: Đăng nhập / Đăng ký / Tài khoản ---------- */
  let CURRENT_USER = null;
  let CURRENT_MEMBERSHIP = null;

  function computeTierFromSpent(spent) {
    const val = Math.max(0, Number(spent) || 0);
    if (val >= 500000) {
      return { tier: "gold", label: "Vàng", spent: val, nextLabel: null, nextThreshold: 500000, remaining: 0 };
    }
    if (val >= 200000) {
      return { tier: "silver", label: "Bạc", spent: val, nextLabel: "Vàng", nextThreshold: 500000, remaining: 500000 - val };
    }
    return { tier: "bronze", label: "Đồng", spent: val, nextLabel: "Bạc", nextThreshold: 200000, remaining: 200000 - val };
  }

  function getCouponScopeLabel(scope) {
    return {
      all: "Mọi khách hàng",
      member_only: "Thành viên (Đồng+)",
      member_silver: "Thành viên Bạc+",
      member_gold: "Độc quyền Vàng"
    }[scope] || "Mọi khách hàng";
  }

  function checkMemberCouponError(coupon, user, membership) {
    const scope = coupon && coupon.scope ? coupon.scope : "all";
    if (scope === "all") return "";
    if (!user) return "Mã khuyến mãi này chỉ dành cho thành viên. Vui lòng đăng nhập để sử dụng.";
    const tier = membership ? membership.tier : "bronze";
    const label = membership ? membership.label : "Đồng";
    if (scope === "member_silver" && tier === "bronze") {
      return `Mã ${coupon.code} chỉ dành cho thành viên hạng Bạc trở lên (hiện tại: ${label}).`;
    }
    if (scope === "member_gold" && tier !== "gold") {
      return `Mã ${coupon.code} độc quyền cho thành viên hạng Vàng (hiện tại: ${label}).`;
    }
    return "";
  }

  async function fetchCurrentUser() {
    try {
      const data = await api("/auth/me");
      CURRENT_USER = data.user || null;
      CURRENT_MEMBERSHIP = data.membership || null;
    } catch {
      CURRENT_USER = null;
      CURRENT_MEMBERSHIP = null;
    }
    return CURRENT_USER;
  }

  function getUserInitial(name) {
    const cleaned = String(name || "U").trim();
    return cleaned ? cleaned.charAt(0).toUpperCase() : "U";
  }

  function showFormAlert(el, type, message) {
    if (!el) return;
    el.className = `alert alert-${type}`;
    el.innerHTML = message;
  }

  function initPasswordToggles() {
    document.querySelectorAll(".toggle-pass").forEach(btn => {
      if (btn.dataset.bound) return;
      btn.dataset.bound = "1";
      btn.addEventListener("click", () => {
        const input = document.getElementById(btn.dataset.target);
        if (!input) return;
        const isPass = input.type === "password";
        input.type = isPass ? "text" : "password";
        const icon = btn.querySelector("i");
        if (icon) {
          icon.classList.toggle("bi-eye", !isPass);
          icon.classList.toggle("bi-eye-slash", isPass);
        }
      });
    });
  }

  function renderAuthNavbar(user) {
    const isAdminUser = Boolean(user && user.role === "admin");
    const topbarAdmin = document.getElementById("topbar-admin-link");
    if (topbarAdmin) topbarAdmin.classList.toggle("d-none", !isAdminUser);
    document.querySelectorAll(".admin-only-nav").forEach(el => {
      el.classList.toggle("d-none", !isAdminUser);
    });

    // Ẩn mục Giỏ hàng và badge trên menu khi tài khoản là Quản trị viên (Admin)
    document.querySelectorAll('.navbar a[href="cart.html"]').forEach(link => {
      const navItem = link.closest(".nav-item");
      if (navItem) navItem.classList.toggle("d-none", isAdminUser);
    });
    updateCartBadge();

    const navList = document.querySelector(".navbar .navbar-nav");
    if (!navList) return;
    navList.querySelectorAll(".nav-auth-item").forEach(el => el.remove());

    const page = (location.pathname.split("/").pop() || "index.html").toLowerCase();

    if (!user) {
      const loginLi = document.createElement("li");
      loginLi.className = "nav-item nav-auth-item ms-lg-2";
      loginLi.innerHTML = `
        <a class="nav-link ${page === "dang-nhap.html" ? "active" : ""}" href="dang-nhap.html">
          <i class="bi bi-box-arrow-in-right"></i> Đăng nhập
        </a>`;

      const regLi = document.createElement("li");
      regLi.className = "nav-item nav-auth-item ms-lg-1";
      regLi.innerHTML = `
        <a class="btn btn-orange btn-sm rounded-pill px-3 my-1 my-lg-0 nav-register-btn" href="dang-ky.html">
          <i class="bi bi-person-plus"></i> Đăng ký
        </a>`;

      navList.appendChild(loginLi);
      navList.appendChild(regLi);
      return;
    }

    const li = document.createElement("li");
    li.className = "nav-item dropdown nav-auth-item ms-lg-2";
    const isAdmin = user.role === "admin";
    li.innerHTML = `
      <a class="nav-link dropdown-toggle d-inline-flex align-items-center gap-2 ${page === "tai-khoan.html" ? "active" : ""}"
         href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
        <span class="nav-user-avatar">${escHtml(getUserInitial(user.fullName))}</span>
        <span class="nav-user-name">${escHtml(user.fullName)}</span>
        ${isAdmin ? '<span class="badge bg-warning text-dark">Admin</span>' : ""}
      </a>
      <ul class="dropdown-menu dropdown-menu-end shadow border-0">
        <li class="px-3 py-2 small border-bottom">
          <div class="fw-bold text-dark">${escHtml(user.fullName)}</div>
          <div class="text-muted">${escHtml(user.email)}</div>
        </li>
        <li>
          <a class="dropdown-item" href="tai-khoan.html">
            <i class="bi bi-person-circle me-2 text-success"></i>Tài khoản của tôi
          </a>
        </li>
        ${isAdmin ? `
        <li>
          <a class="dropdown-item" href="quan-ly.html">
            <i class="bi bi-speedometer2 me-2 text-warning"></i>Trang quản lý (Admin)
          </a>
        </li>` : ""}
        <li><hr class="dropdown-divider"></li>
        <li>
          <button type="button" class="dropdown-item text-danger" id="nav-logout-btn">
            <i class="bi bi-box-arrow-right me-2"></i>Đăng xuất
          </button>
        </li>
      </ul>`;
    navList.appendChild(li);

    const logoutBtn = li.querySelector("#nav-logout-btn");
    if (logoutBtn) {
      logoutBtn.addEventListener("click", logoutUser);
    }
  }

  function clearCartAndCoupon() {
    try {
      localStorage.removeItem(CART_KEY);
      localStorage.removeItem(COUPON_KEY);
      sessionStorage.removeItem(CART_KEY);
      sessionStorage.removeItem(COUPON_KEY);
    } catch {
      // Bỏ qua nếu storage lỗi
    }
    updateCartBadge();
    if (typeof window.resetCartCouponState === "function") {
      window.resetCartCouponState();
    }
    const checkoutForm = document.getElementById("checkout-form");
    if (checkoutForm) checkoutForm.reset();
    if (typeof window.refreshCartView === "function") {
      window.refreshCartView();
    }
  }

  async function logoutUser() {
    try {
      await api("/auth/logout", "POST");
    } catch {
      // Bỏ qua lỗi mạng khi đăng xuất
    }
    CURRENT_USER = null;
    clearCartAndCoupon();
    renderAuthNavbar(null);
    showToast("Đã đăng xuất tài khoản");
    if (document.getElementById("account-page")) {
      initAccountPage(null);
    }
    if (document.getElementById("admin-page")) {
      initAdminPage(null);
    }
    syncContactPageMode(null);
    syncJobPageMode(null);
  }

  function getSafeNextUrl(fallback) {
    const raw = new URLSearchParams(location.search).get("next") || "";
    if (!raw || /^(https?:)?\/\//i.test(raw) || raw.includes("..")) return fallback;
    return raw;
  }

  function initLoginPage(user) {
    const form = document.getElementById("login-form");
    if (!form) return;

    const alertBox = document.getElementById("login-alert");
    const emailInput = document.getElementById("login-email");
    const passInput = document.getElementById("login-password");
    const rememberInput = document.getElementById("login-remember");
    const submitBtn = document.getElementById("login-submit");

    if (user && alertBox) {
      const target = user.role === "admin" ? "quan-ly.html" : "tai-khoan.html";
      const label = user.role === "admin" ? "Trang quản lý" : "Tài khoản của tôi";
      showFormAlert(
        alertBox,
        "info",
        `Bạn đang đăng nhập với tài khoản <strong>${escHtml(user.fullName)}</strong> (${escHtml(user.email)}).
         <a href="${target}" class="alert-link ms-1">Đi tới ${label} →</a>`
      );
    }

    document.querySelectorAll(".demo-fill-btn").forEach(btn => {
      if (btn.dataset.bound) return;
      btn.dataset.bound = "1";
      btn.addEventListener("click", () => {
        if (emailInput) emailInput.value = btn.dataset.email || "";
        if (passInput) passInput.value = btn.dataset.pass || "";
        if (alertBox) alertBox.className = "alert d-none";
      });
    });

    if (form.dataset.bound) return;
    form.dataset.bound = "1";
    form.addEventListener("submit", async e => {
      e.preventDefault();
      const email = emailInput.value.trim();
      const password = passInput.value;
      const remember = Boolean(rememberInput && rememberInput.checked);

      if (!email || !password) {
        showFormAlert(alertBox, "danger", "Vui lòng nhập đầy đủ email và mật khẩu.");
        return;
      }

      submitBtn.disabled = true;
      try {
        const res = await api("/auth/login", "POST", { email, password, remember });
        CURRENT_USER = res.user;
        renderAuthNavbar(CURRENT_USER);
        showFormAlert(
          alertBox,
          "success",
          `<i class="bi bi-check-circle-fill me-1"></i>Đăng nhập thành công! Đang chuyển trang...`
        );
        const fallback = res.user && res.user.role === "admin" ? "quan-ly.html" : "tai-khoan.html";
        setTimeout(() => {
          location.href = getSafeNextUrl(fallback);
        }, 450);
      } catch (err) {
        showFormAlert(alertBox, "danger", escHtml(err.message));
        submitBtn.disabled = false;
      }
    });
  }

  function initRegisterPage() {
    const form = document.getElementById("register-form");
    if (!form || form.dataset.bound) return;
    form.dataset.bound = "1";

    const alertBox = document.getElementById("register-alert");
    const submitBtn = document.getElementById("register-submit");

    form.addEventListener("submit", async e => {
      e.preventDefault();
      const fullName = document.getElementById("reg-name").value.trim();
      const email = document.getElementById("reg-email").value.trim();
      const phone = document.getElementById("reg-phone").value.trim();
      const address = document.getElementById("reg-address").value.trim();
      const password = document.getElementById("reg-password").value;
      const confirmPassword = document.getElementById("reg-confirm").value;

      if (!fullName || !email || !password) {
        showFormAlert(alertBox, "danger", "Vui lòng điền đầy đủ các trường bắt buộc (*).");
        return;
      }
      if (password.length < 6) {
        showFormAlert(alertBox, "danger", "Mật khẩu phải có ít nhất 6 ký tự.");
        return;
      }
      if (password !== confirmPassword) {
        showFormAlert(alertBox, "danger", "Mật khẩu nhập lại không khớp.");
        return;
      }

      submitBtn.disabled = true;
      try {
        const res = await api("/auth/register", "POST", {
          fullName, email, phone, address, password
        });
        CURRENT_USER = res.user;
        renderAuthNavbar(CURRENT_USER);
        showFormAlert(
          alertBox,
          "success",
          `<i class="bi bi-check-circle-fill me-1"></i>Đăng ký tài khoản thành công! Đang chuyển tới trang tài khoản...`
        );
        setTimeout(() => {
          location.href = "tai-khoan.html";
        }, 500);
      } catch (err) {
        showFormAlert(alertBox, "danger", escHtml(err.message));
        submitBtn.disabled = false;
      }
    });
  }

  async function initAccountPage(user) {
    const page = document.getElementById("account-page");
    if (!page) return;

    const guard = document.getElementById("account-guard");
    const content = document.getElementById("account-content");

    if (!user) {
      if (guard) guard.classList.remove("d-none");
      if (content) content.classList.add("d-none");
      return;
    }

    if (guard) guard.classList.add("d-none");
    if (content) content.classList.remove("d-none");

    const avatarEl = document.getElementById("acc-avatar");
    const nameEl = document.getElementById("acc-name");
    const emailEl = document.getElementById("acc-email");
    const roleBadge = document.getElementById("acc-role-badge");
    const adminBtn = document.getElementById("acc-admin-btn");
    const logoutBtn = document.getElementById("acc-logout-btn");

    if (avatarEl) avatarEl.textContent = getUserInitial(user.fullName);
    if (nameEl) nameEl.textContent = user.fullName;
    if (emailEl) emailEl.textContent = user.email;
    if (roleBadge) {
      const isAdmin = user.role === "admin";
      roleBadge.textContent = isAdmin ? "Quản trị viên" : "Khách hàng";
      roleBadge.className = "badge " + (isAdmin ? "bg-danger" : "bg-success");
    }
    if (adminBtn) adminBtn.classList.toggle("d-none", user.role !== "admin");
    if (logoutBtn && !logoutBtn.dataset.bound) {
      logoutBtn.dataset.bound = "1";
      logoutBtn.addEventListener("click", logoutUser);
    }

    const profEmail = document.getElementById("prof-email");
    const profName = document.getElementById("prof-name");
    const profPhone = document.getElementById("prof-phone");
    const profAddr = document.getElementById("prof-address");
    if (profEmail) profEmail.value = user.email || "";
    if (profName) profName.value = user.fullName || "";
    if (profPhone) profPhone.value = user.phone || "";
    if (profAddr) profAddr.value = user.address || "";

    const profileForm = document.getElementById("profile-form");
    const profileAlert = document.getElementById("profile-alert");
    if (profileForm && !profileForm.dataset.bound) {
      profileForm.dataset.bound = "1";
      profileForm.addEventListener("submit", async e => {
        e.preventDefault();
        const curPassEl = document.getElementById("prof-cur-pass");
        const newPassEl = document.getElementById("prof-new-pass");
        try {
          const res = await api("/auth/profile", "PUT", {
            fullName: profName.value.trim(),
            phone: profPhone.value.trim(),
            address: profAddr.value.trim(),
            currentPassword: curPassEl ? curPassEl.value : "",
            newPassword: newPassEl ? newPassEl.value : ""
          });
          CURRENT_USER = res.user;
          renderAuthNavbar(CURRENT_USER);
          if (avatarEl) avatarEl.textContent = getUserInitial(CURRENT_USER.fullName);
          if (nameEl) nameEl.textContent = CURRENT_USER.fullName;
          if (curPassEl) curPassEl.value = "";
          if (newPassEl) newPassEl.value = "";
          showFormAlert(profileAlert, "success", '<i class="bi bi-check-circle-fill me-1"></i>Đã cập nhật thông tin tài khoản!');
        } catch (err) {
          showFormAlert(profileAlert, "danger", escHtml(err.message));
        }
      });
    }

    const ordersList = document.getElementById("my-orders-list");
    const badgeOrders = document.getElementById("badge-my-orders");
    let loadedOrders = [];
    if (ordersList) {
      try {
        loadedOrders = await api("/my-orders");
        if (badgeOrders) badgeOrders.textContent = loadedOrders.length;
        if (!loadedOrders.length) {
          ordersList.innerHTML = `
            <div class="card admin-card p-5 text-center text-muted">
              <i class="bi bi-bag-x display-4"></i>
              <p class="mt-2 mb-3">Bạn chưa có đơn hàng nào.</p>
              <div><a href="products.html" class="btn btn-green btn-sm">Đặt món ngay</a></div>
            </div>`;
        } else {
          ordersList.innerHTML = loadedOrders.map(o => `
            <div class="card admin-card mb-3">
              <div class="card-body">
                <div class="d-flex flex-wrap justify-content-between align-items-start gap-2">
                  <div>
                    <h6 class="fw-bold mb-1">Đơn ${escHtml(o.code)}
                      <span class="badge ${statusClass(o.status)} ms-1">${escHtml(o.status)}</span>
                    </h6>
                    <small class="text-muted"><i class="bi bi-clock"></i> ${fmtDateTime(o.time)}</small>
                  </div>
                  <div class="text-end">
                    <div class="fw-bold text-danger fs-5">${formatVND(o.total)}</div>
                    <small class="text-muted">${escHtml(o.payment)}</small>
                  </div>
                </div>
                <hr class="my-2">
                <div class="row g-2 small">
                  <div class="col-md-5">
                    <div><i class="bi bi-person"></i> <strong>${escHtml(o.name)}</strong></div>
                    <div><i class="bi bi-telephone"></i> ${escHtml(o.phone)}</div>
                    <div><i class="bi bi-geo-alt"></i> ${escHtml(o.address)}</div>
                  </div>
                  <div class="col-md-7">
                    <ul class="mb-1 ps-3">
                      ${(o.items || []).map(it => `<li>${escHtml(it.name)} × ${it.qty} — ${formatVND(it.price * it.qty)}</li>`).join("")}
                    </ul>
                    ${o.discount > 0 ? `<div class="text-success">Giảm giá (${escHtml(o.coupon)}): -${formatVND(o.discount)}</div>` : ""}
                  </div>
                </div>
              </div>
            </div>`).join("");
        }
      } catch (err) {
        ordersList.innerHTML = `<div class="alert alert-danger">Không tải được đơn hàng: ${escHtml(err.message)}</div>`;
      }
    }

    // Khối Thành viên nhận thêm khuyến mãi
    const tierBadgeEl = document.getElementById("member-tier-badge");
    const tierSummaryEl = document.getElementById("member-tier-summary");
    const tierProgressEl = document.getElementById("member-tier-progress");
    const tierNextEl = document.getElementById("member-tier-next");
    const memberCouponsEl = document.getElementById("member-coupons-list");
    if (memberCouponsEl) {
      const completedSpent = loadedOrders
        .filter(o => o.status === "Hoàn tất")
        .reduce((s, o) => s + (Number(o.total) || 0), 0);
      const membership = CURRENT_MEMBERSHIP || computeTierFromSpent(completedSpent);
      CURRENT_MEMBERSHIP = membership;

      if (tierBadgeEl) {
        const badgeCls = {
          bronze: "bg-secondary",
          silver: "bg-info text-dark",
          gold: "bg-warning text-dark"
        }[membership.tier] || "bg-secondary";
        tierBadgeEl.className = `badge fs-6 ${badgeCls}`;
        tierBadgeEl.textContent = `Hạng ${membership.label}`;
      }
      if (tierSummaryEl) {
        tierSummaryEl.innerHTML = `Tổng chi tiêu đã hoàn tất: <strong>${formatVND(membership.spent)}</strong>`;
      }
      if (tierProgressEl) {
        const pct = membership.tier === "gold"
          ? 100
          : Math.min(100, Math.round((membership.spent / membership.nextThreshold) * 100));
        tierProgressEl.style.width = `${pct}%`;
      }
      if (tierNextEl) {
        tierNextEl.innerHTML = membership.nextLabel
          ? `Mua thêm <strong>${formatVND(membership.remaining)}</strong> (đơn hoàn tất) để lên <strong>Hạng ${escHtml(membership.nextLabel)}</strong>.`
          : '<i class="bi bi-stars text-warning me-1"></i>Bạn đã đạt hạng cao nhất và mở khóa toàn bộ mã độc quyền!';
      }

      let coupons = [];
      try {
        const rows = await api("/coupons");
        if (Array.isArray(rows)) {
          coupons = rows;
          localStorage.setItem("freshdrink_coupons", JSON.stringify(rows));
        }
      } catch {
        try {
          coupons = JSON.parse(localStorage.getItem("freshdrink_coupons") || "[]");
          if (!Array.isArray(coupons)) coupons = [];
        } catch { coupons = []; }
      }

      const activeList = coupons.filter(c => c && c.active !== false);
      if (!activeList.length) {
        memberCouponsEl.innerHTML = '<div class="col-12 small text-muted">Hiện chưa có mã khuyến mãi thành viên nào.</div>';
      } else {
        memberCouponsEl.innerHTML = activeList.map(c => {
          const maxUses = Number(c.maxUses ?? c.quantity);
          const usedCount = Math.max(0, Number(c.usedCount) || 0);
          const remainingText = Number.isFinite(maxUses) && maxUses > 0
            ? `Còn ${Math.max(0, maxUses - usedCount)}/${maxUses} lượt`
            : "Không giới hạn lượt";
          const exhausted = Number.isFinite(maxUses) && maxUses > 0 && usedCount >= maxUses;
          const lockReason = checkMemberCouponError(c, user, membership);
          const discText = c.type === "percent" ? `Giảm ${c.value}%` : `Giảm ${formatVND(Number(c.value) || 0)}`;
          const canUse = !exhausted && !lockReason;

          return `
            <div class="col-md-6 col-lg-4">
              <div class="border rounded-4 p-3 h-100 d-flex flex-column ${canUse ? "bg-light-subtle" : "bg-light opacity-75"}">
                <div class="d-flex justify-content-between align-items-center mb-2">
                  <span class="badge bg-success-subtle text-success fs-6">${escHtml(c.code)}</span>
                  <span class="badge bg-light text-dark border">${escHtml(getCouponScopeLabel(c.scope || "all"))}</span>
                </div>
                <div class="fw-bold text-danger mb-1">${escHtml(discText)}</div>
                <div class="small text-muted mb-2">${escHtml(remainingText)}</div>
                ${lockReason ? `<div class="small text-warning-emphasis mb-2"><i class="bi bi-lock me-1"></i>${escHtml(lockReason)}</div>` : ""}
                ${exhausted ? '<div class="small text-danger mb-2">Đã hết lượt sử dụng</div>' : ""}
                <div class="mt-auto d-flex gap-2">
                  <button type="button" class="btn btn-sm ${canUse ? "btn-outline-green" : "btn-outline-secondary"} flex-grow-1"
                    ${canUse ? "" : "disabled"} onclick="copyText('${escHtml(c.code)}')">
                    <i class="bi bi-clipboard"></i> Sao chép
                  </button>
                  ${canUse ? '<a href="cart.html" class="btn btn-sm btn-green">Dùng ngay</a>' : ""}
                </div>
              </div>
            </div>`;
        }).join("");
      }
    }
  }

  /* ---------- Hiệu ứng 3D tương tác (nghiêng theo chuột, parallax hero, bong bóng 3D) ---------- */
  function init3DEffects() {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // 1. Bong bóng 3D bay lơ lửng ở nền (hợp tông Xanh Matcha & Cam Mật Ong)
    if (!document.getElementById("bg-3d-scene")) {
      const scene = document.createElement("div");
      scene.id = "bg-3d-scene";
      const colors = [
        "radial-gradient(circle at 30% 30%, #ffffff, #a5d6a7)",
        "radial-gradient(circle at 30% 30%, #ffffff, #ffcc80)",
        "radial-gradient(circle at 30% 30%, #ffffff, #81c784)",
        "radial-gradient(circle at 30% 30%, #ffffff, #ffe0b2)",
        "radial-gradient(circle at 30% 30%, #ffffff, #b2dfdb)"
      ];
      for (let i = 0; i < 10; i++) {
        const orb = document.createElement("span");
        orb.className = "bg-orb-3d";
        const size = 28 + (i * 19) % 62;
        orb.style.width = size + "px";
        orb.style.height = size + "px";
        orb.style.left = ((i * 11 + 4) % 92) + "%";
        orb.style.top = ((i * 17 + 8) % 88) + "%";
        orb.style.background = colors[i % colors.length];
        orb.style.setProperty("--dur", (9 + (i % 5) * 2.5) + "s");
        orb.style.setProperty("--delay", (-i * 1.4) + "s");
        scene.appendChild(orb);
      }
      document.body.prepend(scene);
    }

    // 2. Nghiêng 3D + ánh sáng phản chiếu theo chuột cho tất cả thẻ (kể cả thẻ render động)
    const TILT_SEL = ".product-card, .cat-tile, .review-card, .job-card, .admin-stat, .trust-item, .summary-box";
    let activeCard = null;

    document.addEventListener("mousemove", (e) => {
      const card = e.target.closest(TILT_SEL);
      if (activeCard && activeCard !== card) {
        activeCard.classList.remove("is-tilting");
        activeCard.style.transform = "";
        activeCard = null;
      }
      if (!card) return;

      activeCard = card;
      card.classList.add("tilt-3d", "is-tilting");
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      const rx = (0.5 - py) * 14;
      const ry = (px - 0.5) * 16;

      card.style.setProperty("--mx", (px * 100).toFixed(1) + "%");
      card.style.setProperty("--my", (py * 100).toFixed(1) + "%");
      card.style.transform =
        `perspective(950px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translate3d(0, -6px, 14px) scale3d(1.02, 1.02, 1.02)`;
    }, { passive: true });

    document.addEventListener("mouseleave", () => {
      if (activeCard) {
        activeCard.classList.remove("is-tilting");
        activeCard.style.transform = "";
        activeCard = null;
      }
    });

    // 3. Parallax 3D nhẹ cho Hero khi di chuột
    document.querySelectorAll(".hero, .jobs-hero").forEach(hero => {
      const inner = hero.querySelector(".container");
      if (!inner) return;
      hero.addEventListener("mousemove", (e) => {
        const r = hero.getBoundingClientRect();
        const dx = (e.clientX - r.left) / r.width - 0.5;
        const dy = (e.clientY - r.top) / r.height - 0.5;
        inner.style.transform =
          `perspective(1100px) rotateX(${(-dy * 6).toFixed(2)}deg) rotateY(${(dx * 8).toFixed(2)}deg) translateZ(16px)`;
      }, { passive: true });
      hero.addEventListener("mouseleave", () => {
        inner.style.transform = "";
      });
    });
  }

  /* ---------- Khởi tạo ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    syncCustomProductsToMenu();
    updateCartBadge();
    injectTopBar();
    injectFloatingContact();
    renderAuthNavbar(null);
    initPasswordToggles();
    renderTodayDeal();
    renderDrinkIntro();
    renderPopularCategories();
    renderReviews();
    initNewsletter();
    initRippleEffects();
    init3DEffects();
    // Trang chủ: sản phẩm nổi bật
    renderProducts(PRODUCTS.slice(0, 4), "featured-list");
    initProductsPage();
    initDetailPage();
    initCartPage();
    initContactPage();
    loadLatestStoreInfo();
    syncProductsFromApi();
    initJobPage();
    initRegisterPage();
    applyReveals();
    initCounters();
    initNavbarScroll();
    injectBackToTop();

    fetchCurrentUser().then(user => {
      if (!user) {
        clearCartAndCoupon();
      } else if (typeof window.refreshCartView === "function") {
        window.refreshCartView();
      }
      renderAuthNavbar(user);
      initLoginPage(user);
      initAccountPage(user);
      initAdminPage(user);
      syncContactPageMode(user);
      syncJobPageMode(user);
      if (typeof window.renderMemberCouponHints === "function") window.renderMemberCouponHints();
      if (typeof window.syncReviewAuthorField === "function") window.syncReviewAuthorField();
      if (typeof window.reloadProductReviews === "function") window.reloadProductReviews();
    });
  });
