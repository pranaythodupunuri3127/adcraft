/* =========================================================================
   PharmaShield AI — App logic
   Vanilla JS SPA router + module behaviors, all driven off data.js.
   ========================================================================= */

/* ---------------- Toasts ---------------- */
function toast(message, type = "success") {
  const stack = document.getElementById("toastStack");
  const el = document.createElement("div");
  el.className = `toast ${type}`;
  el.innerHTML = `<span>${type === "success" ? "✅" : type === "error" ? "⚠️" : "ℹ️"}</span><span>${message}</span>`;
  stack.appendChild(el);
  setTimeout(() => { el.style.opacity = "0"; el.style.transition = "opacity .3s"; setTimeout(() => el.remove(), 300); }, 3200);
}

/* ---------------- Router ---------------- */
const PAGES = ["home", "about", "contact", "auth", "dashboard", "search", "interactions", "verify", "chatbot"];
let currentUserRole = "user";

function updateDashboardForRole() {
  const welcomeUser = document.getElementById("dashWelcomeUser");
  const welcomeReminders = document.getElementById("dashWelcomeReminders");
  const adminSidebarBtn = document.querySelector('.dash-sidebar button[data-dash="admin"]');

  if (currentUserRole === "admin") {
    if (welcomeUser) welcomeUser.textContent = "Welcome back, Admin 👋";
    if (welcomeReminders) welcomeReminders.textContent = "System status: Operational. Review pending counterfeit reports below.";
    if (adminSidebarBtn) adminSidebarBtn.style.display = "";
  } else if (currentUserRole === "pharmacist") {
    if (welcomeUser) welcomeUser.textContent = "Welcome back, Dr. Prasad 👋";
    if (welcomeReminders) welcomeReminders.textContent = "Pharmacist Console: 2 medicines flagged for verification check today.";
    if (adminSidebarBtn) adminSidebarBtn.style.display = "";
  } else { // patient / user
    if (welcomeUser) welcomeUser.textContent = "Welcome back, Aditi 👋";
    if (welcomeReminders) welcomeReminders.textContent = "You have 2 medicine reminders today and 1 unread health alert.";
    if (adminSidebarBtn) adminSidebarBtn.style.display = "none";
  }
}

function navigate(page) {
  PAGES.forEach(p => {
    const el = document.getElementById(`page-${p}`);
    if (el) el.classList.toggle("active", p === page);
  });
  document.querySelectorAll("#navLinks button").forEach(b => b.classList.toggle("active", b.dataset.nav === page));
  const footerBits = document.querySelectorAll("footer, #disclaimerStrip");
  footerBits.forEach(f => f.style.display = (page === "dashboard" || page === "auth") ? "none" : "");
  if (page === "dashboard") {
    updateDashboardForRole();
    setDashPanel("overview");
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.addEventListener("click", (e) => {
  const navBtn = e.target.closest("[data-nav]");
  if (navBtn) {
    navigate(navBtn.dataset.nav);
    if (navBtn.dataset.authTab) setAuthTab(navBtn.dataset.authTab);
    const navLinks = document.getElementById("navLinks");
    if (navLinks) navLinks.classList.remove("show");
  }
  const dashJump = e.target.closest("[data-dash-jump]");
  if (dashJump) {
    navigate("dashboard");
    setDashPanel(dashJump.dataset.dashJump);
  }
});

// Mobile navigation toggle
document.getElementById("navToggle")?.addEventListener("click", () => {
  document.getElementById("navLinks")?.classList.toggle("show");
});


/* ---------------- Gauge (signature risk arc) ---------------- */
function gaugeSVG(percent, colorVar, label, sub) {
  const r = 34, c = 2 * Math.PI * r;
  const offset = c - (percent / 100) * c;
  return `
    <svg viewBox="0 0 88 88">
      <circle cx="44" cy="44" r="${r}" stroke="#e3eaf1"></circle>
      <circle cx="44" cy="44" r="${r}" stroke="${colorVar}" stroke-dasharray="${c}" stroke-dashoffset="${offset}" stroke-linecap="round"></circle>
    </svg>
    <div class="gauge-label"><b>${label}</b><small>${sub}</small></div>`;
}
function severityToPercentColor(sev) {
  const map = {
    safe: { pct: 8, color: "#0fa968" },
    low: { pct: 25, color: "#0fa968" },
    moderate: { pct: 50, color: "#d97706" },
    high: { pct: 78, color: "#ea580c" },
    life_threatening: { pct: 96, color: "#dc2626" }
  };
  return map[sev] || map.low;
}
document.getElementById("heroGauge").innerHTML = gaugeSVG(96, "#dc2626", "96", "RISK");

/* ---------------- Animated counters ---------------- */
function animateCounters() {
  document.querySelectorAll(".stat-num[data-count]").forEach(el => {
    const target = parseInt(el.dataset.count, 10);
    let cur = 0;
    const step = Math.max(1, Math.round(target / 60));
    const t = setInterval(() => {
      cur += step;
      if (cur >= target) { cur = target; clearInterval(t); }
      el.textContent = cur.toLocaleString();
    }, 20);
  });
}
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => { if (entry.isIntersecting) { animateCounters(); statsObserver.disconnect(); } });
}, { threshold: 0.3 });
statsObserver.observe(document.querySelector(".bg-tint"));

