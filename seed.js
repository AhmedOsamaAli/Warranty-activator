const db = require("./db");

const products = ["ساعة ذكية", "سماعة بلوتوث", "شاحن سريع", "باور بانك", "لابتوب"];

function genCode() {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let s = "";
  for (let i = 0; i < 8; i++) s += chars[Math.floor(Math.random() * chars.length)];
  return "WR-" + s;
}

function seed() {
  const insert = db.prepare(
    "INSERT OR IGNORE INTO codes (code, product, warranty_months) VALUES (?, ?, ?)"
  );

  let count = 0;
  const demoCodes = [];
  for (let i = 0; i < 20; i++) {
    const code = genCode();
    const product = products[i % products.length];
    const info = insert.run(code, product, 12);
    if (info.changes) { count++; demoCodes.push(code); }
  }

  // تفعيل بعض الأكواد كنماذج
  const activate = db.prepare(`
    UPDATE codes SET status='active', customer_name=?, customer_phone=?,
    activated_at=datetime('now'), expires_at=datetime('now','+12 months') WHERE code=?
  `);
  if (demoCodes[0]) activate.run("أحمد محمد", "01000000001", demoCodes[0]);
  if (demoCodes[1]) activate.run("سارة علي", "01000000002", demoCodes[1]);

  return { count, demoCodes };
}

// تشغيل مباشر عبر: npm run seed
if (require.main === module) {
  const { count, demoCodes } = seed();
  console.log(`✅ تم إنشاء ${count} كود تجريبي.`);
  console.log("أمثلة أكواد غير مُفعّلة للتجربة:");
  demoCodes.slice(2, 5).forEach((c) => console.log("   " + c));
}

module.exports = seed;

