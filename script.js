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
    el.src = FALLBACK_IMG[category] || FALLBACK_IMG["Cà phê"];
  }

  /* ---------- Thông tin liên hệ (Facebook / Zalo) ---------- */
  const CONTACT = {
    facebook: "https://www.facebook.com/huutai.nguyen.56808995?locale=vi_VN",
    zalo: "https://zalo.me/0896421115",
    phone: "0896421115"
  };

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
  const JOBS = [
    { title: "Nhân viên pha chế (Barista)", type: "Toàn thời gian / Bán thời gian", salary: "18.000 - 25.000đ/giờ", icon: "bi-cup-hot",
      desc: "Pha chế trà sữa, cà phê, sinh tố theo công thức của quán. Được đào tạo bài bản." },
    { title: "Nhân viên phục vụ", type: "Bán thời gian", salary: "20.000 - 22.000đ/giờ", icon: "bi-people",
      desc: "Đón tiếp, phục vụ và chăm sóc khách hàng tại quán. Ưu tiên bạn nhanh nhẹn, vui vẻ." },
    { title: "Thu ngân", type: "Toàn thời gian", salary: "6 - 8 triệu/tháng", icon: "bi-cash-stack",
      desc: "Thực hiện thanh toán, quản lý hóa đơn và tiền mặt. Cẩn thận, trung thực." },
    { title: "Nhân viên giao hàng", type: "Linh hoạt theo ca", salary: "Lương cứng + phụ cấp xăng", icon: "bi-bicycle",
      desc: "Giao đồ uống cho khách trong khu vực quanh trường. Có xe máy, biết đường." },
    { title: "Quản lý ca", type: "Toàn thời gian", salary: "8 - 12 triệu/tháng", icon: "bi-clipboard-check",
      desc: "Điều phối nhân sự, quản lý ca làm việc và chất lượng dịch vụ. Có kinh nghiệm quản lý." },
    { title: "Cộng tác viên Marketing", type: "Part-time / Remote", salary: "Theo dự án", icon: "bi-megaphone",
      desc: "Sáng tạo nội dung, chụp ảnh và quản lý fanpage. Phù hợp với sinh viên năng động." }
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
  async function api(path, method = "GET", body) {
    const res = await fetch("/api" + path, {
      method,
      headers: body ? { "Content-Type": "application/json" } : undefined,
      body: body ? JSON.stringify(body) : undefined
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || "Lỗi máy chủ");
    return data;
  }

  function genCode(prefix) {
    return prefix + "-" + Date.now().toString(36).toUpperCase().slice(-6);
  }

  function formatVND(n) {
    return n.toLocaleString("vi-VN") + "₫";
  }

  function getCart() {
    try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; }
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
    const count = cartCount();
    document.querySelectorAll(".cart-badge").forEach(el => {
      el.textContent = count;
      el.style.display = count > 0 ? "inline-block" : "none";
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
  }

  /* ---------- Trang giỏ hàng ---------- */
  function initCartPage() {
    const tbody = document.getElementById("cart-body");
    if (!tbody) return;
    renderCart();

    function renderCart() {
      const cart = getCart();
      const emptyBox = document.getElementById("cart-empty");
      const cartContent = document.getElementById("cart-content");

      if (cart.length === 0) {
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

      // ----- Tính giảm giá từ mã đã áp dụng -----
      const deal = getTodayDeal();
      const code = getCoupon();
      let discount = 0;
      const couponMsg = document.getElementById("coupon-msg");
      const discountRow = document.getElementById("discount-row");

      if (code && deal && code.toUpperCase() === deal.code) {
        discount = cart.reduce((sum, item) => {
          const p = findProduct(item.id);
          if (dealAppliesTo(deal, item.id)) {
            return sum + Math.round(p.price * item.qty * deal.percent / 100);
          }
          return sum;
        }, 0);
      }

      const grandTotal = total - discount;

      document.getElementById("cart-total").textContent = formatVND(total);
      if (discountRow) {
        if (discount > 0) {
          discountRow.classList.remove("d-none");
          document.getElementById("discount-amount").textContent = "-" + formatVND(discount);
          document.getElementById("discount-label").textContent = `Giảm giá (${deal.code})`;
        } else {
          discountRow.classList.add("d-none");
        }
      }
      const grandEl = document.getElementById("cart-grand");
      if (grandEl) grandEl.textContent = formatVND(grandTotal);
      const tInput = document.getElementById("checkout-total");
      if (tInput) tInput.textContent = formatVND(grandTotal);

      // Thông báo trạng thái mã
      if (couponMsg) {
        if (code && deal && code.toUpperCase() === deal.code && discount > 0) {
          couponMsg.className = "small text-success mt-1";
          couponMsg.textContent = `Đã áp dụng mã ${deal.code} (giảm ${deal.percent}%).`;
        } else if (code && discount === 0) {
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

    // Áp dụng / xóa mã giảm giá
    const applyBtn = document.getElementById("apply-coupon");
    const couponInput = document.getElementById("coupon-input");
    if (applyBtn && couponInput) {
      couponInput.value = getCoupon();
      applyBtn.addEventListener("click", () => {
        setCoupon(couponInput.value.trim());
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
        if (qrBox) qrBox.classList.toggle("d-none", radio.value !== "bank" || !radio.checked);
      });
    });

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

        let order;
        try {
          order = await api("/orders", "POST", {
            name: form.querySelector("[name='name']").value.trim(),
            phone: form.querySelector("[name='phone']").value.trim(),
            address: form.querySelector("[name='address']").value.trim(),
            payment: method,
            ice,
            coupon: getCoupon(),
            items: cart.map(i => ({ id: i.id, qty: i.qty }))
          });
        } catch (err) {
          alert("Đặt hàng thất bại: " + err.message);
          return;
        }

        const msg = document.getElementById("order-success");
        msg.classList.remove("d-none");
        msg.innerHTML = `<i class="bi bi-check-circle-fill me-1"></i>
          Đặt hàng thành công! Mã đơn <strong>${order.code}</strong> · Phương thức: <strong>${method}</strong> · Loại đá: <strong>${ice}</strong>.
          Bạn có thể theo dõi đơn trong trang <a href="quan-ly.html" class="alert-link">Quản lý đơn</a>.`;
        saveCart([]);
        setCoupon("");
        renderCart();
        form.reset();
        if (qrBox) qrBox.classList.add("d-none");
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  /* ---------- Trang liên hệ ---------- */
  function initContactPage() {
    const form = document.getElementById("contact-form");
    if (!form) return;
    form.addEventListener("submit", async e => {
      e.preventDefault();
      const f = form.querySelectorAll("input, textarea");
      try {
        await api("/contact", "POST", {
          name: f[0].value.trim(), email: f[1].value.trim(),
          phone: f[2].value.trim(), message: f[3].value.trim()
        });
      } catch (err) {
        alert("Gửi liên hệ thất bại: " + err.message);
        return;
      }
      document.getElementById("contact-success").classList.remove("d-none");
      form.reset();
    });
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
      img: "https://images.unsplash.com/photo-1558857563-b371033873b8?auto=format&fit=crop&w=1000&q=80",
      desc: "Sự kết hợp béo ngậy giữa trà thơm và sữa, cùng trân châu dai mềm. Ngọt dịu, mát lạnh — món tủ của giới trẻ."
    },
    {
      name: "Trà trái cây",
      img: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=1000&q=80",
      desc: "Trà thanh mát hòa quyện trái cây tươi như đào, cam, sả... Vị chua ngọt tự nhiên, giàu vitamin, giải nhiệt tức thì."
    },
    {
      name: "Cà phê",
      img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=1000&q=80",
      desc: "Cà phê phin nguyên chất, đậm đà và thơm lừng. Một ly cà phê sữa đá đánh thức năng lượng cho cả ngày dài."
    },
    {
      name: "Sinh tố",
      img: "https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?auto=format&fit=crop&w=1000&q=80",
      desc: "Trái cây tươi xay mịn cùng sữa, béo ngậy và giàu dinh dưỡng. Bơ, xoài, dâu... đủ vị cho bạn lựa chọn."
    },
    {
      name: "Nước ép",
      img: "https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=1000&q=80",
      desc: "Nước ép nguyên chất 100% từ cam, dứa, cà rốt... Không đường tinh luyện, thanh lọc cơ thể và bổ sung vitamin."
    }
  ];

  function renderDrinkIntro() {
    const el = document.getElementById("drink-intro");
    if (!el) return;

    const indicators = DRINK_TYPES.map((_, i) =>
      `<button type="button" data-bs-target="#drinkCarousel" data-bs-slide-to="${i}"
        class="${i === 0 ? "active" : ""}" aria-label="Slide ${i + 1}"></button>`
    ).join("");

    const slides = DRINK_TYPES.map((d, i) => `
      <div class="carousel-item ${i === 0 ? "active" : ""}">
        <div class="row g-0 align-items-center drink-slide">
          <div class="col-md-6 order-md-2 text-center py-3">
            <div class="blob-wrap">
              <span class="blob-bg"></span>
              <img src="${d.img}" class="drink-blob-img" alt="${d.name}">
              <span class="drop drop-1"></span>
              <span class="drop drop-2"></span>
              <span class="drop drop-3"></span>
            </div>
          </div>
          <div class="col-md-6 order-md-1 d-flex flex-column justify-content-center p-4 p-md-5">
            <span class="badge badge-cat align-self-start mb-2 anim-item">Đồ uống tươi mát</span>
            <h3 class="fw-bold anim-item">${d.name}</h3>
            <p class="text-muted mb-4 anim-item">${d.desc}</p>
            <a href="products.html" class="btn btn-orange align-self-start anim-item">
              <i class="bi bi-cup-straw"></i> Xem sản phẩm
            </a>
          </div>
        </div>
      </div>`).join("");

    el.innerHTML = `
      <div id="drinkCarousel" class="carousel slide carousel-fade drink-carousel"
          data-bs-ride="carousel" data-bs-interval="3000" data-bs-pause="false" data-bs-wrap="true">
        <div class="carousel-indicators">${indicators}</div>
        <div class="carousel-inner">${slides}</div>
      </div>`;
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

  /* ---------- Trang tuyển dụng ---------- */
  function initJobPage() {
    const list = document.getElementById("job-list");
    if (!list) return;

    list.innerHTML = JOBS.map(j => `
      <div class="col-md-6 col-lg-4 reveal">
        <div class="card job-card h-100 p-4">
          <div class="job-icon mb-3"><i class="bi ${j.icon}"></i></div>
          <h5 class="fw-bold">${j.title}</h5>
          <p class="text-muted small mb-2">${j.desc}</p>
          <ul class="list-unstyled small mb-3">
            <li><i class="bi bi-briefcase text-success me-1"></i> ${j.type}</li>
            <li><i class="bi bi-cash-coin text-success me-1"></i> ${j.salary}</li>
          </ul>
          <button class="btn btn-outline-green btn-sm mt-auto job-apply-btn" data-job="${j.title}">
            <i class="bi bi-pencil-square"></i> Ứng tuyển
          </button>
        </div>
      </div>`).join("");

    // Đổ danh sách vị trí vào select
    const select = document.getElementById("job-position");
    if (select) {
      JOBS.forEach(j => {
        const opt = document.createElement("option");
        opt.value = j.title; opt.textContent = j.title;
        select.appendChild(opt);
      });
    }

    // Bấm "Ứng tuyển" -> chọn sẵn vị trí và cuộn tới form
    list.addEventListener("click", e => {
      const btn = e.target.closest(".job-apply-btn");
      if (!btn) return;
      if (select) select.value = btn.dataset.job;
      document.getElementById("dang-ky").scrollIntoView({ behavior: "smooth" });
    });

    // Gửi hồ sơ
    const form = document.getElementById("job-form");
    if (form) {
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
          alert("Gửi hồ sơ thất bại: " + err.message);
          return;
        }

        const box = document.getElementById("job-success");
        box.classList.remove("d-none");
        box.innerHTML = `<i class="bi bi-check-circle-fill me-1"></i>
          Cảm ơn <strong>${app.name}</strong>! Hồ sơ ứng tuyển vị trí <strong>${app.position}</strong>
          (mã <strong>${app.code}</strong>) đã được gửi. Bộ phận nhân sự sẽ liên hệ với bạn sớm.`;
        form.reset();
        box.scrollIntoView({ behavior: "smooth", block: "center" });
      });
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
          <a href="tel:${CONTACT.phone}">${CONTACT.phone}</a></span>
        <span class="tb-item tb-center d-none d-md-inline">
          <i class="bi bi-truck"></i> Miễn phí giao hàng cho đơn từ 100.000₫ quanh khu vực VKU</span>
        <span class="tb-item"><i class="bi bi-clock"></i> Mở cửa 7:00 - 22:00
          <a href="quan-ly.html" class="ms-3"><i class="bi bi-clipboard-data"></i> Quản lý</a></span>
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
    const customList = JSON.parse(localStorage.getItem("freshdrink_custom_products")) || [];
    if (!Array.isArray(customList) || !customList.length) return;
    const existingIds = new Set(PRODUCTS.map(p => Number(p.id)));
    for (const item of customList) {
      if (!existingIds.has(Number(item.id))) {
        PRODUCTS.unshift(item);
        existingIds.add(Number(item.id));
      }
    }
  } catch {
    // Bỏ qua nếu localStorage lỗi
  }
}
  function initAdminPage() {
    const ordersBox = document.getElementById("admin-orders");
    const appsBox = document.getElementById("admin-apps");
    if (!ordersBox && !appsBox) return;

    const ORDER_STATUSES = ["Mới", "Đang giao", "Hoàn tất", "Đã hủy"];

    async function renderOrders() {
      let orders = [];
      try { orders = await api("/orders"); }
      catch (err) {
        ordersBox.innerHTML = `<div class="alert alert-danger">Không tải được đơn hàng: ${err.message}.<br>Hãy chạy <code>npm start</code> và mở trang qua <code>http://localhost:3000</code>.</div>`;
        return;
      }
      const statOrders = document.getElementById("stat-orders");
      const statRevenue = document.getElementById("stat-revenue");
      if (statOrders) statOrders.textContent = orders.length;
      if (statRevenue) {
        const rev = orders.filter(o => o.status !== "Đã hủy").reduce((s, o) => s + o.total, 0);
        statRevenue.textContent = formatVND(rev);
      }
      document.getElementById("badge-orders").textContent = orders.length;

      if (!orders.length) {
        ordersBox.innerHTML = `<div class="text-center text-muted py-5">
          <i class="bi bi-inbox display-4"></i><p class="mt-2">Chưa có đơn hàng nào.</p></div>`;
        return;
      }
      ordersBox.innerHTML = orders.map(o => `
        <div class="card admin-card mb-3">
          <div class="card-body">
            <div class="d-flex flex-wrap justify-content-between align-items-start gap-2">
              <div>
                <h6 class="fw-bold mb-1">Đơn ${o.code}
                  <span class="badge ${statusClass(o.status)} ms-1">${o.status}</span></h6>
                <small class="text-muted"><i class="bi bi-clock"></i> ${fmtDateTime(o.time)}</small>
              </div>
              <div class="text-end">
                <div class="fw-bold text-danger fs-5">${formatVND(o.total)}</div>
                <small class="text-muted">${o.payment}</small>
                ${o.ice ? `<div><small class="badge bg-light text-dark"><i class="bi bi-cup-hot"></i> ${o.ice}</small></div>` : ""}
              </div>
            </div>
            <hr class="my-2">
            <div class="row g-2 small">
              <div class="col-md-5">
                <div><i class="bi bi-person"></i> <strong>${o.name}</strong></div>
                <div><i class="bi bi-telephone"></i> <a href="tel:${o.phone}">${o.phone}</a></div>
                <div><i class="bi bi-geo-alt"></i> ${o.address}</div>
              </div>
              <div class="col-md-7">
                <ul class="mb-1 ps-3">
                  ${o.items.map(it => `<li>${it.name} × ${it.qty} — ${formatVND(it.price * it.qty)}</li>`).join("")}
                </ul>
                ${o.discount > 0 ? `<div class="text-success">Giảm giá (${o.coupon}): -${formatVND(o.discount)}</div>` : ""}
              </div>
            </div>
            <div class="d-flex flex-wrap align-items-center gap-2 mt-3">
              <label class="small text-muted mb-0">Trạng thái:</label>
              <select class="form-select form-select-sm" style="width:auto"
                onchange="adminSetOrderStatus('${o.code}', this.value)">
                ${ORDER_STATUSES.map(s => `<option ${s === o.status ? "selected" : ""}>${s}</option>`).join("")}
              </select>
              <button class="btn btn-sm btn-outline-danger ms-auto" onclick="adminDeleteOrder('${o.code}')">
                <i class="bi bi-trash"></i> Xóa
              </button>
            </div>
          </div>
        </div>`).join("");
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
  }

  /* ---------- Khởi tạo ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    updateCartBadge();
    injectTopBar();
    injectFloatingContact();
    renderTodayDeal();
    renderDrinkIntro();
    renderPopularCategories();
    renderReviews();
    initNewsletter();
    initRippleEffects();
    // Trang chủ: sản phẩm nổi bật
    renderProducts(PRODUCTS.slice(0, 4), "featured-list");
    initProductsPage();
    initDetailPage();
    initCartPage();
    initContactPage();
    initJobPage();
    initAdminPage();
    applyReveals();
    initCounters();
    initNavbarScroll();
    injectBackToTop();
  });