/* ---------------- Feature grid ---------------- */
const FEATURES = [
  { icon: "🔎", bg: "#eef4ff", title: "AI Drug Checker", desc: "Instant interaction analysis across up to 4 medicines with clinical-grade reasoning." },
  { icon: "🛡️", bg: "#e7f8f0", title: "Medicine Verification", desc: "Batch, QR, and barcode checks against manufacturer registration records." },
  { icon: "🩺", bg: "#eaf6ff", title: "Side Effect Analysis", desc: "Symptom-based screening that flags common vs. emergency-level reactions." },
  { icon: "💬", bg: "#eef4ff", title: "AI Chatbot", desc: "Ask plain-language questions about dosage, storage, and missed doses, anytime." },
  { icon: "⏰", bg: "#e7f8f0", title: "Medicine Reminder", desc: "Daily schedules with push and email alerts, plus a missed-dose log." },
  { icon: "🗂️", bg: "#eaf6ff", title: "Drug Database", desc: "Thousands of records covering uses, dosage, warnings, and storage guidance." }
];
document.getElementById("featureGrid").innerHTML = FEATURES.map(f => `
  <div class="card card-pad feature-card">
    <div class="feature-icon" style="background:${f.bg}">${f.icon}</div>
    <h3>${f.title}</h3>
    <p>${f.desc}</p>
  </div>`).join("");

/* ---------------- FAQ ---------------- */
const FAQS = [
  { q: "Is PharmaShield AI a replacement for my doctor?", a: "No. PharmaShield AI is an educational tool. Always confirm medication decisions with a licensed physician or pharmacist." },
  { q: "How does the counterfeit risk score work?", a: "We cross-reference the batch number and manufacturer against registration records and known counterfeit report patterns, then return a 0–100 risk score with a confidence level." },
  { q: "Can pharmacists use this professionally?", a: "Yes — the Pharmacist role in login gives access to the verification queue and interaction database used in Module 2 and Module 3." },
  { q: "Is my health data private?", a: "Yes. Authentication uses JWT with encrypted passwords, and all personal health data is access-controlled per account." }
];
document.getElementById("faqList").innerHTML = FAQS.map((f, i) => `
  <div class="faq-item" data-i="${i}">
    <button class="faq-q">${f.q} <svg width="18" height="18" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" fill="none"><path d="M12 5v14M5 12h14"/></svg></button>
    <div class="faq-a">${f.a}</div>
  </div>`).join("");
document.querySelectorAll(".faq-q").forEach(btn => {
  btn.addEventListener("click", () => btn.closest(".faq-item").classList.toggle("open"));
});

/* ---------------- Auth ---------------- */
function setAuthTab(tab) {
  document.querySelectorAll(".auth-tabs button").forEach(b => b.classList.toggle("active", (tab === "login" || tab === "register") && b.dataset.authtab === tab));
  ["Login", "Register", "Forgot", "Otp"].forEach(name => {
    document.getElementById(`auth${name}`).classList.toggle("hidden", name.toLowerCase() !== tab);
  });
}
document.querySelectorAll("[data-authtab]").forEach(b => b.addEventListener("click", () => setAuthTab(b.dataset.authtab)));
document.querySelectorAll(".role-btn").forEach(b => b.addEventListener("click", () => {
  document.querySelectorAll(".role-btn").forEach(x => x.classList.remove("selected"));
  b.classList.add("selected");
  currentUserRole = b.dataset.role;
}));
document.getElementById("loginBtn").addEventListener("click", () => { toast("Logged in successfully"); navigate("dashboard"); });
document.getElementById("registerBtn").addEventListener("click", () => setAuthTab("otp"));
document.querySelector("[data-goto-otp]")?.addEventListener("click", () => setAuthTab("otp"));
document.getElementById("otpBtn").addEventListener("click", () => { toast("Email verified"); navigate("dashboard"); });
document.querySelectorAll(".otp-row input").forEach((inp, idx, arr) => {
  inp.addEventListener("input", () => { if (inp.value && arr[idx + 1]) arr[idx + 1].focus(); });
  inp.addEventListener("keydown", (e) => {
    if (e.key === "Backspace" && !inp.value && arr[idx - 1]) {
      arr[idx - 1].focus();
    }
  });
});

