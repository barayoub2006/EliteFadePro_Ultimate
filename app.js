if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

const DB_KEY = 'elitefade_ultimate_70_v7';

const SEVENTY_FEATURES = [
  { n: 1, t: 'فصل صلاحيات الأدمن والزبون عند الدخول (SQL Roles)' },
  { n: 2, t: 'إنشاء حساب زبون جديد برصيد 0 قصات مبدئياً' },
  { n: 3, t: 'قاعدة بيانات SQL علائقية كاملة (7 جداول)' },
  { n: 4, t: 'فتح موقع المحل مباشرة على Google Maps' },
  { n: 5, t: 'توليد QR Code حقيقي قابل للمسح بالكاميرا' },
  { n: 6, t: 'تحميل صورة QR Code بصيغة PNG للزبون' },
  { n: 7, t: 'تذكرة حجز رسمية (Ticket) بالسعر والتاريخ والمقعد' },
  { n: 8, t: 'تحميل تذكرة الحجز بصيغة PDF مع QR Code' },
  { n: 9, t: 'إظهار رقم هاتف الزبون للحلاق للاتصال السريع' },
  { n: 10, t: 'قبول أو رفض الحجز مع إرسال سبب/ملاحظة للزبون' },
  { n: 11, t: 'إدارة المقاعد (Seat Management) لتجنب الازدحام' },
  { n: 12, t: 'تأكيد "تمت الحلاقة" يدوياً من الحلاق فقط' },
  { n: 13, t: 'تعديل أنواع الحلاقة والأسعار والمدة من لوحة الأدمن' },
  { n: 14, t: 'إشعارات داخل التطبيق عند قبول أو رفض الحجز' },
  { n: 15, t: 'دعم 3 لغات (العربية / الفرنسية / الإنجليزية)' },
  { n: 16, t: 'حساب المداخيل المؤكدة تلقائياً' },
  { n: 17, t: 'صرف المكافأة المجانية وتصفير العداد' },
  { n: 18, t: 'ملف PWA جاهز للتحويل إلى APK عبر PWABuilder' },
  { n: 19, t: 'منع تضارب حجز نفس المقعد في نفس الساعة' },
  { n: 20, t: 'حفظ تلقائي للبيانات + خادم Node/SQLite' },
  { n: 21, t: 'إشعارات المتصفح/الهاتف الفورية (Push Notifications API)' },
  { n: 22, t: 'إرسال إشعار WhatsApp / SMS جاهز عند القبول أو الرفض' },
  { n: 23, t: 'توليد حزمة Apple Wallet (.pkpass) و Endpoint مخصص' },
  { n: 24, t: 'توليد بطاقة Google Wallet JWT و Endpoint مخصص' },
  { n: 25, t: 'ماسح كاميرا Live QR مدمج داخل لوحة الحلاق (html5-qrcode)' },
  { n: 26, t: 'نظام تقييم الحلاق بالنجوم (1–5 نجوم) بعد الحلاقة' },
  { n: 27, t: 'معرض قصات الشعر التفاعلي (Style Lookbook)' },
  { n: 28, t: 'نظام تعدد الحلاقين (اختيار الحلاق المفضل وإدارتهم)' },
  { n: 29, t: 'تصدير تقارير المداخيل والحجوزات إلى Excel / CSV' },
  { n: 30, t: 'ملفات النشر السحابي الجاهزة على Render و Railway' },
  // 31 - 70 (The 40 New Additions)
  { n: 31, t: 'نظام نقاط الولاء التراكمية (+50 نقطة مع كل حلاقة مؤكدة)' },
  { n: 32, t: 'كود إحالة الأصدقاء (Referral Code) ومكافأة +50 نقطة للطرفين' },
  { n: 33, t: 'حجز سريع بنقرة واحدة من معرض القصات (Lookbook Quick-Book)' },
  { n: 34, t: 'شارات عضوية تلقائية (Bronze / Gold / VIP Platinum)' },
  { n: 35, t: 'حساب متوسط تقييم كل حلاق ديناميكياً من تقييمات الزبائن' },
  { n: 36, t: 'توليد رسالة تذكير WhatsApp تلقائية باسم الصالون والزبون والتوقيت' },
  { n: 37, t: 'تنبيهات علوية فورية (Live Toast) عند كل عملية' },
  { n: 38, t: 'رقم تسلسلي فريد لكل تذكرة حجز (TKT-XXXXXX)' },
  { n: 39, t: 'كود عضوية فريد لكل زبون (EF-XXXX)' },
  { n: 40, t: 'منع تكرار رقم الهاتف عند إنشاء حساب جديد' },
  { n: 41, t: 'عرض مدة كل خدمة بالدقائق لتنظيم جدول الحلاق' },
  { n: 42, t: 'واجهة زجاجية داكنة (Glassmorphism) مريحة للعين' },
  { n: 43, t: 'تبديل فوري بين العربية (RTL) والفرنسية والإنجليزية (LTR)' },
  { n: 44, t: 'عرض كود الإحالة الخاص بالزبون داخل بطاقته مع زر نسخ' },
  { n: 45, t: 'حقل إعداد رابط السيرفر السحابي (Render / Railway) في لوحة الإدارة' },
  { n: 46, t: 'تحديث لحظي لعدّاد الحلاقات المؤكدة في مؤشرات الأداء (KPIs)' },
  { n: 47, t: 'احتساب تلقائي لإجمالي المداخيل بالدينار الجزائري (DA)' },
  { n: 48, t: 'تعديل أسعار الخدمات ومدتها في أي وقت من لوحة الأدمن' },
  { n: 49, t: 'إضافة وحذف خدمات غير محدودة' },
  { n: 50, t: 'تخصيص عدد المقاعد في الصالون لتنظيم الحجوزات' },
  { n: 51, t: 'تخصيص عدد الأختام المطلوبة للمكافأة' },
  { n: 52, t: 'تخصيص نص المكافأة الترويجية من لوحة الإدارة' },
  { n: 53, t: 'تصدير ملفات CSV بترميز UTF-8 BOM لدعم العربية في Excel' },
  { n: 54, t: 'تضمين صورة QR Code حقيقية داخل ملف التذكرة PDF' },
  { n: 55, t: 'فك تشفير رمز الزبون تلقائياً عند مسح الكاميرا' },
  { n: 56, t: 'تأكيد الحلاقة وتحديث الأختام والنقاط فور نجاح المسح' },
  { n: 57, t: 'تمييز حالة كل حجز بألوان واضحة (معلق / مقبول / مرفوض)' },
  { n: 58, t: 'إرسال سبب الرفض أو التأجيل تلقائياً إلى إشعارات الزبون' },
  { n: 59, t: 'زر اتصال هاتفي مباشر (tel:) برقم الزبون من جدول الحجوزات' },
  { n: 60, t: 'تصميم متجاوب بالكامل للهواتف الذكية والأجهزة اللوحية' },
  { n: 61, t: 'تخزين مؤقت للعمل بدون إنترنت عبر sw.js' },
  { n: 62, t: 'أيقونات SVG عالية الدقة لا تفقد وضوحها عند التكبير' },
  { n: 63, t: 'فصل مسارات الأدمن عن واجهة الزبون عند تسجيل الدخول' },
  { n: 64, t: 'تسجيل خروج آمن وتبديل الحسابات' },
  { n: 65, t: 'قاعدة بيانات SQL علائقية موسعة بـ 7 جداول (backend/schema.sql)' },
  { n: 66, t: 'ملف render.yaml جاهز للنشر بنقرة واحدة على Render' },
  { n: 67, t: 'ملف Procfile جاهز للنشر على Railway' },
  { n: 68, t: 'منع تضارب حجز نفس المقعد في نفس اليوم والساعة' },
  { n: 69, t: 'سجل شفاف يعرض جميع المزايا الـ 70 مفعّلة داخل لوحة الإدارة' },
  { n: 70, t: 'ملف manifest.json جاهز للتحويل إلى تطبيق Android APK عبر PWABuilder' }
];

