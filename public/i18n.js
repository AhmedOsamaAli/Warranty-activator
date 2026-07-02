const I18N = {
  ar: {
    dir: "rtl",
    langLabel: "EN",
    dateLocale: "ar-EG",
    // ===== صفحة التفعيل =====
    "page.title": "تفعيل الضمان",
    "hero.title": "🛡️ تفعيل الضمان",
    "hero.subtitle": "أدخل بيانات المنتج لتفعيل ضمانك بسهولة",
    "field.code": "كود الضمان",
    "field.code.ph": "مثال: WR-1A2B3C4D",
    "field.name": "اسم العميل",
    "field.name.ph": "الاسم بالكامل",
    "field.phone": "رقم الهاتف",
    "field.phone.ph": "0100 000 0000",
    "btn.activate": "تفعيل الضمان",
    "btn.activating": "جارٍ التفعيل...",
    "result.product": "المنتج",
    "result.code": "كود الضمان",
    "result.activated": "تاريخ التفعيل",
    "result.expires": "ينتهي الضمان في",
    "footer.admin": "لوحة تحكم الإدارة ←",
    "activate.fill": "الرجاء تعبئة جميع الخانات",
    "activate.conn": "حدث خطأ في الاتصال بالخادم",
    "activate.notSet": "غير محدد",

    // ===== لوحة الإدارة =====
    "admin.page.title": "لوحة تحكم الإدارة",
    "admin.login.title": "🔐 دخول الإدارة",
    "admin.login.pass": "كلمة المرور",
    "admin.login.showPass": "إظهار كلمة المرور",
    "admin.login.hidePass": "إخفاء كلمة المرور",
    "admin.login.btn": "دخول",
    "admin.login.back": "→ العودة لصفحة التفعيل",
    "admin.topbar.title": "🛡️ لوحة تحكم الضمان",
    "admin.logout": "تسجيل الخروج",
    "admin.stat.total": "إجمالي الأكواد",
    "admin.stat.active": "مُفعّلة",
    "admin.stat.inactive": "غير مُفعّلة",
    "admin.add.title": "➕ إضافة أكواد جديدة",
    "admin.add.code": "الكود (اتركه فارغًا ليُنشأ تلقائيًا)",
    "admin.add.code.ph": "تلقائي",
    "admin.add.product": "المنتج",
    "admin.add.product.ph": "اسم المنتج",
    "admin.add.months": "مدة الضمان (بالشهور)",
    "admin.add.btn": "إضافة كود",
    "admin.bulk.label": "إضافة عدة أكواد (العدد)",
    "admin.bulk.ph": "مثال: 50",
    "admin.bulk.btn": "إضافة الأكواد",
    "admin.list.title": "📋 قائمة الأكواد",
    "admin.search.ph": "بحث بالكود / الاسم / الهاتف / المنتج...",
    "admin.filter.all": "كل الحالات",
    "admin.filter.active": "مُفعّلة",
    "admin.filter.inactive": "غير مُفعّلة",
    "admin.th.code": "الكود",
    "admin.th.product": "المنتج",
    "admin.th.status": "الحالة",
    "admin.th.customer": "العميل",
    "admin.th.phone": "الهاتف",
    "admin.th.activated": "تاريخ التفعيل",
    "admin.th.actions": "إجراءات",
    "admin.badge.active": "مُفعّل",
    "admin.badge.inactive": "غير مُفعّل",
    "admin.act.reset": "إلغاء تفعيل",
    "admin.act.delete": "حذف",
    "admin.empty": "لا توجد أكواد",
    "admin.session.expired": "انتهت الجلسة",
    "admin.conn.error": "خطأ في الاتصال",
    "admin.add.created": "تم إنشاء الكود: ",
    "admin.bulk.created": "تم إنشاء {n} كود",
    "admin.confirm.delete": "هل تريد حذف هذا الكود؟",
    "admin.confirm.reset": "إلغاء تفعيل هذا الكود؟"
  },

  en: {
    dir: "ltr",
    langLabel: "ع",
    dateLocale: "en-US",
    // ===== Activation page =====
    "page.title": "Warranty Activation",
    "hero.title": "🛡️ Warranty Activation",
    "hero.subtitle": "Enter your product details to activate your warranty easily",
    "field.code": "Warranty Code",
    "field.code.ph": "e.g. WR-1A2B3C4D",
    "field.name": "Customer Name",
    "field.name.ph": "Full name",
    "field.phone": "Phone Number",
    "field.phone.ph": "0100 000 0000",
    "btn.activate": "Activate Warranty",
    "btn.activating": "Activating...",
    "result.product": "Product",
    "result.code": "Warranty Code",
    "result.activated": "Activation Date",
    "result.expires": "Expires On",
    "footer.admin": "→ Admin Dashboard",
    "activate.fill": "Please fill in all fields",
    "activate.conn": "A connection error occurred",
    "activate.notSet": "Not specified",

    // ===== Admin dashboard =====
    "admin.page.title": "Admin Dashboard",
    "admin.login.title": "🔐 Admin Login",
    "admin.login.pass": "Password",
    "admin.login.showPass": "Show password",
    "admin.login.hidePass": "Hide password",
    "admin.login.btn": "Log in",
    "admin.login.back": "← Back to activation page",
    "admin.topbar.title": "🛡️ Warranty Dashboard",
    "admin.logout": "Log out",
    "admin.stat.total": "Total Codes",
    "admin.stat.active": "Activated",
    "admin.stat.inactive": "Inactive",
    "admin.add.title": "➕ Add / Generate Codes",
    "admin.add.code": "Code (leave empty to auto-generate)",
    "admin.add.code.ph": "Automatic",
    "admin.add.product": "Product",
    "admin.add.product.ph": "Product name",
    "admin.add.months": "Warranty period (months)",
    "admin.add.btn": "Add Code",
    "admin.bulk.label": "Generate batch (count)",
    "admin.bulk.ph": "e.g. 50",
    "admin.bulk.btn": "Generate Batch",
    "admin.list.title": "📋 Codes List",
    "admin.search.ph": "Search by code / name / phone / product...",
    "admin.filter.all": "All statuses",
    "admin.filter.active": "Activated",
    "admin.filter.inactive": "Inactive",
    "admin.th.code": "Code",
    "admin.th.product": "Product",
    "admin.th.status": "Status",
    "admin.th.customer": "Customer",
    "admin.th.phone": "Phone",
    "admin.th.activated": "Activation Date",
    "admin.th.actions": "Actions",
    "admin.badge.active": "Active",
    "admin.badge.inactive": "Inactive",
    "admin.act.reset": "Deactivate",
    "admin.act.delete": "Delete",
    "admin.empty": "No codes found",
    "admin.session.expired": "Session expired",
    "admin.conn.error": "Connection error",
    "admin.add.created": "Code created: ",
    "admin.bulk.created": "{n} codes generated",
    "admin.confirm.delete": "Delete this code?",
    "admin.confirm.reset": "Deactivate this code?"
  }
};