document.getElementById("contactForm")?.addEventListener("submit", (e) => { e.preventDefault(); toast("Message sent — we'll reply within 24 hours"); e.target.reset(); });

/* ---------------- Medicine Search ---------------- */
function medIcon(image) { return image === "capsule" ? "💊" : "💊"; }
function renderSearchResults(list) {
  const wrap = document.getElementById("searchResults");
  if (!list.length) { wrap.innerHTML = `<div class="empty-state" style="grid-column:1/-1"><div style="font-size:40px">🔍</div>No medicines matched your search.</div>`; return; }
  wrap.innerHTML = list.map(m => `
    <div class="card card-pad feature-card" data-med="${m.id}" style="cursor:pointer">
      <div class="flex justify-between items-start mb-16">
        <div class="feature-icon" style="background:var(--blue-dim); font-size:22px">${medIcon(m.image)}</div>
        <span class="severity-badge sev-safe">${m.drugClass.split(" ")[0]}</span>
      </div>
      <h3>${m.name} <span class="text-sm text-muted">${m.strength}</span></h3>
      <p class="text-sm text-muted mb-8">${m.brand} · ${m.manufacturer}</p>
      <p class="text-sm">${m.uses[0]}</p>
    </div>`).join("");
  wrap.querySelectorAll("[data-med]").forEach(card => card.addEventListener("click", () => renderMedicineDetail(card.dataset.med)));
}
function checkAllergyConflict(medicine) {
  const conflicts = [];
  const classLower = (medicine.drugClass || "").toLowerCase();
  const genericLower = (medicine.generic || "").toLowerCase();

  if (selectedAllergies.has("Penicillin")) {
    if (classLower.includes("penicillin") || genericLower.includes("amoxicillin")) {
      conflicts.push("Penicillin");
    }
  }
  if (selectedAllergies.has("NSAIDs")) {
    if (classLower.includes("nsaid") || genericLower.includes("ibuprofen") || genericLower.includes("aspirin") || genericLower.includes("acetylsalicylic")) {
      conflicts.push("NSAIDs");
    }
  }
  return conflicts;
}