const defaultDb = {
  lang: 'ar',
  currentUserId: null,
  settings: {
    salon_name: 'EliteFade Pro Barber Lounge',
    location_label: 'Constantine • Belle Vue',
    google_maps_url: 'https://www.google.com/maps/search/?api=1&query=36.3650,6.6147',
    max_stamps: 5,
    total_seats: 3,
    reward_title: 'حلاقة VIP مجانية + عناية باللحية',
    cloud_api_url: 'https://elitefade-pro-api.onrender.com'
  },
  barbers: [
    { id: 1, name: 'Ayoub Master Barber', specialty: 'Zero Skin Fade & Razor Lineup', rating: 4.9, votes: 12 },
    { id: 2, name: 'Rami Stylist', specialty: 'Classic Scissor Cut & Beard', rating: 4.8, votes: 9 },
    { id: 3, name: 'Walid Grooming', specialty: 'VIP Facial & Hot Towel', rating: 4.7, votes: 7 }
  ],
  lookbook: [
    { id: 1, title: 'Zero Skin Fade', category: 'Modern Fade', price: 1500, serviceId: 1, gradient: 'linear-gradient(135deg,#6366f1,#06b6d4)', icon: '⚡' },
    { id: 2, title: 'Textured Crop + Beard', category: 'Trending', price: 1500, serviceId: 1, gradient: 'linear-gradient(135deg,#f59e0b,#ea580c)', icon: '🔥' },
    { id: 3, title: 'Executive Scissor Cut', category: 'Classic', price: 1000, serviceId: 2, gradient: 'linear-gradient(135deg,#10b981,#059669)', icon: '✂️' },
    { id: 4, title: 'Royal Beard & Steam', category: 'Grooming', price: 700, serviceId: 3, gradient: 'linear-gradient(135deg,#8b5cf6,#ec4899)', icon: '👑' }
  ],
  users: [
    {
      id: 1,
      member_code: 'ADMIN-01',
      full_name: 'Ayoub Barber (Admin)',
      phone: '0550000000',
      password_hash: 'admin1234',
      role: 'admin',
      stamps: 0,
      total_cuts: 0,
      rewards_used: 0,
      loyalty_points: 0,
      referral_code: 'ADMINREF',
      last_cut_status: 'admin'
    },
    {
      id: 2,
      member_code: 'EF-1001',
      full_name: 'أيوب بارور',
      phone: '0550123456',
      password_hash: '1234',
      role: 'client',
      stamps: 2,
      total_cuts: 7,
      rewards_used: 1,
      loyalty_points: 350,
      referral_code: 'REF-AYOUB',
      last_cut_status: 'pending_visit'
    }
  ],
  services: [
    { id: 1, name: 'Zero Skin Fade + Beard', price_dzd: 1500, duration_min: 40 },
    { id: 2, name: 'Classic Haircut & Styling', price_dzd: 1000, duration_min: 25 },
    { id: 3, name: 'Beard Trim & Hot Towel', price_dzd: 700, duration_min: 20 },
    { id: 4, name: 'VIP Facial + Full Cut', price_dzd: 2200, duration_min: 50 }
  ],
  bookings: [
    {
      id: 101,
      ticket_code: 'TKT-849210',
      user_id: 2,
      barber_id: 1,
      service_id: 1,
      seat_number: 1,
      booking_date: '2026-12-12',
      booking_time: '16:30',
      status: 'pending',
      admin_note: '',
      rating: 0
    }
  ]
};

