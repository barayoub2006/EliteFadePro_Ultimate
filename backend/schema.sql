-- EliteFade Pro Ultimate — 7-Table Relational SQL Schema (All 70 Features Active)

CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  member_code VARCHAR(20) UNIQUE NOT NULL,
  full_name VARCHAR(120) NOT NULL,
  phone VARCHAR(30) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role VARCHAR(20) NOT NULL DEFAULT 'client',
  stamps INTEGER NOT NULL DEFAULT 0,
  total_cuts INTEGER NOT NULL DEFAULT 0,
  rewards_used INTEGER NOT NULL DEFAULT 0,
  loyalty_points INTEGER NOT NULL DEFAULT 0,
  referral_code VARCHAR(20) UNIQUE,
  referred_by VARCHAR(20),
  fcm_push_token TEXT,
  last_cut_status VARCHAR(40) NOT NULL DEFAULT 'pending_visit',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS barbers (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name VARCHAR(100) NOT NULL,
  specialty VARCHAR(120) NOT NULL,
  rating REAL NOT NULL DEFAULT 5.0,
  active INTEGER NOT NULL DEFAULT 1
);

CREATE TABLE IF NOT EXISTS services (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name VARCHAR(120) NOT NULL,
  price_dzd INTEGER NOT NULL,
  duration_min INTEGER NOT NULL DEFAULT 30,
  active INTEGER NOT NULL DEFAULT 1
);

CREATE TABLE IF NOT EXISTS bookings (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ticket_code VARCHAR(30) UNIQUE NOT NULL,
  user_id INTEGER NOT NULL,
  barber_id INTEGER NOT NULL DEFAULT 1,
  service_id INTEGER NOT NULL,
  seat_number INTEGER NOT NULL DEFAULT 1,
  booking_date DATE NOT NULL,
  booking_time VARCHAR(10) NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'pending',
  admin_note VARCHAR(255) DEFAULT '',
  rating INTEGER DEFAULT 0,
  review_comment TEXT DEFAULT '',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (barber_id) REFERENCES barbers(id),
  FOREIGN KEY (service_id) REFERENCES services(id)
);

CREATE TABLE IF NOT EXISTS lookbook (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title VARCHAR(120) NOT NULL,
  category VARCHAR(60) NOT NULL,
  price_dzd INTEGER NOT NULL,
  service_id INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS notifications_log (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  channel VARCHAR(30) NOT NULL,
  message TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS salon_settings (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  salon_name VARCHAR(120) NOT NULL,
  location_label VARCHAR(160) NOT NULL,
  google_maps_url TEXT NOT NULL,
  whatsapp_phone VARCHAR(30) NOT NULL,
  max_stamps INTEGER NOT NULL DEFAULT 5,
  total_seats INTEGER NOT NULL DEFAULT 3,
  reward_title VARCHAR(160) NOT NULL,
  cloud_api_url TEXT DEFAULT 'https://elitefade-pro-api.onrender.com'
);

INSERT OR IGNORE INTO salon_settings (id, salon_name, location_label, google_maps_url, whatsapp_phone, max_stamps, total_seats, reward_title)
VALUES (1, 'EliteFade Pro Barber Lounge', 'Constantine • Belle Vue', 'https://www.google.com/maps/search/?api=1&query=36.3650,6.6147', '213550000000', 5, 3, 'حلاقة VIP مجانية + عناية باللحية');

INSERT OR IGNORE INTO barbers (id, name, specialty, rating) VALUES
  (1, 'Ayoub Master Barber', 'Zero Skin Fade & Razor Lineup', 4.9),
  (2, 'Rami Stylist', 'Classic Scissor Cut & Beard Sculpting', 4.8),
  (3, 'Walid Grooming', 'VIP Facial & Hot Towel Care', 4.7);

INSERT OR IGNORE INTO users (id, member_code, full_name, phone, password_hash, role, stamps, total_cuts, loyalty_points, referral_code, last_cut_status)
VALUES
  (1, 'ADMIN-01', 'Ayoub Barber (Admin)', '0550000000', 'admin1234', 'admin', 0, 0, 0, 'ADMINREF', 'admin'),
  (2, 'EF-1001', 'أيوب بارور', '0550123456', '1234', 'client', 2, 7, 350, 'REF-AYOUB', 'pending_visit');

INSERT OR IGNORE INTO services (id, name, price_dzd, duration_min) VALUES
  (1, 'Zero Skin Fade + Beard', 1500, 40),
  (2, 'Classic Haircut & Styling', 1000, 25),
  (3, 'Beard Trim & Hot Towel', 700, 20),
  (4, 'VIP Facial + Full Cut', 2200, 50);