function renderMedicineDetail(id) {
  const m = MEDICINES.find(x => x.id === id);
  if (!m) return;

  const allergyConflicts = checkAllergyConflict(m);
  const allergyAlertHTML = allergyConflicts.length > 0 
    ? `<div class="card card-pad mb-16" style="background:#fde3e3; border-left:4px solid var(--red);">
         <p style="color:var(--red); font-weight:700; margin-bottom:4px;">⚠️ Allergy Warning</p>
         <p class="text-sm">You have saved an allergy to <strong>${allergyConflicts.join(", ")}</strong> in your profile, which conflicts with this medicine.</p>
       </div>`
    : "";

  document.getElementById("medicineDetailWrap").innerHTML = `
    <div class="card card-pad fade-in">
      ${allergyAlertHTML}
      <div class="flex justify-between items-start mb-16 flex-wrap gap-16">
        <div class="flex gap-16 items-center">
          <div class="feature-icon" style="background:var(--blue-dim); font-size:26px; width:60px; height:60px;">${medIcon(m.image)}</div>
          <div><h2 style="font-size:22px">${m.name} ${m.strength}</h2><p class="text-sm text-muted">${m.brand} · ${m.generic} · ${m.manufacturer}</p></div>
        </div>
        <span class="severity-badge sev-safe">${m.drugClass}</span>
      </div>

      <div class="grid grid-2 mb-16">
        <div><h4 class="text-sm fw-700 mb-8">Uses</h4><p class="text-sm text-muted">${m.uses.join(", ")}</p></div>
        <div><h4 class="text-sm fw-700 mb-8">Mechanism</h4><p class="text-sm text-muted">${m.mechanism}</p></div>
        <div><h4 class="text-sm fw-700 mb-8">Dosage</h4><p class="text-sm text-muted">${m.dosage}</p></div>
        <div><h4 class="text-sm fw-700 mb-8">Storage</h4><p class="text-sm text-muted">${m.storage}</p></div>
        <div><h4 class="text-sm fw-700 mb-8">Pregnancy category</h4><p class="text-sm text-muted">${m.pregnancyCategory}</p></div>
        <div><h4 class="text-sm fw-700 mb-8">Food / alcohol interaction</h4><p class="text-sm text-muted">${m.foodInteraction} ${m.alcoholInteraction}</p></div>
        <div><h4 class="text-sm fw-700 mb-8">Kidney warning</h4><p class="text-sm text-muted">${m.kidneyWarning}</p></div>
        <div><h4 class="text-sm fw-700 mb-8">Liver warning</h4><p class="text-sm text-muted">${m.liverWarning}</p></div>
      </div>
      <div class="grid grid-2 mb-16">
        <div class="card card-pad" style="background:var(--bg-gray)">
          <h4 class="text-sm fw-700 mb-8">Warnings & contraindications</h4>
          <ul style="padding-left:18px; font-size:13.5px; color:var(--muted)">${m.warnings.concat(m.contraindications).map(w => `<li>${w}</li>`).join("")}</ul>
        </div>
        <div class="card card-pad" style="background:var(--bg-gray)">
          <h4 class="text-sm fw-700 mb-8">Side effects</h4>
          <p class="text-sm mb-8"><strong>Common:</strong> ${m.sideEffects.common.join(", ")}</p>
          <p class="text-sm"><strong>Rare:</strong> ${m.sideEffects.rare.join(", ")}</p>
        </div>
      </div>
      <button class="btn btn-ghost btn-sm" onclick="document.getElementById('medicineDetailWrap').innerHTML=''">Close</button>
    </div>`;
  document.getElementById("medicineDetailWrap").scrollIntoView({ behavior: "smooth", block: "start" });
}
document.getElementById("searchInput").addEventListener("input", (e) => {
  const q = e.target.value.trim().toLowerCase();
  if (!q) { renderSearchResults(MEDICINES); return; }
  const results = MEDICINES.filter(m => [m.name, m.brand, m.generic, m.manufacturer, m.drugClass].join(" ").toLowerCase().includes(q));
  renderSearchResults(results);
});
document.getElementById("searchSuggestions").innerHTML = ["Amoxicillin", "Warfarin", "Ibuprofen", "Metformin", "Sertraline"].map(s => `<button class="tag-chip">${s}</button>`).join("");
document.getElementById("searchSuggestions").addEventListener("click", (e) => {
  const chip = e.target.closest(".tag-chip"); if (!chip) return;
  document.getElementById("searchInput").value = chip.textContent;
  document.getElementById("searchInput").dispatchEvent(new Event("input"));
});
renderSearchResults(MEDICINES);

/* ---------------- Interaction Checker ---------------- */
const interactionSlotState = [null, null, null, null];
function renderInteractionSlots() {
  document.getElementById("interactionSlots").innerHTML = interactionSlotState.map((val, i) => `
    <div class="field" style="margin-bottom:0">
      <label>Medicine ${i + 1}${i < 2 ? " *" : " (optional)"}</label>
      <select class="input interaction-select" data-slot="${i}">
        <option value="">— Select —</option>
        ${MEDICINES.map(m => `<option value="${m.id}" ${val === m.id ? "selected" : ""}>${m.name} ${m.strength}</option>`).join("")}
      </select>
    </div>`).join("");
  document.querySelectorAll(".interaction-select").forEach(sel => sel.addEventListener("change", () => { interactionSlotState[sel.dataset.slot] = sel.value || null; }));
}
renderInteractionSlots();