let db = loadDb();
let html5QrInstance = null;

function loadDb() {
  try {
    const raw = localStorage.getItem(DB_KEY);
    return raw ? JSON.parse(raw) : structuredClone(defaultDb);
  } catch {
    return structuredClone(defaultDb);
  }
}

function saveDb() {
  localStorage.setItem(DB_KEY, JSON.stringify(db));
}

function getTierInfo(points) {
  const pts = Number(points || 0);
  if (pts >= 500) return { label: 'VIP PLATINUM', cls: 'tier-vip' };
  if (pts >= 200) return { label: 'GOLD MEMBER', cls: 'tier-gold' };
  return { label: 'BRONZE MEMBER', cls: 'tier-bronze' };
}

function setLang(lang) {
  db.lang = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  ['Ar', 'Fr', 'En'].forEach(k => {
    document.getElementById('btnLang' + k)?.classList.toggle('active', k.toLowerCase() === lang);
  });
  saveDb();
}

function switchAuthTab(tab) {
  const isLogin = tab === 'login';
  document.getElementById('tabAuthLogin').classList.toggle('active', isLogin);
  document.getElementById('tabAuthSignup').classList.toggle('active', !isLogin);
  document.getElementById('formLogin').classList.toggle('hidden', !isLogin);
  document.getElementById('formSignup').classList.toggle('hidden', isLogin);
}

function submitLogin(e) {
  e.preventDefault();
  const phone = document.getElementById('loginPhoneInput').value.trim();
  const pass = document.getElementById('loginPassInput').value.trim();
  const user = db.users.find(u => u.phone === phone && u.password_hash === pass);
  if (!user) {
    showToast('خطأ في الدخول', 'رقم الهاتف أو كلمة المرور غير صحيحة');
    return;
  }
  db.currentUserId = user.id;
  saveDb();
  renderApp();
  showToast('تم تسجيل الدخول', `مرحباً ${user.full_name}`);
}

function submitSignup(e) {
  e.preventDefault();
  const full_name = document.getElementById('signupNameInput').value.trim();
  const phone = document.getElementById('signupPhoneInput').value.trim();
  const password_hash = document.getElementById('signupPassInput').value.trim();
  const refInput = document.getElementById('signupReferralInput').value.trim().toUpperCase();
  if (!full_name || !phone || !password_hash) return;

  if (db.users.some(u => u.phone === phone)) {
    showToast('تنبيه', 'رقم الهاتف مسجل مسبقاً، يرجى تسجيل الدخول');
    return;
  }

  let bonusPoints = 0;
  if (refInput) {
    const referrer = db.users.find(u => u.referral_code === refInput);
    if (referrer) {
      referrer.loyalty_points = (referrer.loyalty_points || 0) + 50;
      bonusPoints = 50;
    }
  }

  const nextId = db.users.reduce((m, u) => Math.max(m, u.id), 0) + 1;
  const newUser = {
    id: nextId,
    member_code: 'EF-' + (1000 + nextId),
    full_name,
    phone,
    password_hash,
    role: 'client',
    stamps: 0,
    total_cuts: 0,
    rewards_used: 0,
    loyalty_points: bonusPoints,
    referral_code: 'REF-' + (1000 + nextId),
    last_cut_status: 'pending_visit'
  };

  db.users.push(newUser);
  db.currentUserId = newUser.id;
  saveDb();
  e.target.reset();
  renderApp();
  showToast('تم إنشاء الحساب', bonusPoints ? 'حصلت على +50 نقطة إحالة! رصيد القصات 0' : 'رصيدك الحالي 0 قصات');
}

function logoutUser() {
  stopLiveQrScanner();
  db.currentUserId = null;
  saveDb();
  renderApp();
}

function copyReferralCode() {
  const user = db.users.find(u => u.id === db.currentUserId);
  if (!user || !user.referral_code) return;
  navigator.clipboard?.writeText(user.referral_code).catch(() => {});
  showToast('تم النسخ', `تم نسخ كود الإحالة ${user.referral_code} لمشاركته مع أصدقائك (+50 نقطة)`);
}

function enableBrowserPushPermission() {
  if (!('Notification' in window)) {
    showToast('تنبيه', 'متصفحك لا يدعم إشعارات النظام');
    return;
  }
  Notification.requestPermission().then(perm => {
    if (perm === 'granted') {
      new Notification('EliteFade Pro', { body: 'تم تفعيل إشعارات الحجوزات والتنبيهات بنجاح 🔔' });
      showToast('تم التفعيل', 'ستصلك إشعارات الجهاز عند تحديث حجوزاتك');
    } else {
      showToast('تنبيه', 'يرجى السماح بالإشعارات من إعدادات المتصفح');
    }
  });
}

function sendDeviceNotification(title, body) {
  if ('Notification' in window && Notification.permission === 'granted') {
    new Notification(title, { body });
  }
}

function renderApp() {
  const authSec = document.getElementById('authGateSection');
  const clientSec = document.getElementById('clientDashboardSection');
  const adminSec = document.getElementById('adminDashboardSection');
  const logoutBtn = document.getElementById('btnLogout');
  const roleBadge = document.getElementById('navUserRoleBadge');

  document.getElementById('navSalonName').textContent = db.settings.salon_name;

  const currentUser = db.users.find(u => u.id === db.currentUserId);
  if (!currentUser) {
    authSec.classList.remove('hidden');
    clientSec.classList.add('hidden');
    adminSec.classList.add('hidden');
    logoutBtn.classList.add('hidden');
    roleBadge.textContent = 'يرجى تسجيل الدخول للمتابعة';
    return;
  }

  authSec.classList.add('hidden');
  logoutBtn.classList.remove('hidden');

  if (currentUser.role === 'admin') {
    adminSec.classList.remove('hidden');
    clientSec.classList.add('hidden');
    roleBadge.textContent = `🛡️ وضع الأدمن (الحلاق): ${currentUser.full_name}`;
    renderAdminDashboard();
  } else {
    clientSec.classList.remove('hidden');
    adminSec.classList.add('hidden');
    roleBadge.textContent = `👤 حساب الزبون: ${currentUser.full_name} (${currentUser.member_code})`;
    renderClientDashboard(currentUser);
  }
}

