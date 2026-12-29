# FreshDrink Store - Website quán bán nước giải khát

Website giới thiệu và bán nước giải khát trực tuyến, xây dựng bằng **HTML5, CSS3, JavaScript** và **Bootstrap 5**.

## Tính năng
- **Trang chủ**: banner quảng cáo, giới thiệu quán, sản phẩm nổi bật, khuyến mãi.
- **Sản phẩm**: danh sách đồ uống, lọc theo danh mục (Trà sữa, Trà trái cây, Cà phê, Sinh tố, Nước ép) và tìm kiếm.
- **Chi tiết sản phẩm**: hình lớn, mô tả, giá, chọn số lượng, thêm vào giỏ / đặt hàng, sản phẩm liên quan.
- **Giỏ hàng**: danh sách sản phẩm, chỉnh số lượng, tính tổng tiền, lưu bằng `localStorage`.
- **Thanh toán**: hỗ trợ **Tiền mặt** và **Chuyển khoản QR** (hiển thị mã QR từ ảnh).
- **Liên hệ**: thông tin quán, form gửi liên hệ, bản đồ Google Maps.
- **Responsive**: hoạt động tốt trên Desktop, Tablet, Mobile.

## Cấu trúc thư mục
```
FreshDrinkStore/
├── index.html            # Trang chủ
├── products.html         # Trang sản phẩm
├── product-detail.html   # Chi tiết sản phẩm
├── cart.html             # Giỏ hàng + thanh toán
├── contact.html          # Liên hệ
├── css/
│   └── style.css
├── js/
│   └── script.js         # Dữ liệu sản phẩm + logic giỏ hàng
├── images/
│   └── qr-payment.jpg     # Mã QR chuyển khoản
└── README.md
```

## Cách chạy
Mở `index.html` bằng trình duyệt, hoặc dùng máy chủ tĩnh:
```
# Python
python -m http.server 5500
# rồi mở http://localhost:5500/FreshDrinkStore/
```

## Ghi chú
- Hình ảnh sản phẩm sử dụng nguồn online (Unsplash) nên cần kết nối Internet để hiển thị.
- Giỏ hàng được lưu trong trình duyệt qua `localStorage`.
- Tông màu chủ đạo: **Xanh lá – Cam – Trắng**.

## Dữ liệu mẫu (menu)
Menu gồm 5 danh mục:
- **Cà phê**: Cà phê đen đá (20k), Cà phê sữa đá (25k), Bạc xỉu (29k), Cà phê muối (35k), Espresso (30k), Latte đá (45k).
- **Trà sữa**: Truyền thống (30k), Trân châu đen (35k), Thái xanh (30k), Thái đỏ (30k), Matcha (40k), Khoai môn (40k), Sữa tươi trân châu đường đen (45k), Kem socola (45k).
- **Trà trái cây & Macchiato**: Trà đào cam sả (40k), Trà vải (40k), Trà dâu tằm (38k), Trà chanh giã tay (25k), Trà tắc xí muội (25k), Lục trà lài Macchiato (45k), Hồng trà Macchiato (45k), Trà Ô long hạt sen (45k).
- **Nước ép & Sinh tố**: Nước ép cam (35k), Dưa hấu (30k), Thơm/dứa (30k), Sinh tố bơ (45k), Dâu tây (45k), Xoài (40k).
- **Topping thêm**: Trân châu trắng (10k), Thạch/Pudding (10k), Kem Cheese (15k).

> Ảnh sản phẩm lấy từ loremflickr theo từ khóa (có ảnh dự phòng Unsplash nếu lỗi), nên cần Internet để hiển thị.