document.getElementById("checkInteractionBtn").addEventListener("click", () => {
  const chosenAll = interactionSlotState.filter(Boolean);
  const chosen = [...new Set(chosenAll)];
  if (chosenAll.length >= 2 && chosen.length < 2) {
    toast("Please select different medicines to check interactions", "error");
    return;
  }
  if (chosen.length < 2) { toast("Select at least 2 medicines to analyze", "error"); return; }

  const resultsWrap = document.getElementById("interactionResults");
  resultsWrap.innerHTML = `<div class="card card-pad flex items-center gap-12"><div class="skeleton" style="width:32px;height:32px;border-radius:50%"></div><span class="text-sm text-muted">Running AI interaction analysis…</span></div>`;
  setTimeout(() => {
    const pairs = [];
    for (let i = 0; i < chosen.length; i++) for (let j = i + 1; j < chosen.length; j++) pairs.push([chosen[i], chosen[j]]);
    let worst = "safe";
    const cards = pairs.map(([a, b]) => {
      const medA = MEDICINES.find(m => m.id === a), medB = MEDICINES.find(m => m.id === b);
      const inter = lookupInteraction(a, b);
      if (severityRank(inter.severity) > severityRank(worst)) worst = inter.severity;
      const sc = severityToPercentColor(inter.severity);
      const labelMap = { safe: "Safe", low: "Low", moderate: "Moderate", high: "High", life_threatening: "Severe" };
      return `
        <div class="card card-pad mb-16">
          <div class="flex justify-between items-start flex-wrap gap-16 mb-16">
            <div>
              <h3 style="font-size:17px">${medA.name} + ${medB.name}</h3>
              <span class="severity-badge sev-${inter.severity}">${labelMap[inter.severity]} risk</span>
            </div>
            <div class="gauge">${gaugeSVG(sc.pct, sc.color, labelMap[inter.severity][0], "SEVERITY")}</div>
          </div>
          <div class="grid grid-2">
            <div><h4 class="text-sm fw-700 mb-8">Reason</h4><p class="text-sm text-muted">${inter.reason}</p></div>
            <div><h4 class="text-sm fw-700 mb-8">Mechanism</h4><p class="text-sm text-muted">${inter.mechanism}</p></div>
            <div><h4 class="text-sm fw-700 mb-8">Clinical importance</h4><p class="text-sm text-muted">${inter.clinicalImportance}</p></div>
            <div><h4 class="text-sm fw-700 mb-8">Suggested alternative</h4><p class="text-sm text-muted">${inter.alternative}</p></div>
          </div>
          <div class="card card-pad mt-16" style="background:var(--bg-gray)"><p class="text-sm"><strong>Doctor recommendation:</strong> ${inter.doctorRecommendation}</p></div>
        </div>`;
    }).join("");
    resultsWrap.innerHTML = `
      <div class="card card-pad mb-16" style="border-left:4px solid var(--blue)">
        <p class="text-sm"><strong>Overall combination risk:</strong> <span class="severity-badge sev-${worst}">${({safe:"Safe",low:"Low",moderate:"Moderate",high:"High",life_threatening:"Life-threatening"})[worst]}</span></p>
      </div>${cards}`;
  }, 700);
});

/* ---------------- Verification ---------------- */
function renderVerifyResult(record, targetId = "verifyResult") {
  const wrap = document.getElementById(targetId);
  if (!record) {
    wrap.innerHTML = `<div class="empty-state"><div style="font-size:40px">🔍</div>No record found for that batch or medicine name. Try Report Fake Medicine if you suspect a counterfeit.</div>`;
    return;
  }
  const statusColor = { verified: "#0fa968", suspicious: "#d97706", fake: "#dc2626" }[record.status];
  const statusLabel = { verified: "Verified Genuine", suspicious: "Suspicious", fake: "Likely Counterfeit" }[record.status];
  wrap.innerHTML = `
    <div class="card card-pad fade-in">
      <div class="flex justify-between items-start flex-wrap gap-16 mb-16">
        <div>
          <span class="severity-badge sev-${record.status}">${statusLabel}</span>
          <h3 class="mt-16" style="font-size:20px">${record.medicine}</h3>
          <p class="text-sm text-muted mono">Batch ${record.batch}</p>
        </div>
        <div class="gauge">${gaugeSVG(record.riskScore, statusColor, record.riskScore, "RISK")}</div>
      </div>
      <div class="grid grid-2 mb-16">
        <div><h4 class="text-sm fw-700 mb-8">Manufacturer</h4><p class="text-sm text-muted">${record.manufacturer}</p></div>
        <div><h4 class="text-sm fw-700 mb-8">Registration number</h4><p class="text-sm text-muted mono">${record.registrationNumber}</p></div>
        <div><h4 class="text-sm fw-700 mb-8">Manufactured</h4><p class="text-sm text-muted">${record.manufactured}</p></div>
        <div><h4 class="text-sm fw-700 mb-8">Expiry</h4><p class="text-sm text-muted">${record.expiry}</p></div>
        <div><h4 class="text-sm fw-700 mb-8">AI confidence</h4><p class="text-sm text-muted">${record.confidence}%</p></div>
        <div><h4 class="text-sm fw-700 mb-8">Counterfeit risk score</h4><p class="text-sm text-muted">${record.riskScore} / 100</p></div>
      </div>
      ${record.note ? `<div class="card card-pad" style="background:#fff4e0"><p class="text-sm">${record.note}</p></div>` : ""}
    </div>`;
}
document.getElementById("verifyBtn").addEventListener("click", () => {
  const batch = document.getElementById("verifyBatchInput").value.trim().toLowerCase();
  const name = document.getElementById("verifyNameInput").value.trim().toLowerCase();
  if (!batch && !name) { toast("Enter a batch number or medicine name", "error"); return; }
  const found = VERIFICATION_RECORDS.find(r => (batch && r.batch.toLowerCase().includes(batch)) || (name && r.medicine.toLowerCase().includes(name)));
  document.getElementById("verifyResult").innerHTML = `<div class="card card-pad text-sm text-muted">Checking manufacturer registration and batch records…</div>`;
  setTimeout(() => renderVerifyResult(found), 500);
});