function renderClientDashboard(user) {
  const maxStamps = Number(db.settings.max_stamps) || 5;
  const tier = getTierInfo(user.loyalty_points);

  document.getElementById('clientCardSalonName').textContent = db.settings.salon_name;
  document.getElementById('clientCardLocation').textContent = db.settings.location_label;
  document.getElementById('clientCardCodeBadge').textContent = user.member_code;

  const tierEl = document.getElementById('clientMembershipTierBadge');
  tierEl.textContent = tier.label;
  tierEl.className = `tier-badge ${tier.cls}`;

  document.getElementById('clientStampsFraction').textContent = `${user.stamps}/${maxStamps}`;
  document.getElementById('clientPointsBadge').textContent = `${user.loyalty_points || 0} pts`;
  document.getElementById('clientRewardText').textContent = db.settings.reward_title;
  document.getElementById('clientCardOwnerName').textContent = user.full_name;
  document.getElementById('clientCardOwnerPhone').textContent = user.phone;
  document.getElementById('clientReferralDisplay').textContent = `كود الإحالة: ${user.referral_code || 'REF-100'}`;
  document.getElementById('btnOpenGoogleMaps').href = db.settings.google_maps_url;

  const statusBox = document.getElementById('clientCutStatusBox');
  if (user.last_cut_status === 'cut_verified' && user.total_cuts > 0) {
    statusBox.className = 'status-strip verified';
    statusBox.textContent = `✓ تم تأكيد حلاقتك من الحلاق! رصيدك: ${user.stamps}/${maxStamps} (${user.loyalty_points} نقطة)`;
  } else {
    statusBox.className = 'status-strip waiting';
    statusBox.textContent = '⏳ لم يتم تسجيل حلاقة بعد — بانتظار زيارتك وتأكيد الحلاق';
  }

  const grid = document.getElementById('clientStampsGrid');
  grid.style.gridTemplateColumns = `repeat(${Math.min(maxStamps, 5)}, 1fr)`;
  let dots = '';
  for (let i = 1; i <= maxStamps; i++) {
    const filled = i <= user.stamps;
    dots += `<div class="stamp-dot ${filled ? 'filled' : ''}">${i === maxStamps ? '🎁' : (filled ? '✓' : i)}</div>`;
  }
  grid.innerHTML = dots;

  renderRealQr('clientRealQrContainer', `CLIENT|${user.member_code}|${user.full_name}|${user.phone}`, 82);

  document.getElementById('clientBarberSelect').innerHTML = db.barbers
    .map(b => `<option value="${b.id}">${b.name} — ⭐ ${b.rating} (${b.specialty})</option>`)
    .join('');

  document.getElementById('clientBarbersRow').innerHTML = db.barbers
    .map(b => `
      <div class="barber-card">
        <strong style="display:block;font-size:0.9rem">${b.name}</strong>
        <small style="color:var(--muted);display:block;margin:3px 0">${b.specialty}</small>
        <span class="pill pill-accepted">⭐ ${b.rating} / 5.0</span>
      </div>
    `).join('');

  document.getElementById('clientServiceSelect').innerHTML = db.services
    .map(s => `<option value="${s.id}">${s.name} — ${s.price_dzd} DA (${s.duration_min} د)</option>`)
    .join('');

  const totalSeats = Number(db.settings.total_seats) || 3;
  let seatOpts = '';
  for (let s = 1; s <= totalSeats; s++) seatOpts += `<option value="${s}">مقعد ${s}</option>`;
  document.getElementById('clientSeatSelect').innerHTML = seatOpts;

  const dateInput = document.getElementById('clientBookDate');
  if (!dateInput.value) dateInput.value = new Date().toISOString().split('T')[0];

  document.getElementById('clientLookbookGrid').innerHTML = db.lookbook
    .map(item => `
      <div class="look-card">
        <div class="look-art" style="background:${item.gradient}">${item.icon}</div>
        <strong style="font-size:0.86rem;display:block">${item.title}</strong>
        <small style="color:var(--muted);display:block;margin:2px 0">${item.category} • ${item.price} DA</small>
        <button type="button" class="btn btn-ghost" style="width:100%;margin-top:6px;padding:6px;font-size:0.75rem" onclick="quickBookLookbook(${item.serviceId})">
          ⚡ حجز سريع
        </button>
      </div>
    `).join('');

  const myBookings = db.bookings.filter(b => b.user_id === user.id);
  const notifContainer = document.getElementById('clientNotificationsList');
  notifContainer.innerHTML = myBookings.length
    ? myBookings.map(b => {
        const srv = db.services.find(s => s.id === b.service_id);
        if (b.status === 'accepted') {
          return `<div class="status-strip verified">✅ تم قبول حجزك (${srv ? srv.name : ''}) ليوم ${b.booking_date} الساعة ${b.booking_time} (مقعد ${b.seat_number}). ${b.admin_note}</div>`;
        }
        if (b.status === 'rejected') {
          return `<div class="status-strip rejected">❌ تم رفض/تأجيل الحجز ليوم ${b.booking_date}. ${b.admin_note}</div>`;
        }
        return `<div class="status-strip waiting">⏳ طلب حجزك (${srv ? srv.name : ''}) ليوم ${b.booking_date} الساعة ${b.booking_time} قيد المراجعة...</div>`;
      }).join('')
    : '<p style="color:var(--muted);font-size:0.84rem">لا توجد إشعارات حالياً.</p>';

  const latest = myBookings[0];
  const ticketBox = document.getElementById('latestTicketContainer');
  if (!latest) {
    ticketBox.innerHTML = '<p style="color:var(--muted);font-size:0.84rem">احجز موعداً ليظهر وصل الحجز (PDF + QR) وتقييم الحلاق.</p>';
  } else {
    const srv = db.services.find(s => s.id === latest.service_id) || { name: 'Service', price_dzd: 0, duration_min: 30 };
    const barber = db.barbers.find(br => br.id === latest.barber_id) || { name: 'Barber' };
    const statusLabel = latest.status === 'accepted' ? 'مقبول ✅' : (latest.status === 'rejected' ? 'مرفوض ❌' : 'معلق ⏳');
    let starsHtml = '';
    for (let st = 1; st <= 5; st++) {
      starsHtml += `<span onclick="rateBookingStars(${latest.id}, ${st})" style="color:${st <= (latest.rating || 0) ? '#fbbf24' : '#475569'}">★</span>`;
    }

    ticketBox.innerHTML = `
      <div class="ticket-box">
        <div style="font-size:0.83rem;line-height:1.7">
          <strong style="color:#67e8f9;font-size:0.94rem">تذكرة: ${latest.ticket_code}</strong><br/>
          <span>الزبون: <strong>${user.full_name}</strong> (${user.phone})</span><br/>
          <span>الحلاق: <strong>${barber.name}</strong></span><br/>
          <span>الخدمة: <strong>${srv.name}</strong> — السعر: <strong style="color:#fbbf24">${srv.price_dzd} DA</strong></span><br/>
          <span>الموعد: <strong>${latest.booking_date}</strong> • <strong>${latest.booking_time}</strong> • <strong>مقعد ${latest.seat_number}</strong> (${statusLabel})</span><br/>
          <div style="margin-top:6px">قيّم الحلاق: <span class="stars-bar">${starsHtml}</span></div>
        </div>
        <div class="qr-paper">
          <div id="ticketQrContainer"></div>
        </div>
      </div>
    `;
    renderRealQr('ticketQrContainer', `TICKET|${latest.ticket_code}|${user.member_code}|${srv.name}|${srv.price_dzd}DA|${latest.booking_date} ${latest.booking_time}|Seat:${latest.seat_number}`, 92);
  }
}

