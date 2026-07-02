const path = require("path");
const crypto = require("crypto");
const express = require("express");
const db = require("./db");

const app = express();
const PORT = process.env.PORT || 3000;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "admin123";

// زرع أكواد تجريبية تلقائيًا عند أول تشغيل لو القاعدة فاضية (بدون Shell)
if (process.env.SEED_ON_START !== "false") {
  const existing = db.prepare("SELECT COUNT(*) c FROM codes").get().c;
  if (existing === 0) {
    const { count } = require("./seed")();
    console.log(`🌱 تم زرع ${count} كود تجريبي تلقائيًا.`);
  }
}

// جلسات إدارية بسيطة (توكن في الذاكرة) — مناسب للديمو
const sessions = new Set();

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

function requireAdmin(req, res, next) {
  const token = req.headers["authorization"]?.replace("Bearer ", "");
  if (token && sessions.has(token)) return next();
  return res.status(401).json({ ok: false, error: "غير مصرح" });
}

function generateCode() {
  return "WR-" + crypto.randomBytes(4).toString("hex").toUpperCase();
}

// ============ واجهة العميل: تفعيل الضمان ============

// التحقق من كود قبل التفعيل
app.get("/api/check/:code", (req, res) => {
  const row = db.prepare("SELECT code, product, status, expires_at FROM codes WHERE code = ?")
    .get(req.params.code.trim().toUpperCase());
  if (!row) return res.json({ ok: false, error: "الكود غير موجود" });
  res.json({ ok: true, data: row });
});

// تفعيل الضمان (3 خانات: الكود + الاسم + الهاتف)
app.post("/api/activate", (req, res) => {
  const code = (req.body.code || "").trim().toUpperCase();
  const name = (req.body.name || "").trim();
  const phone = (req.body.phone || "").trim();

  if (!code || !name || !phone) {
    return res.status(400).json({ ok: false, error: "الرجاء تعبئة جميع الخانات" });
  }

  const row = db.prepare("SELECT * FROM codes WHERE code = ?").get(code);
  if (!row) return res.status(404).json({ ok: false, error: "الكود غير صحيح أو غير موجود" });
  if (row.status === "active") {
    return res.status(409).json({ ok: false, error: "هذا الكود مُفعّل مسبقًا" });
  }

  const now = new Date();
  const months = row.warranty_months || 12;
  const expires = new Date(now);
  expires.setMonth(expires.getMonth() + months);

  db.prepare(`
    UPDATE codes
    SET status='active', customer_name=?, customer_phone=?, activated_at=?, expires_at=?
    WHERE code=?
  `).run(name, phone, now.toISOString(), expires.toISOString(), code);

  res.json({
    ok: true,
    message: "تم تفعيل الضمان بنجاح",
    data: {
      code,
      product: row.product,
      customer_name: name,
      activated_at: now.toISOString(),
      expires_at: expires.toISOString(),
      warranty_months: months
    }
  });
});

// ============ الإدارة ============

app.post("/api/admin/login", (req, res) => {
  if ((req.body.password || "") !== ADMIN_PASSWORD) {
    return res.status(401).json({ ok: false, error: "كلمة المرور غير صحيحة" });
  }
  const token = crypto.randomBytes(24).toString("hex");
  sessions.add(token);
  res.json({ ok: true, token });
});

app.post("/api/admin/logout", requireAdmin, (req, res) => {
  const token = req.headers["authorization"]?.replace("Bearer ", "");
  sessions.delete(token);
  res.json({ ok: true });
});

// إحصائيات
app.get("/api/admin/stats", requireAdmin, (req, res) => {
  const total = db.prepare("SELECT COUNT(*) c FROM codes").get().c;
  const active = db.prepare("SELECT COUNT(*) c FROM codes WHERE status='active'").get().c;
  res.json({ ok: true, data: { total, active, inactive: total - active } });
});

// قائمة الأكواد مع بحث وفلترة
app.get("/api/admin/codes", requireAdmin, (req, res) => {
  const { q = "", status = "" } = req.query;
  let sql = "SELECT * FROM codes WHERE 1=1";
  const params = [];
  if (q) {
    sql += " AND (code LIKE ? OR customer_name LIKE ? OR customer_phone LIKE ? OR product LIKE ?)";
    const like = `%${q}%`;
    params.push(like, like, like, like);
  }
  if (status === "active" || status === "inactive") {
    sql += " AND status = ?";
    params.push(status);
  }
  sql += " ORDER BY created_at DESC, id DESC";
  const rows = db.prepare(sql).all(...params);
  res.json({ ok: true, data: rows });
});

// إضافة كود واحد (يدوي أو توليد تلقائي)
app.post("/api/admin/codes", requireAdmin, (req, res) => {
  const product = (req.body.product || "").trim();
  const warranty_months = parseInt(req.body.warranty_months) || 12;
  let code = (req.body.code || "").trim().toUpperCase();
  if (!code) code = generateCode();

  const exists = db.prepare("SELECT 1 FROM codes WHERE code = ?").get(code);
  if (exists) return res.status(409).json({ ok: false, error: "الكود موجود مسبقًا" });

  db.prepare("INSERT INTO codes (code, product, warranty_months) VALUES (?, ?, ?)")
    .run(code, product, warranty_months);
  res.json({ ok: true, data: { code, product, warranty_months } });
});

// توليد دفعة أكواد
app.post("/api/admin/codes/bulk", requireAdmin, (req, res) => {
  const count = Math.min(parseInt(req.body.count) || 0, 500);
  const product = (req.body.product || "").trim();
  const warranty_months = parseInt(req.body.warranty_months) || 12;
  if (count < 1) return res.status(400).json({ ok: false, error: "أدخل عددًا صحيحًا" });

  const insert = db.prepare("INSERT OR IGNORE INTO codes (code, product, warranty_months) VALUES (?, ?, ?)");
  const created = [];
  const tx = db.transaction(() => {
    for (let i = 0; i < count; i++) {
      const code = generateCode();
      const info = insert.run(code, product, warranty_months);
      if (info.changes) created.push(code);
    }
  });
  tx();
  res.json({ ok: true, data: { created: created.length, codes: created } });
});

// حذف كود
app.delete("/api/admin/codes/:id", requireAdmin, (req, res) => {
  db.prepare("DELETE FROM codes WHERE id = ?").run(req.params.id);
  res.json({ ok: true });
});

// إلغاء تفعيل (إعادة لغير مُفعّل)
app.post("/api/admin/codes/:id/reset", requireAdmin, (req, res) => {
  db.prepare(`
    UPDATE codes SET status='inactive', customer_name=NULL, customer_phone=NULL,
    activated_at=NULL, expires_at=NULL WHERE id=?
  `).run(req.params.id);
  res.json({ ok: true });
});

app.listen(PORT, () => {
  console.log(`✅ الخادم يعمل على http://localhost:${PORT}`);
  console.log(`   صفحة التفعيل:  http://localhost:${PORT}/`);
  console.log(`   الداشبورد:     http://localhost:${PORT}/admin`);
  console.log(`   كلمة مرور الإدارة: ${ADMIN_PASSWORD}`);
});