/* ---------------- Chatbot ---------------- */
const chatMessagesEl = document.getElementById("chatMessages");
function addChatMessage(text, who) {
  const div = document.createElement("div");
  div.className = `msg ${who} fade-in`;
  div.textContent = text;
  chatMessagesEl.appendChild(div);
  chatMessagesEl.scrollTop = chatMessagesEl.scrollHeight;
}
addChatMessage("Hi! I'm the PharmaShield assistant. Ask me about medicine info, interactions, dosage, or storage.", "bot");
function sendChat() {
  const input = document.getElementById("chatInput");
  const text = input.value.trim();
  if (!text) return;
  addChatMessage(text, "user");
  input.value = "";
  const typing = document.createElement("div");
  typing.className = "msg bot";
  typing.innerHTML = `<div class="typing-dots"><span></span><span></span><span></span></div>`;
  chatMessagesEl.appendChild(typing);
  chatMessagesEl.scrollTop = chatMessagesEl.scrollHeight;
  setTimeout(() => { typing.remove(); addChatMessage(chatbotReply(text), "bot"); }, 650);
}
document.getElementById("chatSendBtn").addEventListener("click", sendChat);
document.getElementById("chatInput").addEventListener("keydown", (e) => { if (e.key === "Enter") sendChat(); });

/* ---------------- Dashboard shell ---------------- */
function setDashPanel(name) {
  document.querySelectorAll(".dash-nav").forEach(b => b.classList.toggle("active", b.dataset.dash === name));
  document.querySelectorAll(".dash-panel").forEach(p => p.classList.add("hidden"));
  const map = { overview: "dashOverview", reminders: "dashReminders", allergies: "dashAllergies", report: "dashReport", compare: "dashCompare", sideeffects: "dashSideeffects", scanner: "dashScanner", admin: "dashAdmin" };
  document.getElementById(map[name]).classList.remove("hidden");
  if (name === "admin") setTimeout(renderAdminCharts, 50);
}
document.querySelectorAll(".dash-nav").forEach(b => b.addEventListener("click", () => setDashPanel(b.dataset.dash)));

document.getElementById("recentSearches").innerHTML = ["Amoxicillin 500mg", "Warfarin 5mg", "Ibuprofen 400mg"].map(s => `<div class="text-sm mb-8">🔍 ${s}</div>`).join("");
document.getElementById("notifList").innerHTML = [
  { c: "#d97706", t: "Aspirin batch flagged suspicious" },
  { c: "#0fa968", t: "Reminder: take Metformin at 8:00 PM" },
  { c: "#1d4ed8", t: "New FAQ added to Interaction Checker" }
].map(n => `<div class="notif-item"><span class="notif-dot" style="background:${n.c}"></span><span class="text-sm">${n.t}</span></div>`).join("");

/* ---------------- Reminders ---------------- */
let reminders = [
  { med: "Metformin 500mg", time: "08:00 AM", taken: true },
  { med: "Atorvastatin 20mg", time: "09:00 PM", taken: false }
];
function renderReminders() {
  document.getElementById("reminderList").innerHTML = reminders.map((r, i) => `
    <div class="card card-pad">
      <div class="flex justify-between items-center mb-8">
        <h4 style="font-size:15px">${r.med}</h4>
        <span class="severity-badge ${r.taken ? "sev-safe" : "sev-moderate"}">${r.taken ? "Taken" : "Pending"}</span>
      </div>
      <p class="text-sm text-muted mb-16">⏰ ${r.time} daily</p>
      <button class="btn btn-sm ${r.taken ? "btn-ghost" : "btn-emerald"}" data-toggle-reminder="${i}">${r.taken ? "Mark as pending" : "Mark as taken"}</button>
    </div>`).join("");
  document.getElementById("dashReminderPreview").innerHTML = reminders.map(r => `<div class="text-sm mb-8">${r.taken ? "✅" : "⏰"} ${r.med} — ${r.time}</div>`).join("");
}
document.getElementById("reminderList").addEventListener("click", (e) => {
  const btn = e.target.closest("[data-toggle-reminder]"); if (!btn) return;
  reminders[btn.dataset.toggleReminder].taken = !reminders[btn.dataset.toggleReminder].taken;
  renderReminders();
});
document.getElementById("addReminderBtn").addEventListener("click", () => {
  reminders.push({ med: "New medicine", time: "12:00 PM", taken: false });
  renderReminders();
  toast("Reminder added");
});
renderReminders();

