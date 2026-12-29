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

-- 4. Tài khoản người dùng & phiên đăng nhập
CREATE TABLE users (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  phone VARCHAR(20) NULL,
  address VARCHAR(255) NULL,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('customer','admin') NOT NULL DEFAULT 'customer',
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_users_role (role)
) ENGINE=InnoDB;

CREATE TABLE user_sessions (
  token VARCHAR(64) PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  expires_at DATETIME NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_sessions_user (user_id),
  INDEX idx_sessions_expires (expires_at)
) ENGINE=InnoDB;

-- 5. Đơn hàng
CREATE TABLE orders (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  code VARCHAR(20) NOT NULL UNIQUE,                      -- DH-XXXXXX
  user_id INT UNSIGNED NULL,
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
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
  INDEX idx_orders_user (user_id),
  INDEX idx_orders_coupon (coupon_code),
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
  description TEXT,
  is_active TINYINT(1) NOT NULL DEFAULT 1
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

-- 9. Liên hệ
CREATE TABLE contact_messages (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL,
  phone VARCHAR(20) NULL,
  message TEXT NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 10. Đánh giá thức uống
CREATE TABLE product_reviews (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  product_id INT UNSIGNED NOT NULL,
  user_id INT UNSIGNED NULL,
  author_name VARCHAR(100) NOT NULL,
  rating TINYINT UNSIGNED NOT NULL,
  comment TEXT NOT NULL,
  image_url VARCHAR(500) NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
  INDEX idx_reviews_product (product_id),
  INDEX idx_reviews_created (created_at),
  CHECK (rating BETWEEN 1 AND 5)
) ENGINE=InnoDB;

-- 11. Thông tin cửa hàng (cấu hình hiển thị)
CREATE TABLE store_info (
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
) ENGINE=InnoDB;

-- 12. Mã giảm giá tùy chỉnh (Admin tạo ở trang Quản lý)
CREATE TABLE custom_coupons (
  code VARCHAR(30) PRIMARY KEY,
  discount_type ENUM('percent','fixed') NOT NULL DEFAULT 'percent',
  discount_value INT UNSIGNED NOT NULL,
  max_uses INT UNSIGNED NULL,
  used_count INT UNSIGNED NOT NULL DEFAULT 0,
  scope VARCHAR(30) NOT NULL DEFAULT 'all',
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- =====================================================
-- DỮ LIỆU MẪU
-- =====================================================
INSERT INTO store_info (id, store_name, address, phone, email, open_hours, facebook_url, zalo_url, instagram_url, tiktok_url) VALUES
  (1, 'FreshDrink Store', 'Trường Đại học Công nghệ Thông tin và Truyền thông Việt - Hàn (VKU), 470 Trần Đại Nghĩa, P. Hòa Quý, Q. Ngũ Hành Sơn, TP. Đà Nẵng', '089 642 1115', 'tainh.25it@vku.udn.vn', '7:00 - 22:00 (Tất cả các ngày)', 'https://www.facebook.com/huutai.nguyen.56808995?locale=vi_VN', 'https://zalo.me/0896421115', 'https://www.instagram.com/hur_twr/', 'https://www.tiktok.com/@nhtttttzzz');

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

-- Tài khoản mẫu (admin@freshdrink.vn / admin123, khach@freshdrink.vn / 123456)
INSERT INTO users (id, full_name, email, phone, address, password_hash, role) VALUES
  (1, 'Quản trị viên FreshDrink', 'admin@freshdrink.vn', '0896421115', 'ĐH VKU, Ngũ Hành Sơn, Đà Nẵng', 'e5280aecfdc1a5860858b900fc8652e0:9efa65068f7cf1a7031a0c3cbd17731dc832b64cc7cecc76f38ea1d9e3c1ce66dfdf9ddaf282e3c2684a5d2335e26a31be036574ed177ab7fffb37fc6a91577a', 'admin'),
  (2, 'Minh Anh', 'khach@freshdrink.vn', '0901234567', 'KTX VKU, Ngũ Hành Sơn, Đà Nẵng', '05fb89a8628a42836efa585ee3494f23:1152d1940b4a0507e9a7e66507cddf5b5751894ccdef7a4b6965bed4569c9efead1dfec39628571917947b5dc721d46c1491425128f6d3ca365256f4a91d1d7c', 'customer');

-- Đơn hàng mẫu (trải đều 7 ngày gần nhất để hiển thị biểu đồ doanh thu)
INSERT INTO orders (id, code, user_id, customer_name, phone, address, payment_method, ice_option, coupon_code, subtotal, discount, total, status, created_at) VALUES
  (1,  'DH-DEMO01', 2,    'Minh Anh',          '0901234567', 'KTX VKU, Ngũ Hành Sơn, Đà Nẵng',         'Tiền mặt',        'Đá chung', 'TRASUA20', 70000,  14000, 56000,  'Hoàn tất',  NOW() - INTERVAL 15 DAY),
  (2,  'DH-SEED01', NULL, 'Nguyễn Minh Khang', '0905112233', 'KTX khu A VKU, Ngũ Hành Sơn, Đà Nẵng',   'Chuyển khoản QR', 'Đá riêng', NULL,       105000, 0,     105000, 'Hoàn tất',  NOW() - INTERVAL 6 DAY),
  (3,  'DH-SEED02', NULL, 'Trần Thảo Vy',      '0914223344', '470 Trần Đại Nghĩa, Hòa Quý, Đà Nẵng',   'Tiền mặt',        'Đá chung', NULL,       85000,  0,     85000,  'Hoàn tất',  NOW() - INTERVAL 6 DAY),
  (4,  'DH-SEED03', NULL, 'Lê Hoàng Nam',      '0935334455', 'Khu đô thị FPT, Ngũ Hành Sơn, Đà Nẵng',  'Tiền mặt',        'Đá chung', NULL,       124000, 0,     124000, 'Hoàn tất',  NOW() - INTERVAL 5 DAY),
  (5,  'DH-SEED04', NULL, 'Phạm Ngọc Hân',     '0987445566', 'KTX khu B VKU, Ngũ Hành Sơn, Đà Nẵng',   'Chuyển khoản QR', 'Đá riêng', NULL,       215000, 0,     215000, 'Hoàn tất',  NOW() - INTERVAL 4 DAY),
  (6,  'DH-SEED05', NULL, 'Võ Đức Anh',        '0976556677', 'Nam Kỳ Khởi Nghĩa, Hòa Hải, Đà Nẵng',    'Tiền mặt',        'Đá chung', NULL,       80000,  0,     80000,  'Hoàn tất',  NOW() - INTERVAL 4 DAY),
  (7,  'DH-SEED06', NULL, 'Đặng Gia Huy',      '0906667788', 'ĐH CNTT Việt - Hàn, Đà Nẵng',            'Chuyển khoản QR', 'Đá riêng', NULL,       160000, 0,     160000, 'Hoàn tất',  NOW() - INTERVAL 3 DAY),
  (8,  'DH-SEED07', NULL, 'Bùi Phương Linh',   '0913778899', 'Làng Đại học Đà Nẵng, Ngũ Hành Sơn',     'Chuyển khoản QR', 'Không đá', NULL,       200000, 0,     200000, 'Hoàn tất',  NOW() - INTERVAL 2 DAY),
  (9,  'DH-SEED08', NULL, 'Hoàng Quốc Việt',   '0934889900', 'Trần Đại Nghĩa, Hòa Hải, Đà Nẵng',       'Tiền mặt',        'Đá chung', NULL,       90000,  0,     90000,  'Hoàn tất',  NOW() - INTERVAL 2 DAY),
  (10, 'DH-SEED09', NULL, 'Ngô Tuấn Kiệt',     '0901990011', 'KTX VKU, Ngũ Hành Sơn, Đà Nẵng',         'Tiền mặt',        'Đá chung', NULL,       60000,  0,     60000,  'Đã hủy',    NOW() - INTERVAL 2 DAY),
  (11, 'DH-SEED10', NULL, 'Trương Mỹ Duyên',   '0988101112', 'FPT Complex, Ngũ Hành Sơn, Đà Nẵng',     'Chuyển khoản QR', 'Đá riêng', NULL,       145000, 0,     145000, 'Hoàn tất',  NOW() - INTERVAL 1 DAY),
  (12, 'DH-SEED11', 2,    'Minh Anh',          '0901234567', 'KTX VKU, Ngũ Hành Sơn, Đà Nẵng',         'Chuyển khoản QR', 'Đá riêng', NULL,       220000, 0,     220000, 'Đang giao', NOW()),
  (13, 'DH-SEED12', NULL, 'Phan Thanh Tùng',   '0905212223', '470 Trần Đại Nghĩa, Đà Nẵng',            'Tiền mặt',        'Đá chung', NULL,       108000, 0,     108000, 'Mới',       NOW());

INSERT INTO order_items (order_id, product_id, product_name, price, qty) VALUES
  (1,  8,  'Trà sữa trân châu đen',           35000, 2),
  (2,  8,  'Trà sữa trân châu đen',           35000, 2),
  (2,  4,  'Cà phê muối',                     35000, 1),
  (3,  26, 'Sinh tố bơ',                      45000, 1),
  (3,  15, 'Trà đào cam sả',                  40000, 1),
  (4,  2,  'Cà phê sữa đá',                   25000, 2),
  (4,  3,  'Bạc xỉu (Nóng/Đá)',               29000, 1),
  (4,  6,  'Latte đá',                        45000, 1),
  (5,  13, 'Sữa tươi trân châu đường đen',    45000, 3),
  (5,  11, 'Trà sữa Matcha',                  40000, 2),
  (6,  16, 'Trà vải nhiệt đới',               40000, 2),
  (7,  20, 'Lục trà lài Macchiato',           45000, 2),
  (7,  18, 'Trà chanh giã tay',               25000, 2),
  (7,  29, 'Trân châu trắng (Giòn)',          10000, 2),
  (8,  27, 'Sinh tố dâu tây',                 45000, 2),
  (8,  23, 'Nước ép cam tươi',                35000, 2),
  (8,  12, 'Trà sữa khoai môn',               40000, 1),
  (9,  22, 'Trà Ô long hạt sen',              45000, 2),
  (10, 9,  'Trà sữa Thái xanh',               30000, 2),
  (11, 14, 'Trà sữa kem socola',              45000, 2),
  (11, 28, 'Sinh tố xoài',                    40000, 1),
  (11, 31, 'Lớp kem Cheese (Macchiato)',      15000, 1),
  (12, 15, 'Trà đào cam sả',                  40000, 2),
  (12, 8,  'Trà sữa trân châu đen',           35000, 2),
  (12, 4,  'Cà phê muối',                     35000, 2),
  (13, 24, 'Nước ép dưa hấu',                 30000, 2),
  (13, 17, 'Trà dâu tằm',                     38000, 1),
  (13, 30, 'Thạch trái cây / Pudding trứng',  10000, 1);

-- Hồ sơ ứng tuyển mẫu
INSERT INTO job_applications (code, full_name, phone, email, position_id, experience, shift, note) VALUES
  ('CV-DEMO01', 'Quốc Bảo', '0912345678', 'bao@example.com', 1, 'Dưới 1 năm', 'Bán thời gian (ca tối)', 'Sinh viên năm 2, muốn làm thêm.');

INSERT INTO contact_messages (full_name, email, phone, message) VALUES
  ('Thu Hà', 'ha@example.com', '0987654321', 'Quán có nhận đặt số lượng lớn cho văn phòng không?');

-- Đánh giá thức uống mẫu
INSERT INTO product_reviews (product_id, user_id, author_name, rating, comment) VALUES
  (1,  2,    'Minh Anh',    5, 'Cà phê phin đậm đà, thơm nồng mùi rang mộc. Uống buổi sáng rất tỉnh táo!'),
  (1,  NULL, 'Quốc Bảo',    4, 'Vị đắng thanh, không bị gắt, giao hàng nhanh còn nguyên đá.'),
  (2,  2,    'Minh Anh',    5, 'Cà phê sữa đá béo vừa, không quá ngọt, chuẩn gu sinh viên VKU.'),
  (4,  NULL, 'Thảo Vy',     5, 'Lớp kem muối mặn béo siêu cuốn, hòa với cà phê đậm vị uống ghiền luôn!'),
  (8,  2,    'Minh Anh',    5, 'Trân châu đen nấu mới nên rất mềm dẻo, trà thơm rõ vị chứ không bị ngọt gắt.'),
  (8,  NULL, 'Gia Huy',     5, 'Món tủ mỗi chiều tan học, đặt đá riêng uống tới cuối vẫn đậm đà.'),
  (13, NULL, 'Ngọc Hân',    5, 'Sữa tươi thơm kết hợp trân châu đường đen nóng hổi, ngon xuất sắc.'),
  (15, 2,    'Minh Anh',    5, 'Trà đào cam sả thanh mát, miếng đào giòn ngọt, rất hợp ngày nắng Đà Nẵng.'),
  (26, NULL, 'Phương Linh', 4, 'Sinh tố bơ sánh mịn, béo tự nhiên, ly đầy đặn xứng đáng giá tiền.');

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
