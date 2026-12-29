-- =====================================================
-- FreshDrink Store - MySQL schema + dữ liệu mẫu
-- Tạo từ project cuoiki/FreshDrinkStore
-- Chạy: mysql -u root -p < freshdrink_store.sql
-- =====================================================
SET NAMES utf8mb4;
DROP DATABASE IF EXISTS freshdrink_store;
CREATE DATABASE freshdrink_store CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE freshdrink_store;

-- 1. Danh mục
CREATE TABLE categories (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE
) ENGINE=InnoDB;

-- 2. Sản phẩm
CREATE TABLE products (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  category_id INT UNSIGNED NOT NULL,
  name VARCHAR(150) NOT NULL,
  price INT UNSIGNED NOT NULL,
  image_url VARCHAR(500),
  description TEXT,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  CONSTRAINT fk_products_category FOREIGN KEY (category_id) REFERENCES categories(id),
  INDEX idx_products_category (category_id)
) ENGINE=InnoDB;

-- 3. Ưu đãi theo ngày (day_of_week: 0=Chủ Nhật ... 6=Thứ Bảy)
CREATE TABLE daily_deals (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  day_of_week TINYINT UNSIGNED NOT NULL,
  code VARCHAR(30) NOT NULL UNIQUE,
  percent TINYINT UNSIGNED NOT NULL,
  applies_to_all TINYINT(1) NOT NULL DEFAULT 0,
  label VARCHAR(200) NOT NULL,
  CHECK (day_of_week BETWEEN 0 AND 6),
  CHECK (percent BETWEEN 1 AND 100)
) ENGINE=InnoDB;