/* ---------------- Allergy checker ---------------- */
let selectedAllergies = new Set();
document.getElementById("allergyChips").addEventListener("click", (e) => {
  const chip = e.target.closest(".tag-chip"); if (!chip) return;
  chip.classList.toggle("selected");
  const a = chip.dataset.allergy;
  selectedAllergies.has(a) ? selectedAllergies.delete(a) : selectedAllergies.add(a);
  renderAllergyWarning();
});
function renderAllergyWarning() {
  const box = document.getElementById("allergyWarningBox");
  if (!selectedAllergies.size) { box.innerHTML = `<p class="text-sm text-muted">No allergies selected yet. Select any above to enable automatic medicine warnings.</p>`; return; }
  const conflicts = [];
  if (selectedAllergies.has("Penicillin")) conflicts.push("Amoxicillin (penicillin-class antibiotic)");
  if (selectedAllergies.has("NSAIDs")) conflicts.push("Ibuprofen and Aspirin (NSAID-class)");
  box.innerHTML = conflicts.length
    ? `<p class="text-sm mb-8"><strong>⚠️ We'll flag these medicines for you:</strong></p><ul style="padding-left:18px; font-size:13.5px; color:var(--muted)">${conflicts.map(c => `<li>${c}</li>`).join("")}</ul>`
    : `<p class="text-sm text-muted">Saved. None of your current searched medicines conflict with these allergies.</p>`;
}
renderAllergyWarning();

/* ---------------- Report fake medicine ---------------- */
function renderAdminQueueOnly() {
  const body = document.getElementById("adminQueueBody");
  if (body) {
    body.innerHTML = VERIFICATION_RECORDS.map(r => `
      <tr>
        <td class="mono">${r.batch}</td><td>${r.medicine}</td><td>${r.manufacturer}</td>
        <td><span class="severity-badge sev-${r.status}">${r.status}</span></td>
        <td>${r.riskScore}/100</td>
      </tr>`).join("");
  }
}

document.getElementById("reportForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("reportName").value.trim();
  const batch = document.getElementById("reportBatch").value.trim().toUpperCase() || "N/A";
  const manufacturer = document.getElementById("reportManufacturer").value.trim() || "Unknown Manufacturer";
  const desc = document.getElementById("reportDescription").value.trim();

  // Create a new record and insert it at the beginning of verification records
  const newRecord = {
    batch: batch,
    medicine: name,
    manufacturer: manufacturer,
    registrationNumber: "PENDING-REV-" + Math.floor(10000 + Math.random() * 90000),
    manufactured: new Date().toISOString().split('T')[0],
    expiry: "Unknown",
    status: "suspicious",
    riskScore: 75,
    confidence: 80,
    note: `Counterfeit reported by user. Suspicion details: "${desc || 'None'}"`
  };

  VERIFICATION_RECORDS.unshift(newRecord);
  
  // Re-render the admin queue list immediately if it's active
  renderAdminQueueOnly();

  toast("Report submitted — added to Verification queue for admin review!");
  e.target.reset();
});