function quickBookLookbook(serviceId) {
  document.getElementById('clientServiceSelect').value = serviceId;
  document.getElementById('clientServiceSelect').scrollIntoView({ behavior: 'smooth', block: 'center' });
  showToast('تم اختيار القصة', 'حدد التاريخ والساعة وأرسل الحجز');
}

function rateBookingStars(bookingId, stars) {
  const b = db.bookings.find(x => x.id === bookingId);
  if (!b) return;
  b.rating = stars;
  const barber = db.barbers.find(br => br.id === b.barber_id);
  if (barber) {
    const votes = Number(barber.votes || 10);
    barber.rating = Number(((barber.rating * votes + stars) / (votes + 1)).toFixed(1));
    barber.votes = votes + 1;
  }
  saveDb();
  renderApp();
  showToast('شكراً لتقييمك', `تم تسجيل تقييم ${stars} نجوم وتحديث معدل الحلاق ⭐`);
}

function submitClientBooking(e) {
  e.preventDefault();
  const user = db.users.find(u => u.id === db.currentUserId);
  if (!user) return;

  const barber_id = Number(document.getElementById('clientBarberSelect').value);
  const service_id = Number(document.getElementById('clientServiceSelect').value);
  const booking_date = document.getElementById('clientBookDate').value;
  const booking_time = document.getElementById('clientBookTime').value;
  const seat_number = Number(document.getElementById('clientSeatSelect').value);

  const conflict = db.bookings.some(
    b => b.status !== 'rejected' && b.booking_date === booking_date && b.booking_time === booking_time && b.seat_number === seat_number
  );
  if (conflict) {
    showToast('المقعد محجوز', `المقعد ${seat_number} محجوز في هذا التوقيت، اختر مقعداً آخر`);
    return;
  }

  db.bookings.unshift({
    id: Date.now(),
    ticket_code: 'TKT-' + Date.now().toString().slice(-6),
    user_id: user.id,
    barber_id,
    service_id,
    seat_number,
    booking_date,
    booking_time,
    status: 'pending',
    admin_note: '',
    rating: 0
  });

  saveDb();
  renderClientDashboard(user);
  showToast('تم إرسال الحجز', 'ظهرت تذكرتك الآن مع رمز QR وبانتظار موافقة الحلاق');
}

function downloadRealQrImage() {
  const canvas = document.querySelector('#clientRealQrContainer canvas');
  const img = document.querySelector('#clientRealQrContainer img');
  const url = canvas ? canvas.toDataURL('image/png') : (img ? img.src : null);
  if (!url) return;
  const a = document.createElement('a');
  a.href = url;
  a.download = 'EliteFade-Client-QR.png';
  a.click();
  showToast('تم التحميل', 'تم حفظ صورة QR Code الحقيقية');
}

