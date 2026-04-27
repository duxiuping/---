CREATE DATABASE IF NOT EXISTS micro_mall DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE micro_mall;

DROP TABLE IF EXISTS cart_items;
DROP TABLE IF EXISTS messages;
DROP TABLE IF EXISTS banners;
DROP TABLE IF EXISTS products;
DROP TABLE IF EXISTS categories;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  username VARCHAR(50) NOT NULL UNIQUE,
  password VARCHAR(100) NOT NULL,
  role VARCHAR(20) NOT NULL DEFAULT 'customer',
  avatar_url TEXT NULL,
  bio VARCHAR(255) DEFAULT '',
  phone VARCHAR(30) DEFAULT '',
  address VARCHAR(255) DEFAULT '',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE categories (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(50) NOT NULL,
  category_level INT NOT NULL DEFAULT 1,
  code VARCHAR(50) NOT NULL,
  icon_name VARCHAR(50) NOT NULL,
  icon_color VARCHAR(20) NOT NULL DEFAULT '#1677d2',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE products (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  category_id INT NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  original_price DECIMAL(10, 2) DEFAULT 0,
  stock INT NOT NULL DEFAULT 0,
  freight DECIMAL(10, 2) DEFAULT 0,
  cover TEXT NULL,
  album LONGTEXT NULL,
  intro VARCHAR(255) DEFAULT '',
  specs LONGTEXT NULL,
  sales_count INT DEFAULT 0,
  theme_color VARCHAR(20) DEFAULT '#1677d2',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_products_category FOREIGN KEY (category_id) REFERENCES categories(id)
);

CREATE TABLE banners (
  id INT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(100) NOT NULL,
  subtitle VARCHAR(100) DEFAULT '',
  image_url TEXT NULL,
  theme_color VARCHAR(20) DEFAULT '#1677d2',
  sort_order INT DEFAULT 1
);

CREATE TABLE messages (
  id INT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(100) NOT NULL,
  subtitle VARCHAR(255) DEFAULT '',
  type VARCHAR(50) DEFAULT '消息群组',
  unread_count INT DEFAULT 0,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE cart_items (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  product_id INT NOT NULL,
  quantity INT NOT NULL DEFAULT 1,
  checked TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_cart_user FOREIGN KEY (user_id) REFERENCES users(id),
  CONSTRAINT fk_cart_product FOREIGN KEY (product_id) REFERENCES products(id)
);

INSERT INTO users (username, password, role, bio, phone, address) VALUES
('admin', '123456', 'admin', '商城管理员', '18800001111', '上海市静安区后台管理中心'),
('user', '123456', 'customer', '热爱品质生活的商城用户', '13900002222', '上海市浦东新区微商城花园 8 号');

INSERT INTO categories (name, category_level, code, icon_name, icon_color) VALUES
('今日爆款', 1, 'hot-sale', 'fire-o', '#1ec997'),
('好物分享', 1, 'sharing', 'gift-o', '#ff5b6b'),
('推荐购买', 1, 'recommend', 'cart-circle-o', '#4782ff'),
('购物心得', 1, 'notes', 'comment-circle-o', '#29b6f6'),
('直播专区', 1, 'live', 'play-circle-o', '#ff6d1a'),
('签到中心', 1, 'sign-in', 'calendar-o', '#ff8f1f'),
('值得购买', 1, 'worth-buying', 'like-o', '#4f8cff'),
('每日优惠', 1, 'discount', 'coupon-o', '#54c060'),
('充值中心', 1, 'recharge', 'balance-pay', '#9560ff'),
('我的客服', 1, 'service', 'service-o', '#ffbf3f');

INSERT INTO products (name, category_id, price, original_price, stock, freight, intro, specs, sales_count, theme_color) VALUES
('懒人小沙发', 1, 128.00, 168.00, 60, 12.00, '轻松看书、社交、办公的舒适休闲沙发。', '["柔软面料","可拆洗外套","支持客厅/卧室使用"]', 98, '#d1845d'),
('减压弹力球', 2, 89.00, 99.00, 80, 8.00, '训练专注力和运动协调能力的家庭玩具。', '["防滑表层","高回弹材质","室内户外通用"]', 76, '#f1883a'),
('简约一字发夹', 3, 12.80, 16.80, 200, 5.00, '日常百搭小饰品，通勤与约会都适用。', '["轻量金属","防滑设计","四季百搭"]', 65, '#caa16a'),
('毛绒小兔耳朵发夹', 3, 9.90, 15.90, 188, 5.00, '甜美可爱的兔耳造型发夹，适合学生党。', '["毛绒材质","高弹夹口","适合长短发"]', 58, '#e7b2c5'),
('蚕丝被正品蚕丝', 4, 299.00, 359.00, 45, 18.00, '一级蚕丝被，轻盈透气，四季可盖。', '["一级桑蚕丝","透气柔软","支持机洗"]', 142, '#c7b58f'),
('儿童摇摇马', 5, 88.00, 98.00, 32, 10.00, '圆润防侧翻设计，宝宝放心玩耍。', '["环保塑料","加宽底盘","圆角防撞"]', 120, '#9ac58c'),
('儿童积木拼装玩具', 6, 199.00, 205.00, 40, 10.00, '大颗粒积木，安全耐玩，亲子互动首选。', '["大颗粒","安全材质","启蒙益智"]', 109, '#4f6fc4'),
('扭扭车 1-3 岁', 7, 89.00, 99.00, 58, 8.00, '儿童扭扭车，万向轮防侧翻，室内外都好玩。', '["静音轮","加宽座椅","防侧翻"]', 101, '#91c59d');

INSERT INTO banners (title, subtitle, theme_color, sort_order) VALUES
('安心呵护', '安全成长 用品质说话', '#7a39ff', 1),
('每周上新', '精选家居和童趣好物', '#1677d2', 2),
('春季热卖', '人气推荐一站购齐', '#ff7a45', 3);

INSERT INTO messages (title, subtitle, type, unread_count) VALUES
('店铺消息', '你关注的家居专场今晚 20:00 准时开播，记得进场领取优惠券。', '店铺消息', 6),
('订阅号消息', '新品上架提醒：本周 4 款好物已进入每周上新专区。', '订阅号', 3),
('客服会话', '关于发货时间与售后服务的会话已更新。', '客服消息', 2),
('活动公告', '签到中心连续打卡可领取满减红包。', '活动公告', 1);

INSERT INTO cart_items (user_id, product_id, quantity, checked) VALUES
(2, 1, 1, 1),
(2, 6, 2, 1);