-- Danh mục áp dụng của từng ưu đãi (bỏ qua nếu applies_to_all = 1)
CREATE TABLE daily_deal_categories (
  deal_id INT UNSIGNED NOT NULL,
  category_id INT UNSIGNED NOT NULL,
  PRIMARY KEY (deal_id, category_id),
  FOREIGN KEY (deal_id) REFERENCES daily_deals(id) ON DELETE CASCADE,
  FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 4. Đơn hàng
CREATE TABLE orders (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  code VARCHAR(20) NOT NULL UNIQUE,                      -- DH-XXXXXX
  customer_name VARCHAR(100) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  address VARCHAR(255) NOT NULL,
  payment_method ENUM('Tiền mặt','Chuyển khoản QR') NOT NULL DEFAULT 'Tiền mặt',
  ice_option ENUM('Đá chung','Đá riêng','Không đá') NOT NULL DEFAULT 'Đá chung',
  coupon_code VARCHAR(30) NULL,
  subtotal INT UNSIGNED NOT NULL,
  discount INT UNSIGNED NOT NULL DEFAULT 0,
  total INT UNSIGNED NOT NULL,
  status ENUM('Mới','Đang giao','Hoàn tất','Đã hủy') NOT NULL DEFAULT 'Mới',
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (coupon_code) REFERENCES daily_deals(code) ON UPDATE CASCADE ON DELETE SET NULL,
  INDEX idx_orders_status (status),
  INDEX idx_orders_created (created_at)
) ENGINE=InnoDB;

-- 5. Chi tiết đơn hàng (lưu giá + tên tại thời điểm đặt)
CREATE TABLE order_items (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  order_id INT UNSIGNED NOT NULL,
  product_id INT UNSIGNED NULL,
  product_name VARCHAR(150) NOT NULL,
  price INT UNSIGNED NOT NULL,
  qty INT UNSIGNED NOT NULL,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE SET NULL,
  CHECK (qty > 0)
) ENGINE=InnoDB;

-- 6. Vị trí tuyển dụng
CREATE TABLE job_positions (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(150) NOT NULL UNIQUE,
  job_type VARCHAR(100) NOT NULL,
  salary VARCHAR(100) NOT NULL,
  icon VARCHAR(50),
  description TEXT
) ENGINE=InnoDB;

-- 7. Hồ sơ ứng tuyển
CREATE TABLE job_applications (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  code VARCHAR(20) NOT NULL UNIQUE,                      -- CV-XXXXXX
  full_name VARCHAR(100) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  email VARCHAR(150) NULL,
  position_id INT UNSIGNED NOT NULL,
  experience ENUM('Chưa có kinh nghiệm','Dưới 1 năm','1 - 2 năm','Trên 2 năm') NOT NULL DEFAULT 'Chưa có kinh nghiệm',
  shift ENUM('Toàn thời gian','Bán thời gian (ca sáng)','Bán thời gian (ca chiều)','Bán thời gian (ca tối)','Cuối tuần') NOT NULL DEFAULT 'Toàn thời gian',
  note TEXT NULL,
  cv_file VARCHAR(255) NULL,
  status VARCHAR(30) NOT NULL DEFAULT 'Mới',
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (position_id) REFERENCES job_positions(id)
) ENGINE=InnoDB;

-- 8. Liên hệ
CREATE TABLE contact_messages (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL,
  phone VARCHAR(20) NULL,
  message TEXT NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- =====================================================
-- DỮ LIỆU MẪU
-- =====================================================
INSERT INTO categories (id, name) VALUES
  (1, 'Cà phê'),
  (2, 'Trà sữa'),
  (3, 'Trà trái cây & Macchiato'),
  (4, 'Nước ép & Sinh tố'),
  (5, 'Topping thêm');

INSERT INTO products (id, category_id, name, price, image_url, description) VALUES
  (1, 1, 'Cà phê đen đá', 20000, 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?auto=format&fit=crop&w=600&q=80', 'Cà phê phin nguyên chất, đậm đắng, thơm nồng, uống cùng đá mát lạnh — lựa chọn kinh điển cho tín đồ cà phê.'),
  (2, 1, 'Cà phê sữa đá', 25000, 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=600&q=80', 'Cà phê phin hòa quyện sữa đặc béo ngậy, vị đậm đà cân bằng, đánh thức tinh thần mỗi sáng.'),
  (3, 1, 'Bạc xỉu (Nóng/Đá)', 29000, 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80', 'Nhiều sữa ít cà phê, vị ngọt béo dịu nhẹ, thơm thơm — phù hợp cho người thích vị cà phê nhẹ nhàng.'),
  (4, 1, 'Cà phê muối', 35000, 'https://images.unsplash.com/photo-1585409677983-0f6c4150611a?auto=format&fit=crop&w=600&q=80', 'Lớp kem muối mằn mặn beo béo phủ trên cà phê đậm vị, tạo nên hương vị độc đáo gây nghiện.'),
  (5, 1, 'Espresso', 30000, 'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?auto=format&fit=crop&w=600&q=80', 'Một shot espresso nguyên bản, đậm đặc và thơm lừng, dành cho người yêu hương vị cà phê thuần khiết.'),
  (6, 1, 'Latte đá', 45000, 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=600&q=80', 'Espresso kết hợp sữa tươi mịn màng, vị béo nhẹ, thơm và mát lạnh, đẹp mắt với lớp foam mềm.'),
  (7, 2, 'Trà sữa truyền thống', 30000, 'https://images.unsplash.com/photo-1558857563-b371033873b8?auto=format&fit=crop&w=600&q=80', 'Trà đen ủ đậm pha cùng sữa, vị béo thơm cân bằng — hương vị trà sữa quen thuộc khó quên.'),
  (8, 2, 'Trà sữa trân châu đen', 35000, 'https://images.unsplash.com/photo-1571805618149-46b5f6e3c7b7?auto=format&fit=crop&w=600&q=80', 'Trà sữa thơm béo cùng trân châu đen dai mềm, ngọt dịu — món bán chạy nhất của quán.'),
  (9, 2, 'Trà sữa Thái xanh', 30000, 'https://images.unsplash.com/photo-1515823662972-da6a2e4d3002?auto=format&fit=crop&w=600&q=80', 'Trà xanh Thái Lan thơm đặc trưng hòa quyện sữa, màu xanh mát mắt, vị ngọt thanh.'),
  (10, 2, 'Trà sữa Thái đỏ', 30000, 'https://images.unsplash.com/photo-1541795058-294b2a8d3e9c?auto=format&fit=crop&w=600&q=80', 'Trà đỏ Thái Lan đậm vị, béo thơm với màu cam đỏ bắt mắt, hương vị đậm đà khó cưỡng.'),
  (11, 2, 'Trà sữa Matcha', 40000, 'https://images.unsplash.com/photo-1536013455962-4b2c1f6c3b5f?auto=format&fit=crop&w=600&q=80', 'Bột matcha Nhật Bản nguyên chất hòa cùng sữa tươi, vị trà xanh đắng nhẹ thanh tao và thơm mát.'),
  (12, 2, 'Trà sữa khoai môn', 40000, 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=600&q=80', 'Khoai môn bùi béo xay nhuyễn cùng sữa, màu tím dịu, thơm ngậy và ngọt vừa.'),
  (13, 2, 'Sữa tươi trân châu đường đen', 45000, 'https://images.unsplash.com/photo-1622502120025-ceb8c4c77174?auto=format&fit=crop&w=600&q=80', 'Sữa tươi nguyên chất quyện trân châu đường đen nóng hổi, vị caramel ngọt đậm và béo thơm.'),
  (14, 2, 'Trà sữa kem socola', 45000, 'https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?auto=format&fit=crop&w=600&q=80', 'Trà sữa phủ lớp kem socola đậm đà, ngọt ngào và béo mịn cho tín đồ hảo ngọt.'),
  (15, 3, 'Trà đào cam sả', 40000, 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=600&q=80', 'Trà đào kết hợp cam tươi và sả thơm, vị thanh mát chua ngọt hài hòa, topping đào giòn ngọt.'),
  (16, 3, 'Trà vải nhiệt đới', 40000, 'https://images.unsplash.com/photo-1499638673689-79a0b5115d87?auto=format&fit=crop&w=600&q=80', 'Trà thanh mát cùng vải ngọt mọng nước, hương nhiệt đới tươi mới, giải nhiệt tuyệt vời.'),
  (17, 3, 'Trà dâu tằm', 38000, 'https://images.unsplash.com/photo-1601412436009-d964bd02edbc?auto=format&fit=crop&w=600&q=80', 'Trà kết hợp siro dâu tằm chua ngọt, màu tím hồng quyến rũ, vị trái cây đậm đà.'),
  (18, 3, 'Trà chanh giã tay', 25000, 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80', 'Trà chanh giã tay tươi mát, chua thanh sảng khoái, thơm mùi vỏ chanh — đơn giản mà cuốn.'),
  (19, 3, 'Trà tắc xí muội', 25000, 'https://images.unsplash.com/photo-1563227812-0ea4c22e6cc8?auto=format&fit=crop&w=600&q=80', 'Trà tắc kết hợp xí muội mặn ngọt độc đáo, vị chua dịu, giải khát và dễ uống.'),
  (20, 3, 'Lục trà lài Macchiato', 45000, 'https://images.unsplash.com/photo-1589396575653-c09c794ff6a6?auto=format&fit=crop&w=600&q=80', 'Lục trà lài thanh khiết phủ lớp macchiato kem mặn béo ngậy, hương lài thơm nhẹ tinh tế.'),
  (21, 3, 'Hồng trà Macchiato', 45000, 'https://images.unsplash.com/photo-1578885146059-3da9dbf6797a?auto=format&fit=crop&w=600&q=80', 'Hồng trà đậm vị cùng lớp kem cheese macchiato béo mặn, tạo trải nghiệm vị giác hài hòa.'),
  (22, 3, 'Trà Ô long hạt sen', 45000, 'https://images.unsplash.com/photo-1611162458324-aae1eb4129a4?auto=format&fit=crop&w=600&q=80', 'Trà ô long thơm dịu kết hợp hạt sen bùi bở, thanh mát và bổ dưỡng.'),
  (23, 4, 'Nước ép cam tươi', 35000, 'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=600&q=80', 'Nước ép cam nguyên chất 100%, giàu vitamin C, vị chua ngọt tự nhiên, giải khát tức thì.'),
  (24, 4, 'Nước ép dưa hấu', 30000, 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=600&q=80', 'Dưa hấu đỏ mọng ép tươi, ngọt mát, nhiều nước — thức uống lý tưởng cho ngày nắng.'),
  (25, 4, 'Nước ép thơm (dứa)', 30000, 'https://images.unsplash.com/photo-1622597467836-f3285f2131b8?auto=format&fit=crop&w=600&q=80', 'Nước ép dứa tươi vị chua ngọt nhiệt đới, hỗ trợ tiêu hóa và bổ sung vitamin.'),
  (26, 4, 'Sinh tố bơ', 45000, 'https://images.unsplash.com/photo-1605807646983-377bc5a76493?auto=format&fit=crop&w=600&q=80', 'Bơ sáp xay mịn cùng sữa tươi và sữa đặc, béo ngậy, mát lạnh và giàu dinh dưỡng.'),
  (27, 4, 'Sinh tố dâu tây', 45000, 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=600&q=80', 'Dâu tây tươi xay cùng sữa chua, chua ngọt tươi mát, màu hồng rực rỡ và thơm lừng.'),
  (28, 4, 'Sinh tố xoài', 40000, 'https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=600&q=80', 'Xoài chín vàng xay cùng sữa chua và đá, vị chua ngọt tươi mát, màu sắc bắt mắt.'),
  (29, 5, 'Trân châu trắng (Giòn)', 10000, 'https://images.unsplash.com/photo-1558857563-b371033873b8?auto=format&fit=crop&w=600&q=80', 'Trân châu trắng giòn dai, ngọt nhẹ, thêm vào mọi loại đồ uống để tăng độ thú vị.'),
  (30, 5, 'Thạch trái cây / Pudding trứng', 10000, 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=600&q=80', 'Thạch trái cây mát lạnh hoặc pudding trứng béo mịn — topping yêu thích của nhiều khách hàng.'),
  (31, 5, 'Lớp kem Cheese (Macchiato)', 15000, 'https://images.unsplash.com/photo-1585409677983-0f6c4150611a?auto=format&fit=crop&w=600&q=80', 'Lớp kem cheese macchiato mặn béo phủ trên mặt ly, tăng độ ngậy và sang chảnh cho thức uống.');

INSERT INTO daily_deals (id, day_of_week, code, percent, applies_to_all, label) VALUES
  (1, 0, 'CHUNHAT20', 20, 1, 'Chủ Nhật giảm 20% toàn bộ menu'),
  (2, 1, 'CAFE15', 15, 0, 'Thứ Hai giảm 15% tất cả Cà phê'),
  (3, 2, 'TRASUA20', 20, 0, 'Thứ Ba giảm 20% tất cả Trà sữa'),
  (4, 3, 'TRACAY15', 15, 0, 'Thứ Tư giảm 15% Trà trái cây & Macchiato'),
  (5, 4, 'NUOCEP15', 15, 0, 'Thứ Năm giảm 15% Nước ép & Sinh tố'),
  (6, 5, 'CAFE20', 20, 0, 'Thứ Sáu giảm 20% tất cả Cà phê'),
  (7, 6, 'CUOITUAN10', 10, 1, 'Thứ Bảy giảm 10% toàn bộ menu');

INSERT INTO daily_deal_categories (deal_id, category_id) VALUES
  (2, 1),
  (3, 2),
  (4, 3),
  (5, 4),
  (6, 1);

INSERT INTO job_positions (id, title, job_type, salary, icon, description) VALUES
  (1, 'Nhân viên pha chế (Barista)', 'Toàn thời gian / Bán thời gian', '18.000 - 25.000đ/giờ', 'bi-cup-hot', 'Pha chế trà sữa, cà phê, sinh tố theo công thức của quán. Được đào tạo bài bản.'),
  (2, 'Nhân viên phục vụ', 'Bán thời gian', '20.000 - 22.000đ/giờ', 'bi-people', 'Đón tiếp, phục vụ và chăm sóc khách hàng tại quán. Ưu tiên bạn nhanh nhẹn, vui vẻ.'),
  (3, 'Thu ngân', 'Toàn thời gian', '6 - 8 triệu/tháng', 'bi-cash-stack', 'Thực hiện thanh toán, quản lý hóa đơn và tiền mặt. Cẩn thận, trung thực.'),
  (4, 'Nhân viên giao hàng', 'Linh hoạt theo ca', 'Lương cứng + phụ cấp xăng', 'bi-bicycle', 'Giao đồ uống cho khách trong khu vực quanh trường. Có xe máy, biết đường.'),
  (5, 'Quản lý ca', 'Toàn thời gian', '8 - 12 triệu/tháng', 'bi-clipboard-check', 'Điều phối nhân sự, quản lý ca làm việc và chất lượng dịch vụ. Có kinh nghiệm quản lý.'),
  (6, 'Cộng tác viên Marketing', 'Part-time / Remote', 'Theo dự án', 'bi-megaphone', 'Sáng tạo nội dung, chụp ảnh và quản lý fanpage. Phù hợp với sinh viên năng động.');

-- Đơn hàng mẫu
INSERT INTO orders (code, customer_name, phone, address, payment_method, ice_option, coupon_code, subtotal, discount, total, status) VALUES
  ('DH-DEMO01', 'Minh Anh', '0901234567', 'KTX VKU, Ngũ Hành Sơn, Đà Nẵng', 'Tiền mặt', 'Đá chung', 'TRASUA20', 70000, 14000, 56000, 'Hoàn tất');
INSERT INTO order_items (order_id, product_id, product_name, price, qty) VALUES
  (1, 8, 'Trà sữa trân châu đen', 35000, 2);

-- Hồ sơ ứng tuyển mẫu
INSERT INTO job_applications (code, full_name, phone, email, position_id, experience, shift, note) VALUES
  ('CV-DEMO01', 'Quốc Bảo', '0912345678', 'bao@example.com', 1, 'Dưới 1 năm', 'Bán thời gian (ca tối)', 'Sinh viên năm 2, muốn làm thêm.');

INSERT INTO contact_messages (full_name, email, phone, message) VALUES
  ('Thu Hà', 'ha@example.com', '0987654321', 'Quán có nhận đặt số lượng lớn cho văn phòng không?');

-- =====================================================
-- TRUY VẤN HAY DÙNG
-- =====================================================
-- Ưu đãi hôm nay:
--   SELECT * FROM daily_deals WHERE day_of_week = DAYOFWEEK(CURDATE()) - 1;
-- Chi tiết đơn hàng:
--   SELECT o.code, o.customer_name, oi.product_name, oi.qty, oi.price
--   FROM orders o JOIN order_items oi ON oi.order_id = o.id;
-- Doanh thu (bỏ đơn hủy):
--   SELECT SUM(total) FROM orders WHERE status <> 'Đã hủy';
