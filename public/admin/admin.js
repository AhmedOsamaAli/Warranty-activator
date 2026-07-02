let token = localStorage.getItem("adminToken") || "";

const loginPage = document.getElementById("loginPage");
const dashboard = document.getElementById("dashboard");

function api(path, opts = {}) {
  return fetch(path, {
    ...opts,
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + token,
      ...(opts.headers || {}),
    },
  }).then(async (r) => {
    if (r.status === 401) { logout(); throw new Error(t("admin.session.expired")); }
    return r.json();
  });
}

function fmtDate(iso) {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString(dateLocale(), { year: "numeric", month: "short", day: "numeric" });
}

function showDashboard() {
  loginPage.style.display = "none";
  dashboard.style.display = "block";
  loadStats();
  loadCodes();
}

function logout() {
  token = "";
  localStorage.removeItem("adminToken");
  dashboard.style.display = "none";
  loginPage.style.display = "flex";
}

// ===== تسجيل الدخول =====
document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const loginMsg = document.getElementById("loginMsg");
  loginMsg.className = "msg";
  try {
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password: document.getElementById("pass").value }),
    });
    const data = await res.json();
    if (data.ok) {
      token = data.token;
      localStorage.setItem("adminToken", token);
      showDashboard();
    } else {
      loginMsg.textContent = "⚠️ " + data.error;
      loginMsg.className = "msg show err";
    }
  } catch {
    loginMsg.textContent = t("admin.conn.error");
    loginMsg.className = "msg show err";
  }
});

document.getElementById("logoutBtn").addEventListener("click", () => {
  api("/api/admin/logout", { method: "POST" }).catch(() => {});
  logout();
});

// ===== إظهار / إخفاء كلمة المرور =====
const togglePass = document.getElementById("togglePass");
if (togglePass) {
  togglePass.addEventListener("click", () => {
    const input = document.getElementById("pass");
    const show = input.type === "password";
    input.type = show ? "text" : "password";
    togglePass.textContent = show ? "🙈" : "👁️";
    togglePass.setAttribute("aria-label", t(show ? "admin.login.hidePass" : "admin.login.showPass"));
    input.focus();
  });
}

// ===== إحصائيات =====
async function loadStats() {
  const { data } = await api("/api/admin/stats");
  document.getElementById("statTotal").textContent = data.total;
  document.getElementById("statActive").textContent = data.active;
  document.getElementById("statInactive").textContent = data.inactive;
}

// ===== قائمة الأكواد =====
async function loadCodes() {
  const q = document.getElementById("search").value;
  const status = document.getElementById("filterStatus").value;
  const params = new URLSearchParams({ q, status });
  const { data } = await api("/api/admin/codes?" + params);
  const tbody = document.getElementById("tbody");

  if (!data.length) {
    tbody.innerHTML = `<tr><td colspan="7" class="empty-cell" style="text-align:center;color:var(--muted);padding:30px">${t("admin.empty")}</td></tr>`;
    return;
  }

  tbody.innerHTML = data.map((c) => `
    <tr>
      <td data-label="${t("admin.th.code")}" class="code-cell">${c.code}</td>
      <td data-label="${t("admin.th.product")}">${c.product || "—"}</td>
      <td data-label="${t("admin.th.status")}"><span class="badge ${c.status}">${c.status === "active" ? t("admin.badge.active") : t("admin.badge.inactive")}</span></td>
      <td data-label="${t("admin.th.customer")}">${c.customer_name || "—"}</td>
      <td data-label="${t("admin.th.phone")}">${c.customer_phone || "—"}</td>
      <td data-label="${t("admin.th.activated")}">${fmtDate(c.activated_at)}</td>
      <td data-label="${t("admin.th.actions")}">
        <div class="act">
          ${c.status === "active" ? `<button onclick="resetCode(${c.id})">${t("admin.act.reset")}</button>` : ""}
          <button class="del" onclick="delCode(${c.id})">${t("admin.act.delete")}</button>
        </div>
      </td>
    </tr>
  `).join("");
}

// ===== إضافة كود =====
document.getElementById("addBtn").addEventListener("click", async () => {
  const addMsg = document.getElementById("addMsg");
  const body = {
    code: document.getElementById("newCode").value,
    product: document.getElementById("newProduct").value,
    warranty_months: document.getElementById("newMonths").value,
  };
  const data = await api("/api/admin/codes", { method: "POST", body: JSON.stringify(body) });
  if (data.ok) {
    addMsg.textContent = "✅ " + t("admin.add.created") + data.data.code;
    addMsg.className = "msg show ok";
    document.getElementById("newCode").value = "";
    refresh();
  } else {
    addMsg.textContent = "⚠️ " + data.error;
    addMsg.className = "msg show err";
  }
});

// ===== توليد دفعة =====
document.getElementById("bulkBtn").addEventListener("click", async () => {
  const addMsg = document.getElementById("addMsg");
  const body = {
    count: document.getElementById("bulkCount").value,
    product: document.getElementById("newProduct").value,
    warranty_months: document.getElementById("newMonths").value,
  };
  const data = await api("/api/admin/codes/bulk", { method: "POST", body: JSON.stringify(body) });
  if (data.ok) {
    addMsg.textContent = "✅ " + t("admin.bulk.created").replace("{n}", data.data.created);
    addMsg.className = "msg show ok";
    refresh();
  } else {
    addMsg.textContent = "⚠️ " + data.error;
    addMsg.className = "msg show err";
  }
});

// ===== حذف / إلغاء تفعيل =====
window.delCode = async (id) => {
  if (!confirm(t("admin.confirm.delete"))) return;
  await api("/api/admin/codes/" + id, { method: "DELETE" });
  refresh();
};
window.resetCode = async (id) => {
  if (!confirm(t("admin.confirm.reset"))) return;
  await api("/api/admin/codes/" + id + "/reset", { method: "POST" });
  refresh();
};

function refresh() { loadStats(); loadCodes(); }

let searchTimer;
document.getElementById("search").addEventListener("input", () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(loadCodes, 300);
});
document.getElementById("filterStatus").addEventListener("change", loadCodes);

document.addEventListener("langchange", () => {
  if (dashboard.style.display !== "none") loadCodes();
});

// ===== بدء التشغيل =====
if (token) {
  api("/api/admin/stats").then(() => showDashboard()).catch(() => logout());
}