/* ---------------- Compare medicines ---------------- */
function populateCompareSelects() {
  const opts = MEDICINES.map(m => `<option value="${m.id}">${m.name} ${m.strength}</option>`).join("");
  document.getElementById("compareA").innerHTML = opts;
  document.getElementById("compareB").innerHTML = opts;
  document.getElementById("compareB").selectedIndex = 1;
}
function renderCompareTable() {
  const a = MEDICINES.find(m => m.id === document.getElementById("compareA").value);
  const b = MEDICINES.find(m => m.id === document.getElementById("compareB").value);
  if (!a || !b) return;
  const rows = [
    ["Price (approx.)", `₹${a.price}`, `₹${b.price}`],
    ["Uses", a.uses.join(", "), b.uses.join(", ")],
    ["Generic", a.generic, b.generic],
    ["Manufacturer", a.manufacturer, b.manufacturer],
    ["Common side effects", a.sideEffects.common.join(", "), b.sideEffects.common.join(", ")],
    ["Warnings", a.warnings.join(", "), b.warnings.join(", ")]
  ];
  document.getElementById("compareTableWrap").innerHTML = `
    <div class="table-wrap"><table>
      <thead><tr><th>Attribute</th><th>${a.name}</th><th>${b.name}</th></tr></thead>
      <tbody>${rows.map(r => `<tr><td class="fw-700">${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join("")}</tbody>
    </table></div>`;
}
document.getElementById("compareA").addEventListener("change", renderCompareTable);
document.getElementById("compareB").addEventListener("change", renderCompareTable);
populateCompareSelects();
renderCompareTable();

/* ---------------- Side effect checker ---------------- */
document.getElementById("sideEffectMed").innerHTML = MEDICINES.map(m => `<option value="${m.id}">${m.name} ${m.strength}</option>`).join("");
let selectedSymptoms = new Set();
document.getElementById("symptomChips").addEventListener("click", (e) => {
  const chip = e.target.closest(".tag-chip"); if (!chip) return;
  chip.classList.toggle("selected");
  const s = chip.dataset.symptom;
  selectedSymptoms.has(s) ? selectedSymptoms.delete(s) : selectedSymptoms.add(s);
});
document.getElementById("checkSideEffectBtn").addEventListener("click", () => {
  const med = MEDICINES.find(m => m.id === document.getElementById("sideEffectMed").value);
  const resultEl = document.getElementById("sideEffectResult");
  if (!selectedSymptoms.size) { toast("Select at least one symptom", "error"); return; }
  const emergency = selectedSymptoms.has("swelling");
  const commonMatch = [...selectedSymptoms].some(s => med.sideEffects.common.join(" ").toLowerCase().includes(s));
  resultEl.innerHTML = `
    <div class="card card-pad fade-in">
      ${emergency ? `
        <div class="card card-pad mb-16" style="background:#fde3e3">
          <p class="text-sm"><strong>🚨 Emergency warning:</strong> Swelling or difficulty breathing can indicate a severe allergic reaction. Seek emergency medical care immediately — do not wait.</p>
        </div>` : ""}
      <h3 class="mb-8">${med.name} — symptom analysis</h3>
      <p class="text-sm text-muted mb-16">${commonMatch ? "The symptoms you selected match commonly reported side effects for this medicine." : "The symptoms you selected aren't among the most common reactions — consider whether another medicine or condition could explain them."}</p>
      <div class="grid grid-2 mb-16">
        <div><h4 class="text-sm fw-700 mb-8">Common side effects</h4><p class="text-sm text-muted">${med.sideEffects.common.join(", ")}</p></div>
        <div><h4 class="text-sm fw-700 mb-8">Rare side effects</h4><p class="text-sm text-muted">${med.sideEffects.rare.join(", ")}</p></div>
      </div>
      <p class="text-sm text-muted">This information is educational and not a substitute for professional medical advice.</p>
    </div>`;
});

/* ---------------- Barcode / QR scanner (simulated) ---------------- */
let scanAnim;
function startScanAnim() {
  let y = 0, dir = 1;
  scanAnim = setInterval(() => {
    y += dir * 3;
    if (y > 260 || y < 0) dir *= -1;
    document.getElementById("scanLine").style.top = y + "px";
  }, 20);
}
startScanAnim();
document.getElementById("simulateScanBtn").addEventListener("click", () => {
  const record = VERIFICATION_RECORDS[Math.floor(Math.random() * VERIFICATION_RECORDS.length)];
  const wrap = document.getElementById("scanResult");
  wrap.innerHTML = `<div class="card card-pad text-sm text-muted" id="scanDecoding">Decoding scan…</div><div id="scanResultInner"></div>`;
  setTimeout(() => {
    const decodingEl = document.getElementById("scanDecoding");
    if (decodingEl) decodingEl.remove();
    renderVerifyResult(record, "scanResultInner");
  }, 700);
});


/* ---------------- Admin charts ---------------- */
let chartsRendered = false;
function renderAdminCharts() {
  renderAdminQueueOnly();
  if (chartsRendered) return;

  chartsRendered = true;
  new Chart(document.getElementById("chartSearched"), {
    type: "bar",
    data: {
      labels: ["Amoxicillin", "Warfarin", "Ibuprofen", "Metformin", "Sertraline"],
      datasets: [{ data: [3120, 2740, 2510, 2200, 1830], backgroundColor: "#1d4ed8", borderRadius: 6 }]
    },
    options: { plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, grid: { color: "#eef1f4" } }, x: { grid: { display: false } } } }
  });
  new Chart(document.getElementById("chartCounterfeit"), {
    type: "line",
    data: {
      labels: ["Feb", "Mar", "Apr", "May", "Jun", "Jul"],
      datasets: [{ data: [41, 38, 52, 47, 60, 55], borderColor: "#dc2626", backgroundColor: "rgba(220,38,38,.08)", fill: true, tension: 0.35 }]
    },
    options: { plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, grid: { color: "#eef1f4" } }, x: { grid: { display: false } } } }
  });
}

/* ---------------- Mobile nav toggle (simple) ---------------- */
/* Kept minimal: nav-links collapse on narrow widths via CSS; a hamburger
   could be added here if the deck needs full mobile nav interactions. */
