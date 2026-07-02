const form = document.getElementById("form");
const msg = document.getElementById("msg");
const result = document.getElementById("result");
const submitBtn = document.getElementById("submitBtn");

let lastResult = null;

function fmtDate(iso) {
  if (!iso) return "—";
  const d = new Date(iso);
  return d.toLocaleDateString(dateLocale(), { year: "numeric", month: "long", day: "numeric" });
}

function showMsg(text, type) {
  msg.textContent = text;
  msg.className = "msg show " + type;
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  msg.className = "msg";
  result.className = "result-box";
  submitBtn.disabled = true;
  submitBtn.textContent = t("btn.activating");

  const payload = {
    code: document.getElementById("code").value,
    name: document.getElementById("name").value,
    phone: document.getElementById("phone").value,
  };

  try {
    const res = await fetch("/api/activate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();

    if (data.ok) {
      showMsg("✅ " + data.message, "ok");
      lastResult = data.data;
      renderResult();
      result.className = "result-box show";
      form.reset();
    } else {
      showMsg("⚠️ " + data.error, "err");
    }
  } catch (err) {
    showMsg(t("activate.conn"), "err");
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = t("btn.activate");
  }
});

function renderResult() {
  if (!lastResult) return;
  document.getElementById("r-product").textContent = lastResult.product || t("activate.notSet");
  document.getElementById("r-code").textContent = lastResult.code;
  document.getElementById("r-activated").textContent = fmtDate(lastResult.activated_at);
  document.getElementById("r-expires").textContent = fmtDate(lastResult.expires_at);
}

document.addEventListener("langchange", renderResult);
