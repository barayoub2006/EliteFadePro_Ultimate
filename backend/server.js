const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '..')));

const db = new sqlite3.Database(path.join(__dirname, 'elitefade_ultimate.db'));
db.exec(fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8'));

app.post('/api/auth/login', (req, res) => {
  const { phone, password } = req.body;
  db.get('SELECT * FROM users WHERE phone = ? AND password_hash = ?', [phone, password], (err, user) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!user) return res.status(401).json({ error: 'بيانات الدخول غير صحيحة' });
    res.json({ user });
  });
});

app.post('/api/auth/signup', (req, res) => {
  const { full_name, phone, password, referred_by } = req.body;
  const code = 'EF-' + Math.floor(1000 + Math.random() * 9000);
  const ref = 'REF-' + Math.floor(1000 + Math.random() * 9000);
  db.run(
    'INSERT INTO users (member_code, full_name, phone, password_hash, role, stamps, total_cuts, loyalty_points, referral_code, referred_by, last_cut_status) VALUES (?, ?, ?, ?, "client", 0, 0, 0, ?, ?, "pending_visit")',
    [code, full_name, phone, password, ref, referred_by || null],
    function (err) {
      if (err) return res.status(400).json({ error: 'رقم الهاتف مسجل مسبقاً' });
      db.get('SELECT * FROM users WHERE id = ?', [this.lastID], (e, user) => res.json({ user }));
    }
  );
});

app.get('/api/reports/revenue.csv', (req, res) => {
  db.all(
    `SELECT b.ticket_code, u.full_name, u.phone, s.name AS service, s.price_dzd, b.booking_date, b.booking_time, b.seat_number, b.status
     FROM bookings b JOIN users u ON b.user_id = u.id JOIN services s ON b.service_id = s.id`,
    (err, rows) => {
      const header = 'Ticket,Client,Phone,Service,Price_DZD,Date,Time,Seat,Status\n';
      const csv = header + (rows || []).map(r => `${r.ticket_code},"${r.full_name}",${r.phone},"${r.service}",${r.price_dzd},${r.booking_date},${r.booking_time},${r.seat_number},${r.status}`).join('\n');
      res.setHeader('Content-Type', 'text/csv; charset=utf-8');
      res.setHeader('Content-Disposition', 'attachment; filename="EliteFade-Revenue-Report.csv"');
      res.send('\uFEFF' + csv);
    }
  );
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('EliteFade Pro Ultimate Server running on port', PORT));