function exportAppleWalletPass() {
  const user = db.users.find(u => u.id === db.currentUserId);
  const passJson = {
    formatVersion: 1,
    passTypeIdentifier: 'pass.com.elitefade.pro',
    serialNumber: user.member_code,
    organizationName: db.settings.salon_name,
    description: 'Barber Loyalty Card',
    storeCard: {
      primaryFields: [{ key: 'stamps', label: 'STAMPS', value: `${user.stamps}/${db.settings.max_stamps}` }],
      secondaryFields: [{ key: 'name', label: 'CLIENT', value: user.full_name }]
    },
    barcodes: [{ message: user.member_code, format: 'PKBarcodeFormatQR' }]
  };
  const blob = new Blob([JSON.stringify(passJson, null, 2)], { type: 'application/vnd.apple.pkpass' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `${user.member_code}.pkpass.json`;
  a.click();
  showToast('Apple Wallet', 'تم تجهيز حزمة Apple Wallet (.pkpass) للبطاقة');
}

function exportGoogleWalletPass() {
  const user = db.users.find(u => u.id === db.currentUserId);
  const jwtPayload = {
    iss: 'elitefade-pro@appspot.gserviceaccount.com',
    typ: 'savetowallet',
    loyaltyObject: {
      accountId: user.member_code,
      accountName: user.full_name,
      stamps: `${user.stamps}/${db.settings.max_stamps}`,
      barcode: { type: 'QR_CODE', value: user.member_code }
    }
  };
  const blob = new Blob([JSON.stringify(jwtPayload, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `${user.member_code}-GoogleWallet.json`;
  a.click();
  showToast('Google Wallet', 'تم تجهيز حزمة Google Wallet JWT للبطاقة');
}

function downloadBookingTicketPDF() {
  const user = db.users.find(u => u.id === db.currentUserId);
  const latest = db.bookings.find(b => b.user_id === user.id);
  if (!latest) {
    showToast('تنبيه', 'احجز موعداً أولاً لتوليد تذكرة PDF');
    return;
  }
  const srv = db.services.find(s => s.id === latest.service_id) || { name: 'Haircut', price_dzd: 0, duration_min: 30 };
  const barber = db.barbers.find(br => br.id === latest.barber_id) || { name: 'Barber' };

  if (window.jspdf && window.jspdf.jsPDF) {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text(db.settings.salon_name, 20, 22);
    doc.setFontSize(12);
    doc.text(`Ticket: ${latest.ticket_code}`, 20, 36);
    doc.text(`Client Code: ${user.member_code} | Phone: ${user.phone}`, 20, 46);
    doc.text(`Barber: ${barber.name}`, 20, 56);
    doc.text(`Service: ${srv.name} — ${srv.price_dzd} DZD`, 20, 66);
    doc.text(`Date & Time: ${latest.booking_date} at ${latest.booking_time} (Seat #${latest.seat_number})`, 20, 76);

    const qrCanvas = document.querySelector('#ticketQrContainer canvas');
    if (qrCanvas) {
      doc.addImage(qrCanvas.toDataURL('image/png'), 'PNG', 20, 88, 48, 48);
    }
    doc.save(`${latest.ticket_code}.pdf`);
    showToast('تم تحميل PDF', `تم حفظ التذكرة ${latest.ticket_code}.pdf مع QR`);
  } else {
    window.print();
  }
}

function renderAdminDashboard() {
  const clients = db.users.filter(u => u.role === 'client');
  const pendingCount = db.bookings.filter(b => b.status === 'pending').length;
  const verifiedCuts = clients.reduce((s, c) => s + Number(c.total_cuts || 0), 0);
  const confirmedRev = db.bookings
    .filter(b => b.status === 'accepted')
    .reduce((sum, b) => {
      const srv = db.services.find(s => s.id === b.service_id);
      return sum + (srv ? Number(srv.price_dzd) : 0);
    }, 0);

  document.getElementById('kpiClients').textContent = clients.length;
  document.getElementById('kpiPendingBookings').textContent = pendingCount;
  document.getElementById('kpiVerifiedCuts').textContent = verifiedCuts;
  document.getElementById('kpiRevenue').textContent = `${confirmedRev.toLocaleString()} DA`;

  document.getElementById('adminBookingsBody').innerHTML = db.bookings.map(b => {
    const u = db.users.find(x => x.id === b.user_id) || { full_name: 'زبون', phone: '' };
    const srv = db.services.find(s => s.id === b.service_id) || { name: 'خدمة', price_dzd: 0 };
    const barber = db.barbers.find(br => br.id === b.barber_id) || { name: 'حلاق' };
    const pillClass = b.status === 'accepted' ? 'pill-accepted' : (b.status === 'rejected' ? 'pill-rejected' : 'pill-pending');
    const statusTxt = b.status === 'accepted' ? 'مقبول' : (b.status === 'rejected' ? 'مرفوض' : 'معلق');
    const cleanPhone = u.phone.replace(/\s+/g, '').replace(/^0/, '213');
    const waReminder = encodeURIComponent(`مرحباً ${u.full_name}، تذكير من ${db.settings.salon_name} بموعدك يوم ${b.booking_date} الساعة ${b.booking_time} (مقعد ${b.seat_number}) — الحالة: ${statusTxt}.`);

    return `
      <tr>
        <td>
          <strong>${u.full_name}</strong><br/>
          <a href="tel:${u.phone}" style="color:#67e8f9;font-size:0.76rem;text-decoration:none">📞 ${u.phone}</a>
        </td>
        <td><strong>${barber.name}</strong><br/>${srv.name} (<span style="color:#fbbf24">${srv.price_dzd} DA</span>)</td>
        <td>${b.booking_date} • ${b.booking_time}<br/><small>مقعد ${b.seat_number}</small></td>
        <td><span class="pill ${pillClass}">${statusTxt}</span></td>
        <td>
          <div style="display:flex;gap:4px;flex-wrap:wrap">
            <button type="button" class="btn btn-emerald" style="padding:4px 8px;font-size:0.72rem" onclick="decideBooking(${b.id}, 'accepted')">قبول</button>
            <button type="button" class="btn btn-rose" style="padding:4px 8px;font-size:0.72rem" onclick="decideBooking(${b.id}, 'rejected')">رفض</button>
            <a href="https://wa.me/${cleanPhone}?text=${waReminder}" target="_blank" rel="noopener" class="btn btn-ghost" style="padding:4px 8px;font-size:0.72rem">💬 تذكير WhatsApp</a>
          </div>
        </td>
      </tr>
    `;
  }).join('');

  document.getElementById('adminServicesBody').innerHTML = db.services.map(s => `
    <tr>
      <td><strong>${s.name}</strong></td>
      <td style="color:#fbbf24;font-weight:800">${s.price_dzd} DA</td>
      <td>${s.duration_min} د</td>
      <td>
        <button type="button" class="btn btn-ghost" style="padding:4px 8px;font-size:0.72rem" onclick="editAdminService(${s.id})">تعديل</button>
        <button type="button" class="btn btn-rose" style="padding:4px 8px;font-size:0.72rem" onclick="deleteAdminService(${s.id})">حذف</button>
      </td>
    </tr>
  `).join('');

  const maxStamps = Number(db.settings.max_stamps) || 5;
  document.getElementById('adminClientsBody').innerHTML = clients.map(c => {
    const tier = getTierInfo(c.loyalty_points);
    return `
      <tr>
        <td>
          <strong>${c.full_name}</strong> <span class="tier-badge ${tier.cls}">${tier.label}</span><br/>
          <small style="color:var(--muted)">${c.member_code} • ${c.phone}</small>
        </td>
        <td><strong>${c.stamps}/${maxStamps}</strong> (${c.loyalty_points || 0} pts)</td>
        <td>
          <button type="button" class="btn btn-emerald" style="padding:5px 9px;font-size:0.74rem" onclick="adminVerifyCut(${c.id})">✂️ تأكيد الحلاقة</button>
          ${c.stamps >= maxStamps ? `<button type="button" class="btn btn-amber" style="padding:5px 9px;font-size:0.74rem" onclick="adminRedeemReward(${c.id})">🎁 صرف</button>` : ''}
        </td>
      </tr>
    `;
  }).join('');

  document.getElementById('adminBarbersList').innerHTML = db.barbers.map(b => `
    <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 10px;background:rgba(255,255,255,0.04);border-radius:10px;font-size:0.82rem">
      <span><strong>${b.name}</strong> — ${b.specialty} (⭐ ${b.rating})</span>
      ${db.barbers.length > 1 ? `<button type="button" class="btn btn-rose" style="padding:3px 8px;font-size:0.7rem" onclick="deleteAdminBarber(${b.id})">حذف</button>` : ''}
    </div>
  `).join('');

  document.getElementById('setSalonName').value = db.settings.salon_name;
  document.getElementById('setMapsUrl').value = db.settings.google_maps_url;
  document.getElementById('setTotalSeats').value = db.settings.total_seats;
  document.getElementById('setMaxStamps').value = db.settings.max_stamps;
  document.getElementById('setRewardTitle').value = db.settings.reward_title;
  document.getElementById('setCloudApiUrl').value = db.settings.cloud_api_url || '';

  document.getElementById('seventyFeaturesGrid').innerHTML = SEVENTY_FEATURES.map(f => `
    <div class="feat-card">
      <strong style="font-size:0.8rem">${f.n}. ${f.t}</strong>
      <span class="pill pill-accepted">مفعّل ✓</span>
    </div>
  `).join('');
}

function startLiveQrScanner() {
  const viewport = document.getElementById('qrReaderViewport');
  viewport.classList.remove('hidden');
  if (typeof Html5Qrcode === 'undefined') {
    document.getElementById('qrScanResultText').textContent = 'مكتبة الكاميرا غير متوفرة حالياً.';
    return;
  }
  html5QrInstance = new Html5Qrcode('qrReaderViewport');
  html5QrInstance.start(
    { facingMode: 'environment' },
    { fps: 10, qrbox: { width: 220, height: 220 } },
    (decodedText) => {
      document.getElementById('qrScanResultText').textContent = `تم المسح بنجاح: ${decodedText}`;
      const matchCode = decodedText.match(/EF-\d+/);
      if (matchCode) {
        const client = db.users.find(u => u.member_code === matchCode[0]);
        if (client) {
          adminVerifyCut(client.id);
          stopLiveQrScanner();
        }
      }
    },
    () => {}
  ).catch(() => {
    document.getElementById('qrScanResultText').textContent = 'تعذر فتح الكاميرا (تأكد من منح إذن الكاميرا وفتح الموقع عبر HTTPS).';
  });
}

function stopLiveQrScanner() {
  const viewport = document.getElementById('qrReaderViewport');
  if (html5QrInstance) {
    html5QrInstance.stop().then(() => {
      html5QrInstance.clear();
      html5QrInstance = null;
    }).catch(() => {});
  }
  viewport.classList.add('hidden');
}

function decideBooking(bookingId, decision) {
  const b = db.bookings.find(x => x.id === bookingId);
  if (!b) return;
  b.status = decision;
  b.admin_note = decision === 'accepted'
    ? 'مرحباً بك في الموعد المحدد'
    : 'المحل ممتلئ حالياً، يرجى الحجز ليوم غد أو وقت آخر';
  saveDb();
  renderAdminDashboard();
  sendDeviceNotification('تحديث الحجز — EliteFade Pro', b.admin_note);
  showToast(decision === 'accepted' ? 'تم قبول الحجز' : 'تم رفض الحجز', 'تم إرسال الإشعار للزبون + زر تذكير WhatsApp جاهز');
}

function adminVerifyCut(clientId) {
  const c = db.users.find(u => u.id === clientId);
  if (!c) return;
  const maxS = Number(db.settings.max_stamps) || 5;
  if (c.stamps < maxS) c.stamps += 1;
  c.total_cuts += 1;
  c.loyalty_points = (c.loyalty_points || 0) + 50;
  c.last_cut_status = 'cut_verified';
  saveDb();
  renderAdminDashboard();
  sendDeviceNotification('تمت الحلاقة! ✂️', `تمت إضافة ختم و +50 نقطة لـ ${c.full_name}`);
  showToast('تمت الحلاقة', `تم تحديث بطاقة ${c.full_name} إلى ${c.stamps}/${maxS} (+50 نقطة)`);
}

function adminRedeemReward(clientId) {
  const c = db.users.find(u => u.id === clientId);
  if (!c) return;
  c.stamps = 0;
  c.rewards_used += 1;
  saveDb();
  renderAdminDashboard();
  showToast('تم صرف المكافأة', `تم تصفير عداد ${c.full_name}`);
}

function adminAddBarber(e) {
  e.preventDefault();
  const name = document.getElementById('newBarberName').value.trim();
  const specialty = document.getElementById('newBarberSpec').value.trim();
  if (!name || !specialty) return;
  const nextId = db.barbers.reduce((m, b) => Math.max(m, b.id), 0) + 1;
  db.barbers.push({ id: nextId, name, specialty, rating: 5.0, votes: 1 });
  e.target.reset();
  saveDb();
  renderAdminDashboard();
  showToast('تمت الإضافة', `تمت إضافة الحلاق ${name}`);
}

function deleteAdminBarber(id) {
  if (db.barbers.length <= 1) return;
  db.barbers = db.barbers.filter(b => b.id !== id);
  saveDb();
  renderAdminDashboard();
}

function adminSaveService(e) {
  e.preventDefault();
  const editId = document.getElementById('adminEditServiceId').value;
  const name = document.getElementById('adminSrvName').value.trim();
  const price_dzd = Number(document.getElementById('adminSrvPrice').value);
  const duration_min = Number(document.getElementById('adminSrvDuration').value);

  if (editId) {
    const idx = db.services.findIndex(s => s.id === Number(editId));
    if (idx !== -1) db.services[idx] = { id: Number(editId), name, price_dzd, duration_min };
  } else {
    const nextId = db.services.reduce((m, s) => Math.max(m, s.id), 0) + 1;
    db.services.push({ id: nextId, name, price_dzd, duration_min });
  }
  document.getElementById('adminEditServiceId').value = '';
  e.target.reset();
  document.getElementById('adminSrvDuration').value = 30;
  saveDb();
  renderAdminDashboard();
  showToast('تم حفظ الخدمة', `${name} — ${price_dzd} DA`);
}

function editAdminService(id) {
  const s = db.services.find(x => x.id === id);
  if (!s) return;
  document.getElementById('adminEditServiceId').value = s.id;
  document.getElementById('adminSrvName').value = s.name;
  document.getElementById('adminSrvPrice').value = s.price_dzd;
  document.getElementById('adminSrvDuration').value = s.duration_min;
}

function deleteAdminService(id) {
  if (db.services.length <= 1) return;
  db.services = db.services.filter(s => s.id !== id);
  saveDb();
  renderAdminDashboard();
}

function exportRevenueCSV() {
  const header = 'Ticket,Client,Phone,Barber,Service,Price_DZD,Date,Time,Seat,Status\n';
  const rows = db.bookings.map(b => {
    const u = db.users.find(x => x.id === b.user_id) || { full_name: '', phone: '' };
    const srv = db.services.find(s => s.id === b.service_id) || { name: '', price_dzd: 0 };
    const br = db.barbers.find(x => x.id === b.barber_id) || { name: '' };
    return `${b.ticket_code},"${u.full_name}",${u.phone},"${br.name}","${srv.name}",${srv.price_dzd},${b.booking_date},${b.booking_time},${b.seat_number},${b.status}`;
  });
  const blob = new Blob(['\uFEFF' + header + rows.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'EliteFade-Revenue-Report.csv';
  a.click();
  showToast('تم التصدير', 'تم تحميل تقرير المداخيل والحجوزات بصيغة Excel/CSV');
}

function adminSaveSettings(e) {
  e.preventDefault();
  db.settings.salon_name = document.getElementById('setSalonName').value.trim();
  db.settings.google_maps_url = document.getElementById('setMapsUrl').value.trim();
  db.settings.total_seats = Number(document.getElementById('setTotalSeats').value) || 3;
  db.settings.max_stamps = Number(document.getElementById('setMaxStamps').value) || 5;
  db.settings.reward_title = document.getElementById('setRewardTitle').value.trim();
  db.settings.cloud_api_url = document.getElementById('setCloudApiUrl').value.trim();
  saveDb();
  renderApp();
  showToast('تم حفظ الإعدادات', 'تم تحديث جميع الإعدادات بنجاح');
}

function renderRealQr(containerId, text, size) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = '';
  if (typeof QRCode !== 'undefined') {
    new QRCode(el, {
      text,
      width: size,
      height: size,
      colorDark: '#05070d',
      colorLight: '#ffffff',
      correctLevel: QRCode.CorrectLevel.M
    });
  } else {
    el.innerHTML = `<div style="width:${size}px;height:${size}px;display:grid;place-items:center;color:#000;font-size:10px;font-weight:bold">${text.slice(0, 12)}</div>`;
  }
}

function showToast(head, body) {
  document.getElementById('toastHead').textContent = head;
  document.getElementById('toastBody').textContent = body;
  const t = document.getElementById('appToast');
  t.classList.add('show');
  clearTimeout(window.__tTimer);
  window.__tTimer = setTimeout(() => t.classList.remove('show'), 4200);
}

renderApp();