let currentLang = localStorage.getItem("lang") || "ar";

function t(key) {
  return (I18N[currentLang] && I18N[currentLang][key]) || key;
}

function getLang() {
  return currentLang;
}

function dateLocale() {
  return I18N[currentLang].dateLocale;
}

function applyTranslations() {
  const dict = I18N[currentLang];
  document.documentElement.lang = currentLang;
  document.documentElement.dir = dict.dir;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.getAttribute("data-i18n"));
  });
  document.querySelectorAll("[data-i18n-ph]").forEach((el) => {
    el.setAttribute("placeholder", t(el.getAttribute("data-i18n-ph")));
  });
  document.querySelectorAll("[data-i18n-title]").forEach((el) => {
    document.title = t(el.getAttribute("data-i18n-title"));
  });

  const toggle = document.getElementById("langToggle");
  if (toggle) toggle.textContent = dict.langLabel;
}

function setLang(lang) {
  if (!I18N[lang]) return;
  currentLang = lang;
  localStorage.setItem("lang", lang);
  applyTranslations();
  document.dispatchEvent(new CustomEvent("langchange", { detail: { lang } }));
}

function toggleLang() {
  setLang(currentLang === "ar" ? "en" : "ar");
}

document.addEventListener("DOMContentLoaded", () => {
  applyTranslations();
  const toggle = document.getElementById("langToggle");
  if (toggle) toggle.addEventListener("click", toggleLang);
});
