// =========================================================================
// NUESTRO ESPACIO · PAREJA Y VÍNCULO — PWA Client (Zero personal data)
// =========================================================================

(function () {
  "use strict";

  function ico(name, size) { return window.celIcon ? window.celIcon(name, size || 16) : ""; }

  const STORAGE_URL = "pareja_api_url";
  const STORAGE_PIN = "pareja_api_pin";
  const STORAGE_WHO = "pareja_who_role";
  const STORAGE_MODE = "pareja_night_mode";
  const STORAGE_SEEN_PREFIX = "pareja_seen_v1_";
  const STORAGE_DRAFTS = "pareja_drafts_v1";
  const DRAFT_FIELDS = [
    "p-note", "cw-note", "grat-text",
    "mem-title", "mem-feel-custom", "mem-story",
    "tr-raw", "tr-emo", "tr-fact", "tr-need", "tr-ask",
    "buzon-input",
    "ag-title", "ag-plana", "ag-planb", "ag-off", "ag-slip", "ag-rev",
    "mt-ga", "mt-gb", "mt-well", "mt-topic", "mt-exp", "mt-plan",
    "tr-rule-text", "tr-chk-emo", "tr-chk-10"
  ];

  const OXYTOCIN_RITUALS = [
    { val: "Abrazo de 20 s", icon: "heart_duo" },
    { val: "Regla 2 min al llegar", icon: "home" },
    { val: "Beso de 6 s", icon: "recuerdos" },
    { val: "Risa compartida", icon: "spark" },
    { val: "15 min sin consejos", icon: "coffee" },
    { val: "Gesto de cariño", icon: "recuerdos" }
  ];

  const MEMORY_FEELINGS = [
    { val: "En paz", icon: "recuerdos" },
    { val: "Muchas risas", icon: "spark" },
    { val: "Muy unidos", icon: "heart_duo" },
    { val: "Ilusionados", icon: "hoy" },
    { val: "Cuidados", icon: "leaf" },
    { val: "Relajados", icon: "wave" }
  ];

  const LOVE_CARDS = [
    { blk: "A", q: "¿Qué ha sido lo más cansado o estresante de tu semana fuera de nosotros?" },
    { blk: "A", q: "¿Qué pequeña cosa te ha hecho sonreír o sentir alivio estos últimos días?" },
    { blk: "A", q: "Si mañana tuvieras 3 horas totalmente libres y sin obligaciones, ¿qué harías?" },
    { blk: "A", q: "¿Qué música, película o lugar te transmite paz instantánea últimamente?" },
    { blk: "A", q: "¿Qué es algo de tu trabajo o día a día que sientes que poca gente entiende?" },
    { blk: "A", q: "¿En qué momento del día te sientes con más energía y en cuál más agotado/a?" },
    { blk: "A", q: "¿Qué comida o plan sencillo te apetecería disfrutar esta semana?" },
    { blk: "A", q: "¿Qué te preocupa un poco ahora mismo sobre tu salud, descanso o ánimo?" },
    { blk: "A", q: "¿Qué cualidad tuya te gustaría volver a cuidar más este año?" },
    { blk: "A", q: "¿Qué pequeño gesto mío te hace sentir que te tengo presente?" },
    { blk: "B", q: "¿Cuál es uno de los recuerdos más bonitos que guardas de nosotros dos?" },
    { blk: "B", q: "Cuando estás triste o agobiado/a, ¿prefieres un abrazo en silencio, que te escuche o espacio un rato?" },
    { blk: "B", q: "¿Qué tema te cuesta más sacar conmigo por miedo a que discutamos?" },
    { blk: "B", q: "¿En qué momento reciente te sentiste bien o a gusto a mi lado?" },
    { blk: "B", q: "¿Qué es algo que admiras de mí, aunque últimamente se nos haya olvidado decirlo?" },
    { blk: "B", q: "¿Qué miedo antiguo de tu historia personal crees que a veces se cuela en nuestras peleas?" },
    { blk: "B", q: "¿Cómo sería un domingo ideal y tranquilo para ti dentro de 6 meses?" },
    { blk: "B", q: "¿Qué lugar te haría ilusión conocer juntos en los próximos dos años?" },
    { blk: "B", q: "¿Qué ritual pequeño (de 10 minutos) te gustaría que tuviéramos cada semana?" },
    { blk: "B", q: "Si nuestra relación fuera un hogar, ¿qué tres palabras querrías que se respiraran al entrar?" }
  ];

  const MICRO_DATES = [
    { id: "d1", dur: "10", text: "Café o infusión juntos sin móviles" },
    { id: "d2", dur: "10", text: "Abrazo de 20 segundos al reencontrarse" },
    { id: "d3", dur: "10", text: "Escuchar 2 canciones favoritas juntos" },
    { id: "d4", dur: "10", text: "Masaje de hombros o manos de 5 min" },
    { id: "d5", dur: "10", text: "Estiramiento suave juntos antes de dormir" },
    { id: "d6", dur: "10", text: "Compartir 1 cosa buena del día" },
    { id: "d7", dur: "10", text: "Salir a ver el atardecer o dar una vuelta" },
    { id: "d8", dur: "10", text: "Hacer 1 pregunta del Mapa del Amor" },
    { id: "d9", dur: "30", text: "Paseo de 30 min por un parque nuevo" },
    { id: "d10", dur: "30", text: "Cocinar una receta fácil con música" },
    { id: "d11", dur: "30", text: "Juego de mesa o cartas rápido (2 jugadores)" },
    { id: "d12", dur: "30", text: "Ver 1 episodio de comedia ligera" },
    { id: "d13", dur: "30", text: "Mirar fotos antiguas de buenos viajes" },
    { id: "d14", dur: "30", text: "Leer 15 min un capítulo y comentar 1 idea" },
    { id: "d15", dur: "30", text: "Tomar un helado o merienda improvisada" },
    { id: "d16", dur: "30", text: "Diseñar una lista de música compartida" },
    { id: "d17", dur: "120", text: "Desayuno especial fuera de casa" },
    { id: "d18", dur: "120", text: "Excursión corta a la naturaleza" },
    { id: "d19", dur: "120", text: "Cine o teatro + comentar la película" },
    { id: "d20", dur: "120", text: "Visitar un mercadillo, librería o museo" },
    { id: "d21", dur: "120", text: "Picnic sencillo al aire libre" },
    { id: "d22", dur: "120", text: "Probar un taller o actividad nueva juntos" },
    { id: "d23", dur: "120", text: "Escapada de medio día a un pueblo cercano" },
    { id: "d24", dur: "120", text: "Tarde de spa casero / baño relajante" }
  ];

  let isDemo = false;
  let appData = null;
  let curRole = localStorage.getItem(STORAGE_WHO) || "A";
  let selectedRituals = [];
  let selectedMemFeels = [];
  let pendingMemPhotoData = "";
  let gratKind = "Me gustó hoy";
  let cardFilter = "all";
  let cardIdx = 0;
  let dateDurFilter = "all";
  let bookFilter = "all";
  let openBookId = null;
  let deferredInstallPrompt = null;
  let novShowRecent = false;
  let lastSyncAt = 0;
  let swRegRef = null;

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function todayKey() {
    const d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }

  function getISOWeekNum() {
    const d = new Date();
    const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
    const dayNum = t.getUTCDay() || 7;
    t.setUTCDate(t.getUTCDate() + 4 - dayNum);
    const yearStart = new Date(Date.UTC(t.getUTCFullYear(), 0, 1));
    return Math.ceil((((t - yearStart) / 86400000) + 1) / 7);
  }

  function names() {
    const c = (appData && appData.config) || {};
    return {
      a: c.persona_a || "Sara",
      b: c.persona_b || "Martxe",
      safeWord: c.palabra_seguridad || "TIEMPO"
    };
  }

  function whoClass(name) {
    const n = String(name || "").trim().toLowerCase();
    if (!n) return "";
    const nm = names();
    if (n.indexOf(String(nm.a).toLowerCase()) === 0 || n === "sara") return " by-sara";
    if (n.indexOf(String(nm.b).toLowerCase()) === 0 || n === "martxe") return " by-martxe";
    return "";
  }
  function currentName() {
    const n = names();
    return curRole === "B" ? n.b : n.a;
  }

  function partnerName() {
    const n = names();
    return curRole === "B" ? n.a : n.b;
  }

  function showToast(msg, isError) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.toggle("toast-err", !!isError);
    el.classList.remove("hidden");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.add("hidden"), isError ? 5500 : 2500);
  }

  function setSync(state, msg) {
    const pill = document.getElementById("sync-pill");
    pill.className = "sync-pill " + (state || "");
    document.getElementById("sync-txt").textContent = msg;
    if (state === "error" && msg) {
      showToast("No se pudo guardar (" + msg + "). Tu texto sigue a salvo como borrador.", true);
    }
  }

  function readDrafts() {
    try {
      const obj = JSON.parse(localStorage.getItem(STORAGE_DRAFTS) || "{}");
      return (obj && typeof obj === "object") ? obj : {};
    } catch { return {}; }
  }

  function writeDrafts(obj) {
    try { localStorage.setItem(STORAGE_DRAFTS, JSON.stringify(obj)); } catch {}
  }

  function saveDraftField(id, val) {
    const drafts = readDrafts();
    if (val && String(val).trim()) drafts[id] = val;
    else delete drafts[id];
    writeDrafts(drafts);
  }

  function clearDrafts(ids) {
    if (!ids || !ids.length) return;
    const drafts = readDrafts();
    let changed = false;
    ids.forEach((id) => {
      if (Object.prototype.hasOwnProperty.call(drafts, id)) {
        delete drafts[id];
        changed = true;
      }
    });
    if (changed) writeDrafts(drafts);
  }

  function initDraftAutosave() {
    const drafts = readDrafts();
    let restoredTr = false;
    DRAFT_FIELDS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      if (drafts[id] && !el.value) {
        el.value = drafts[id];
        if (id.startsWith("tr-")) restoredTr = true;
      }
      el.addEventListener("input", () => saveDraftField(id, el.value));
    });
    if (restoredTr && typeof updateTranslatorPreview === "function") {
      updateTranslatorPreview();
    }
  }

  function playGentleBell() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ctx = new AC();
      [330, 528].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = freq;
        const t0 = ctx.currentTime + i * 0.25;
        gain.gain.setValueAtTime(0.001, t0);
        gain.gain.exponentialRampToValueAtTime(0.13, t0 + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.0005, t0 + 1.8);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t0);
        osc.stop(t0 + 1.85);
      });
    } catch {}
  }

  // =========================================================================
  // Default / Preview Dataset (includes Sara & Martxe's agreed Truce rules)
  // =========================================================================
  const DEFAULT_TREGUA_CONFIG = {
    persona_a: "Sara",
    persona_b: "Martxe",
    palabra_seguridad: "TIEMPO",
    tiempo_pausa: "25 – 30 minutos (ampliable)",
    zona_previa: "Estas líneas rojas y el derecho a pedir TIEMPO se aplican también en la zona previa, cuando la discusión aún no ha estallado pero la conversación empieza a ponerse fea.",
    frase_naranja: "Siento que se está poniendo fea la conversación, bajemos un punto antes de entrar en pelea.",
    linea_roja_a_1: "No decir que Martxe se hace la víctima.",
    linea_roja_a_2: "Tratar cada tema individualmente.",
    linea_roja_a_3: "No presuponer, dar espacio a que se entienda él mismo y se explique.",
    linea_roja_b_1: "No subir el tono: voz y tensión.",
    linea_roja_b_2: "No interrumpir.",
    linea_roja_b_3: "No justificar una mala conducta con la del otro.",
    condicion_1: "Estar seguros de que nuestro objetivo va a ser resolver, no seguir batallando, que vamos a juntarnos.",
    condicion_2: "Que ese tiempo sea de autocrítica y volver con esas reflexiones de lo que podría haber hecho mejor o dicho de otra manera, o reconocimiento de daño posible al otro.",
    condicion_3: "Es importante en ese momento saber que nos queremos, que no es mi enemigo/a.",
    condicion_4: "Presunción de inocencia o desconocimiento de daño.",
    condicion_5: "Hacer una reflexión sobre cómo estamos o estábamos cada uno aparte de lo ocurrido."
  };

  function buildDemoData() {
    return {
      meta: { sheetUrl: "", guides: [] },
      config: Object.assign({}, DEFAULT_TREGUA_CONFIG),
      pulses: [
        { date: todayKey(), who: "Sara", clima: 8, seguridad: 8, ternura: 8, estres: 5, rituals: "Abrazo de 20 s", note: "Vista previa interactiva" }
      ],
      gratitudes: [
        { date: todayKey(), from: "Sara y Martxe", to: "Ambos", kind: "Me gustó hoy", text: "Conecta vuestro enlace de Google Drive en Ajustes para sincronizar vuestros recuerdos, acuerdos y guías en ambos móviles." }
      ],
      buzon: [],
      agreements: [
        {
          row: 2, id: "AC-01", date: "15/12/2026", area: "Discusiones",
          title: "Acuerdo de Tregua y Pausa Segura (firmado 15/12)",
          planA: "Palabra clave «TIEMPO». Pausa mínima 25–30 min (ampliable +10/+15 min) con objetivo de resolver y volver con autocrítica.",
          planB: "Aplicar las mismas líneas rojas ya en zona previa cuando la conversación empieza a ponerse fea.",
          offLimits: "Saber que nos queremos y no somos enemigos; presunción de inocencia o desconocimiento de daño.",
          slipClause: "Si sube el tono o se pisa una línea roja, pedir TIEMPO sin perseguir y volver calmados reconociendo la parte propia.",
          confirmed: "Sí (ambos)", reviewDate: "03/01/2027", status: "Vigente"
        }
      ],
      plan: [
        { row: 2, week: "Semana 1", phase: "Fase 1: Tregua", guide: "Guía 01", exercise: "Firmar el Acuerdo de Tregua y pactar palabra TIEMPO", habit: "Respetar toda pausa sin soltar última frase", status: "✓ Hecho", note: "" },
        { row: 3, week: "Semana 2", phase: "Fase 1: Tregua", guide: "Guía 01", exercise: "Mapa de Nuestro Ciclo Negativo", habit: "Usar 1 frase de reparación rápida", status: "En curso", note: "" }
      ],
      meetings: [],
      books: [
        { row: 2, priority: "1 · Empezar ya", title: "Abrázame fuerte (Hold Me Tight)", author: "Dra. Sue Johnson", focus: "EFT · Apego", status: "Por empezar", note: "" },
        { row: 3, priority: "1 · Empezar ya", title: "Siete reglas de oro para vivir en pareja", author: "Dr. John M. Gottman", focus: "Método Gottman", status: "Por empezar", note: "" }
      ],
      extras: []
    };
  }

  // =========================================================================
  // API Client
  // =========================================================================
  function getConfig() {
    return {
      url: (localStorage.getItem(STORAGE_URL) || "").trim(),
      pin: (localStorage.getItem(STORAGE_PIN) || "").trim()
    };
  }

  async function apiGet(customUrl, customPin) {
    const cfg = getConfig();
    const url = (customUrl || cfg.url).trim();
    const pin = (customPin || cfg.pin).trim();
    const ep = url + (url.includes("?") ? "&" : "?") + "action=get&pin=" + encodeURIComponent(pin) + "&_t=" + Date.now();
    const res = await fetch(ep, { method: "GET", redirect: "follow" });
    if (!res.ok) throw new Error("Error HTTP " + res.status);
    const json = await res.json();
    if (!json.ok) throw new Error(json.error || "Error al conectar");
    if (!json.data || !json.data.config || !json.data.config.persona_a) {
      throw new Error("Esta URL pertenece a otra app, no a Nuestro Espacio. Pega la URL correcta de Nuestro Espacio y su PIN.");
    }
    return json.data;
  }

  async function apiPost(payload) {
    if (isDemo) {
      applyDemoMutation(payload);
      return appData;
    }
    const cfg = getConfig();
    const res = await fetch(cfg.url, {
      method: "POST",
      redirect: "follow",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(Object.assign({}, payload, { pin: cfg.pin }))
    });
    if (!res.ok) throw new Error("Error HTTP " + res.status);
    const json = await res.json();
    if (!json.ok) throw new Error(json.error || "Error al guardar");
    return json.data;
  }

  function applyDemoMutation(p) {
    if (!appData) return;
    if (p.action === "savePulse") {
      appData.pulses.push(Object.assign({ date: todayKey() }, p));
    } else if (p.action === "addGratitude") {
      appData.gratitudes.unshift(Object.assign({ date: todayKey() }, p));
    } else if (p.action === "addBuzon") {
      appData.buzon.unshift({ row: appData.buzon.length + 2, id: "BZ-" + (appData.buzon.length + 1), date: todayKey(), who: p.who, kind: p.kind, text: p.text, status: "Pendiente" });
    } else if (p.action === "updateBuzon") {
      const it = appData.buzon.find((x) => x.row === p.row);
      if (it) it.status = p.status;
    } else if (p.action === "addAgreement") {
      appData.agreements.push(Object.assign({ row: appData.agreements.length + 2, id: "AC-0" + (appData.agreements.length + 1), date: todayKey(), status: "Vigente" }, p));
    } else if (p.action === "updateAgreement") {
      const it = appData.agreements.find((x) => x.row === p.row);
      if (it && p.status) it.status = p.status;
    } else if (p.action === "updateWeekPlan") {
      const it = appData.plan.find((x) => x.row === p.row);
      if (it) { if (p.status) it.status = p.status; if (p.note !== undefined) it.note = p.note; }
    } else if (p.action === "saveMeeting") {
      appData.meetings.unshift(Object.assign({ date: todayKey() }, p));
    } else if (p.action === "updateBook") {
      const it = appData.books.find((x) => x.row === p.row);
      if (it && p.status) it.status = p.status;
    } else if (p.action === "saveExtra") {
      const ex = appData.extras.find((x) => x.date === p.date && x.category === p.category && x.detail === p.detail);
      if (ex) ex.value = p.value;
      else appData.extras.push({ date: p.date, category: p.category, detail: p.detail, value: p.value });
    }
  }

  async function loadData() {
    if (isDemo) {
      appData = buildDemoData();
      setSync("", "Modo vista previa");
      renderAll();
      return;
    }
    setSync("saving", "Sincronizando Drive...");
    try {
      appData = await apiGet();
      lastSyncAt = Date.now();
      setSync("", "Sincronizado");
      renderAll();
    } catch (err) {
      setSync("error", err.message);
      const msg = String(err.message || "").toLowerCase();
      if (msg.includes("pin") || msg.includes("otra app")) showSetup(err.message);
    }
  }

  // =========================================================================
  // Night Mode & Navigation
  // =========================================================================
  function applyNightMode(mode) {
    const isNight = mode === "night";
    if (isNight) document.body.setAttribute("data-mode", "night");
    else document.body.removeAttribute("data-mode");
    localStorage.setItem(STORAGE_MODE, isNight ? "night" : "day");
    const meta = document.getElementById("meta-theme-color");
    if (meta) meta.setAttribute("content", isNight ? "#111221" : "#3B3A8C");
    ["btn-night-toggle", "sb-night"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.innerHTML = isNight ? ico("sun", id === "sb-night" ? 21 : 18) : ico("noche", id === "sb-night" ? 21 : 18);
    });
    document.querySelectorAll(".mode-opt").forEach((el) => {
      el.classList.toggle("active", el.dataset.mode === (isNight ? "night" : "day"));
    });
  }

  function showSetup(errMsg) {
    document.getElementById("setup-view").classList.remove("hidden");
    document.getElementById("app-view").classList.add("hidden");
    document.getElementById("bottom-nav").classList.add("hidden");
    const fab = document.getElementById("fab-tregua");
    if (fab) fab.classList.add("hidden");
    const cfg = getConfig();
    if (cfg.url) document.getElementById("cfg-url").value = cfg.url;
    const errBox = document.getElementById("setup-err");
    if (errMsg) { errBox.textContent = errMsg; errBox.classList.remove("hidden"); }
    else errBox.classList.add("hidden");
  }

  function showApp() {
    document.getElementById("setup-view").classList.add("hidden");
    document.getElementById("app-view").classList.remove("hidden");
    document.getElementById("bottom-nav").classList.remove("hidden");
    const fab = document.getElementById("fab-tregua");
    if (fab) fab.classList.remove("hidden");
  }

  function switchTab(tab) {
    document.querySelectorAll(".sb-btn[data-tab], .bnav-btn[data-tab]").forEach((b) => {
      b.classList.toggle("active", b.dataset.tab === tab);
    });
    document.querySelectorAll(".panel").forEach((p) => {
      p.classList.toggle("active", p.id === "tab-" + tab);
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function switchGratSub(sub) {
    document.querySelectorAll("#grat-sub-bar .sub-pill").forEach((x) => {
      x.classList.toggle("active", x.dataset.gsub === sub);
    });
    document.getElementById("gsub-muro").classList.toggle("hidden", sub !== "muro");
    document.getElementById("gsub-recuerdos").classList.toggle("hidden", sub !== "recuerdos");
  }

  function setRole(role) {
    curRole = role === "B" ? "B" : "A";
    localStorage.setItem(STORAGE_WHO, curRole);
    novShowRecent = false;
    renderNames();
    if (appData) renderNovedades();
  }

  // =========================================================================
  // Novedades de pareja (in-app notifications per author)
  // =========================================================================
  function authorRole(name) {
    const n = String(name || "").trim().toLowerCase();
    if (!n) return "";
    const nm = names();
    if (n.indexOf(String(nm.a).toLowerCase()) === 0 || n === "sara") return "A";
    if (n.indexOf(String(nm.b).toLowerCase()) === 0 || n === "martxe") return "B";
    return "";
  }

  function parseDateScore(d) {
    const s = String(d || "").trim();
    if (!s) return 0;
    let m = s.match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (m) return Number(m[1]) * 10000 + Number(m[2]) * 100 + Number(m[3]);
    m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/);
    if (m) return Number(m[3]) * 10000 + Number(m[2]) * 100 + Number(m[1]);
    return 0;
  }

  function daysAgoScore(days) {
    const dt = new Date();
    dt.setDate(dt.getDate() - days);
    return dt.getFullYear() * 10000 + (dt.getMonth() + 1) * 100 + dt.getDate();
  }

  function collectPartnerActivity() {
    if (!appData) return [];
    const targetRole = curRole === "A" ? "B" : "A";
    const items = [];
    let seq = 0;
    const pushIfPartner = (who, item) => {
      if (authorRole(who) !== targetRole) return;
      item.who = who;
      item.score = parseDateScore(item.date);
      item.seq = seq++;
      items.push(item);
    };

    // 1. Pulsos diarios
    (appData.pulses || []).forEach((p, idx) => {
      const note = p.note ? " · " + p.note : "";
      pushIfPartner(p.who, {
        id: "pulse|" + (p.date || "") + "|" + (p.who || "") + "|" + p.clima + "-" + p.seguridad + "-" + p.ternura + "-" + p.estres + "|" + String(p.note || "").slice(0, 24),
        icon: "thermometer",
        kind: "Pulso diario",
        date: p.date || "",
        text: "Clima " + p.clima + "/10 · Ternura " + p.ternura + "/10" + note,
        tab: "hoy",
        scrollId: "pulse-recent-list",
        order: idx
      });
    });

    // 2. Notas de gratitud
    (appData.gratitudes || []).forEach((g, idx) => {
      pushIfPartner(g.from, {
        id: "grat|" + (g.date || "") + "|" + (g.from || "") + "|" + String(g.text || "").slice(0, 40),
        icon: "recuerdos",
        kind: g.kind || "Gratitud",
        date: g.date || "",
        text: "«" + String(g.text || "").slice(0, 90) + "»",
        tab: "gratitud",
        sub: "muro",
        order: idx
      });
    });

    // 3. Buzón / Inicio Suave
    (appData.buzon || []).forEach((it, idx) => {
      pushIfPartner(it.who, {
        id: "buzon|" + (it.id || it.row || idx) + "|" + (it.date || "") + "|" + String(it.text || "").slice(0, 32),
        icon: "inbox",
        kind: it.kind || "Buzón",
        date: it.date || "",
        text: String(it.text || "").slice(0, 90),
        tab: "dialogo",
        scrollId: "buzon-list",
        order: idx
      });
    });

    // 4. Extras: Recuerdos, Emociones, Treguas, Ejercicios de libros
    (appData.extras || []).forEach((e, idx) => {
      const cat = String(e.category || "");
      if (cat === "Recuerdo") {
        let m = null;
        try { m = JSON.parse(e.value); } catch {}
        if (m) {
          pushIfPartner(m.who, {
            id: "mem|" + (e.detail || m.date || idx) + "|" + String(m.title || "").slice(0, 32),
            icon: "camera",
            kind: "Recuerdo feliz",
            date: m.date || e.date || "",
            text: (m.title || "Nuevo recuerdo") + (m.text ? " · " + String(m.text).slice(0, 60) : ""),
            tab: "gratitud",
            sub: "recuerdos",
            order: idx
          });
        }
      } else if (cat === "Emocion") {
        let obj = null;
        try { obj = JSON.parse(e.value); } catch {}
        if (obj) {
          const note = obj.note ? " · " + String(obj.note).slice(0, 55) : "";
          pushIfPartner(obj.who, {
            id: "emo|" + (e.date || "") + "|" + (e.detail || idx) + "|" + (obj.out || ""),
            icon: "wheel",
            kind: "Emoción compartida",
            date: e.date || "",
            text: (obj.core || "") + " → " + (obj.out || obj.mid || "") + " (" + (obj.intensity || 6) + "/10)" + note,
            tab: "hoy",
            scrollId: "cw-recent-list",
            order: idx
          });
        }
      } else if (cat === "Tregua") {
        const val = String(e.value || "");
        const parts = val.split("·");
        const who = parts.length > 1 ? parts[parts.length - 1].trim() : "";
        pushIfPartner(who, {
          id: "tregua|" + (e.date || "") + "|" + (e.detail || "") + "|" + val.slice(0, 32),
          icon: "tregua",
          kind: "Pausa segura",
          date: e.date || "",
          text: val,
          tab: "hoy",
          order: idx
        });
      } else if (cat === "LibroEj") {
        let obj = null;
        try { obj = JSON.parse(e.value); } catch {}
        if (obj && obj.by) {
          const bk = (window.COUPLE_BOOKS || []).find((b) => b.id === e.detail);
          pushIfPartner(obj.by, {
            id: "book|" + (e.detail || "") + "|" + (obj.updated || e.date || "") + "|" + obj.by,
            icon: "libros",
            kind: "Ejercicio de libro",
            date: obj.updated || e.date || "",
            text: bk ? bk.title : ("Libro " + (e.detail || "")),
            tab: "reunion",
            scrollId: "books-list",
            order: idx
          });
        }
      }
    });

    items.sort((a, b) => (b.score - a.score) || (b.order - a.order) || (b.seq - a.seq));
    return items;
  }

  function getSeenSet(role, allItems) {
    const key = STORAGE_SEEN_PREFIX + role;
    const raw = localStorage.getItem(key);
    if (raw === null) {
      // Primera vez en v12: marcar historial antiguo como visto y dejar como novedades hasta 3 recientes (últimos 7 días)
      const cutoff = daysAgoScore(7);
      const keepUnread = new Set();
      for (let i = 0; i < allItems.length && keepUnread.size < 3; i++) {
        if (allItems[i].score >= cutoff) keepUnread.add(allItems[i].id);
      }
      const initSeen = allItems.filter((it) => !keepUnread.has(it.id)).map((it) => it.id);
      try { localStorage.setItem(key, JSON.stringify(initSeen.slice(-400))); } catch {}
      return new Set(initSeen);
    }
    try {
      const arr = JSON.parse(raw);
      return new Set(Array.isArray(arr) ? arr : []);
    } catch {
      return new Set();
    }
  }

  function markSeenIds(role, ids) {
    const key = STORAGE_SEEN_PREFIX + role;
    let arr = [];
    try { arr = JSON.parse(localStorage.getItem(key) || "[]"); } catch { arr = []; }
    if (!Array.isArray(arr)) arr = [];
    const set = new Set(arr);
    ids.forEach((id) => set.add(id));
    try { localStorage.setItem(key, JSON.stringify(Array.from(set).slice(-400))); } catch {}
  }

  function navigateToNovedad(it) {
    if (it.tab) switchTab(it.tab);
    if (it.sub === "muro" || it.sub === "recuerdos") switchGratSub(it.sub);
    if (it.scrollId) {
      setTimeout(() => {
        const target = document.getElementById(it.scrollId);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 120);
    }
  }

  function renderNovedades() {
    const card = document.getElementById("novedades-card");
    const bell = document.getElementById("btn-nov-bell");
    const badge = document.getElementById("nov-bell-cnt");
    if (!card || !bell || !badge || !appData) return;

    const pName = partnerName();
    const pCls = whoClass(pName).trim(); // "by-sara" o "by-martxe"
    const allItems = collectPartnerActivity();
    const seen = getSeenSet(curRole, allItems);
    const unread = allItems.filter((it) => !seen.has(it.id));

    bell.classList.remove("by-sara", "by-martxe", "has-unread");
    if (unread.length > 0) {
      badge.textContent = unread.length > 9 ? "9+" : String(unread.length);
      badge.classList.remove("hidden");
      bell.classList.add("has-unread");
      if (pCls) bell.classList.add(pCls);
      bell.title = unread.length + " novedad(es) de " + pName;
    } else {
      badge.classList.add("hidden");
      bell.title = "Actividad reciente de " + pName;
    }

    card.classList.remove("by-sara", "by-martxe");
    if (pCls) card.classList.add(pCls);

    const shouldShow = unread.length > 0 || novShowRecent;
    card.classList.toggle("hidden", !shouldShow);
    if (!shouldShow) return;

    const titleEl = document.getElementById("nov-title");
    const subEl = document.getElementById("nov-sub");
    const markBtn = document.getElementById("btn-nov-mark-all");
    const listEl = document.getElementById("nov-list");

    const showingUnread = unread.length > 0;
    const shown = showingUnread ? unread.slice(0, 6) : allItems.slice(0, 4);

    if (showingUnread) {
      titleEl.textContent = "Novedades de " + pName + " (" + unread.length + ")";
      subEl.textContent = "Toca cualquier aviso para ir directo, o márcalo como visto.";
      markBtn.textContent = "Marcar visto";
    } else {
      titleEl.textContent = "Actividad reciente de " + pName;
      subEl.textContent = allItems.length
        ? "Todo al día · Esto es lo último que añadió " + pName + "."
        : "Todavía no hay anotaciones registradas de " + pName + ".";
      markBtn.textContent = "Cerrar";
    }

    listEl.innerHTML = "";
    if (!shown.length) {
      listEl.innerHTML = '<div class="muted-note">Cuando ' + esc(pName) + ' añada un pulso, una gratitud, una emoción o un recuerdo, te saldrá aquí automáticamente.</div>';
      return;
    }

    shown.forEach((it) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "nov-item" + (showingUnread ? " is-new" : "");
      btn.innerHTML =
        '<span class="nov-item-ico">' + ico(it.icon, 16) + '</span>' +
        '<span class="nov-item-body">' +
          '<span class="nov-item-top"><strong>' + esc(it.kind) + '</strong><span>' + esc(it.date) + '</span></span>' +
          '<span class="nov-item-txt">' + esc(it.text) + '</span>' +
        '</span>';
      btn.onclick = () => {
        if (showingUnread) markSeenIds(curRole, [it.id]);
        novShowRecent = false;
        renderNovedades();
        navigateToNovedad(it);
      };
      listEl.appendChild(btn);
    });

    if (showingUnread && unread.length > 6) {
      const more = document.createElement("div");
      more.className = "nov-more";
      more.textContent = "+ " + (unread.length - 6) + " novedad(es) más";
      listEl.appendChild(more);
    }
  }

  // =========================================================================
  // Renderers
  // =========================================================================
  function renderNames() {
    const n = names();
    document.getElementById("who-btn-a").textContent = n.a;
    document.getElementById("who-btn-b").textContent = n.b;
    document.getElementById("who-btn-a").classList.toggle("active", curRole === "A");
    document.getElementById("who-btn-b").classList.toggle("active", curRole === "B");

    document.getElementById("top-safe-word").textContent = n.safeWord;
    document.getElementById("hero-safe-word").textContent = n.safeWord;
    const fabSw = document.getElementById("fab-safe-word");
    if (fabSw) fabSw.textContent = n.safeWord;
    document.getElementById("tr-safe-word").textContent = n.safeWord;
    document.getElementById("pulse-who-badge").textContent = "Escribiendo como " + currentName();
    document.getElementById("grat-from-to").textContent = "De " + currentName() + " para " + partnerName();
    const memBadge = document.getElementById("mem-who-badge");
    if (memBadge) memBadge.textContent = "Añade " + currentName();

    document.getElementById("lbl-lp-a-act").textContent = "2. Qué hace " + n.a + " en superficie";
    document.getElementById("lbl-lp-a-feel").textContent = "3. Qué emoción tierna siente " + n.a + " debajo";
    document.getElementById("lbl-lp-b-act").textContent = "4. Qué hace " + n.b + " en respuesta";
    document.getElementById("lbl-lp-b-feel").textContent = "5. Qué emoción tierna siente " + n.b + " debajo";
    document.getElementById("lbl-mt-ga").innerHTML = ico("recuerdos", 15) + " 3 agradecimientos de " + esc(n.a);
    document.getElementById("lbl-mt-gb").innerHTML = ico("recuerdos", 15) + " 3 agradecimientos de " + esc(n.b);
  }

  function renderAll() {
    if (!appData) return;
    renderNames();
    const sheetUrl = appData.meta && appData.meta.sheetUrl;
    ["sheet-direct-link", "modal-sheet-link"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        if (sheetUrl) { el.href = sheetUrl; el.classList.remove("hidden"); }
        else el.classList.add("hidden");
      }
    });

    renderNovedades();
    renderHoy();
    renderGratitude();
    renderMemories();
    renderBuzon();
    renderAgreements();
    renderPlan12();
    renderLoveCard();
    renderMicroDates();
    renderLoopMap();
    renderReunionAndGuides();
    renderTreguaContent();
    if (window.CoupleWheel) window.CoupleWheel.render();
  }

  function renderHoy() {
    const n = names();
    try {
      document.getElementById("hoy-date").textContent = new Intl.DateTimeFormat("es-ES", {
        weekday: "long", day: "numeric", month: "long"
      }).format(new Date()).toUpperCase();
    } catch {}

    // Turn 50/50 (even/odd ISO week)
    const wk = getISOWeekNum();
    const turnOwner = wk % 2 === 0 ? n.a : n.b;
    document.getElementById("hoy-turn-badge").innerHTML = ico("scale", 14) + " Turno: " + esc(turnOwner);
    document.getElementById("turn-who-txt").textContent = turnOwner + " propone el micro-plan agradable y recuerda la reunión";
    document.getElementById("turn-week-num").textContent = "Sem. " + wk + (wk % 2 === 0 ? " (Par)" : " (Impar)");

    // Latest keepsake gratitude
    const grats = appData.gratitudes || [];
    if (grats.length) {
      const g = grats[0];
      document.getElementById("keepsake-quote").textContent = "«" + g.text + "»";
      document.getElementById("keepsake-meta").textContent = g.kind + " · De " + g.from + " · " + g.date;
    }

    // Oxytocin chips
    const oxBox = document.getElementById("oxytocin-chips");
    oxBox.innerHTML = "";
    OXYTOCIN_RITUALS.forEach((r) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chip" + (selectedRituals.includes(r.val) ? " active" : "");
      btn.innerHTML = ico(r.icon, 14) + " " + esc(r.val);
      btn.onclick = () => {
        if (selectedRituals.includes(r.val)) selectedRituals = selectedRituals.filter((x) => x !== r.val);
        else selectedRituals.push(r.val);
        renderHoy();
      };
      oxBox.appendChild(btn);
    });

    // Pulse SVG chart & recent list
    const pulses = appData.pulses || [];
    const avgBadge = document.getElementById("pulse-avg-badge");
    const chartBox = document.getElementById("pulse-chart-svg");
    const listBox = document.getElementById("pulse-recent-list");

    if (!pulses.length) {
      avgBadge.textContent = "Sin registros aún";
      chartBox.innerHTML = '<div class="muted-note" style="text-align:center;padding:12px;">Cuando guardéis vuestros primeros pulsos diarios, aquí veréis vuestra curva de clima y seguridad.</div>';
      listBox.innerHTML = "";
      return;
    }

    const recent = pulses.slice(-10);
    const avgClima = (recent.reduce((s, p) => s + (p.clima || 0), 0) / recent.length).toFixed(1).replace(".", ",");
    avgBadge.textContent = "Clima medio: " + avgClima + " / 10";

    const W = Math.max(300, recent.length * 46);
    const H = 120;
    const padX = 24, padY = 18;
    const stepX = recent.length > 1 ? (W - padX * 2) / (recent.length - 1) : 0;
    const yOf = (v) => H - padY - ((Math.max(1, Math.min(10, v)) - 1) / 9) * (H - padY * 2);

    const ptsClima = recent.map((p, i) => (padX + i * stepX).toFixed(1) + "," + yOf(p.clima).toFixed(1)).join(" ");
    const ptsSeg = recent.map((p, i) => (padX + i * stepX).toFixed(1) + "," + yOf(p.seguridad).toFixed(1)).join(" ");

    let svg = '<svg width="100%" viewBox="0 0 ' + W + ' ' + H + '" style="display:block;max-height:135px;">';
    [2, 5, 8, 10].forEach((v) => {
      const y = yOf(v).toFixed(1);
      svg += '<line x1="12" y1="' + y + '" x2="' + (W - 12) + '" y2="' + y + '" stroke="rgba(100,95,130,0.18)" stroke-dasharray="3,3"/>';
    });
    if (recent.length > 1) {
      svg += '<polyline fill="none" stroke="#8B5CF6" stroke-width="2.2" stroke-dasharray="4,3" points="' + ptsSeg + '"/>';
      svg += '<polyline fill="none" stroke="#4A3F9E" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" points="' + ptsClima + '"/>';
    }
    recent.forEach((p, i) => {
      const x = (padX + i * stepX).toFixed(1);
      svg += '<circle cx="' + x + '" cy="' + yOf(p.clima).toFixed(1) + '" r="4.5" fill="#4A3F9E" stroke="#FFF" stroke-width="1.5"/>';
      svg += '<text x="' + x + '" y="' + (H - 3) + '" text-anchor="middle" font-size="9" fill="#645F82">' + esc(String(p.date).slice(5)) + '</text>';
    });
    svg += '</svg>';
    chartBox.innerHTML = svg;

    listBox.innerHTML = recent.slice().reverse().slice(0, 5).map((p) =>
      '<div class="pr-item' + whoClass(p.who) + '">' +
        '<div class="pr-head"><span>' + esc(p.who) + ' · ' + esc(p.date) + '</span><span>' + ico('heart_duo', 13) + ' ' + p.clima + ' · ' + ico('tregua', 13) + ' ' + p.seguridad + ' · ' + ico('recuerdos', 13) + ' ' + p.ternura + ' · ' + ico('spiral', 13) + ' ' + p.estres + '</span></div>' +
        (p.rituals ? '<div style="font-size:11.5px;color:var(--ok);">' + esc(p.rituals) + '</div>' : '') +
        (p.note ? '<div style="margin-top:2px;">' + esc(p.note) + '</div>' : '') +
      '</div>'
    ).join("");
  }

  function renderGratitude() {
    const grats = appData.gratitudes || [];
    document.getElementById("grat-count-badge").textContent = grats.length + (grats.length === 1 ? " nota" : " notas");
    const wall = document.getElementById("grat-wall");
    if (!grats.length) {
      wall.innerHTML = '<div class="muted-note">Dejad hoy vuestra primera nota bonita aquí arriba.</div>';
      return;
    }
    wall.innerHTML = grats.map((g) =>
      '<div class="grat-card' + whoClass(g.from) + '">' +
        '<div class="grat-top"><span class="badge badge-soft">' + esc(g.kind) + '</span><span class="grat-foot">' + esc(g.date) + '</span></div>' +
        '<div class="grat-body">«' + esc(g.text) + '»</div>' +
        '<div class="grat-foot">De ' + esc(g.from) + ' para ' + esc(g.to) + '</div>' +
      '</div>'
    ).join("");
  }

  function renderMemoryFeelChips() {
    const box = document.getElementById("mem-feel-chips");
    if (!box) return;
    box.innerHTML = "";
    MEMORY_FEELINGS.forEach((f) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chip" + (selectedMemFeels.includes(f.val) ? " active" : "");
      btn.innerHTML = ico(f.icon, 14) + " " + esc(f.val);
      btn.onclick = () => {
        if (selectedMemFeels.includes(f.val)) selectedMemFeels = selectedMemFeels.filter((x) => x !== f.val);
        else selectedMemFeels.push(f.val);
        renderMemoryFeelChips();
      };
      box.appendChild(btn);
    });
  }

  function compressPhotoFile(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("No se pudo leer la imagen."));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error("Formato de imagen no soportado."));
        img.onload = () => {
          const attempts = [
            { maxW: 560, q: 0.68 },
            { maxW: 460, q: 0.54 },
            { maxW: 360, q: 0.42 },
            { maxW: 280, q: 0.35 }
          ];
          let dataUrl = "";
          for (const a of attempts) {
            const scale = Math.min(1, a.maxW / Math.max(img.width, img.height));
            const canvas = document.createElement("canvas");
            canvas.width = Math.max(1, Math.round(img.width * scale));
            canvas.height = Math.max(1, Math.round(img.height * scale));
            const ctx = canvas.getContext("2d");
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            dataUrl = canvas.toDataURL("image/jpeg", a.q);
            if (dataUrl.length <= 42000) break;
          }
          resolve(dataUrl);
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function shrinkDataUrlToLimit(dataUrl, maxChars) {
    return new Promise((resolve) => {
      if (!dataUrl || dataUrl.length <= maxChars) { resolve(dataUrl); return; }
      const img = new Image();
      img.onerror = () => resolve(dataUrl);
      img.onload = () => {
        const attempts = [
          { maxW: 360, q: 0.48 },
          { maxW: 280, q: 0.38 },
          { maxW: 220, q: 0.32 },
          { maxW: 160, q: 0.28 }
        ];
        let out = dataUrl;
        for (const a of attempts) {
          const scale = Math.min(1, a.maxW / Math.max(img.width, img.height));
          const canvas = document.createElement("canvas");
          canvas.width = Math.max(1, Math.round(img.width * scale));
          canvas.height = Math.max(1, Math.round(img.height * scale));
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          out = canvas.toDataURL("image/jpeg", a.q);
          if (out.length <= maxChars) break;
        }
        resolve(out);
      };
      img.src = dataUrl;
    });
  }

  function openPhotoModal(src, caption) {
    document.getElementById("photo-modal-img").src = src;
    document.getElementById("photo-modal-cap").textContent = caption || "";
    document.getElementById("photo-modal").classList.remove("hidden");
  }

  function renderMemories() {
    renderMemoryFeelChips();
    const dateInp = document.getElementById("mem-date");
    if (dateInp && !dateInp.value) dateInp.value = todayKey();

    const raw = ((appData && appData.extras) || []).filter((x) => x.category === "Recuerdo");
    const items = [];
    raw.forEach((r) => {
      try {
        const obj = JSON.parse(r.value);
        if (obj && obj.title && !obj.deleted) {
          items.push(Object.assign({ id: r.detail, date: obj.date || r.date }, obj));
        }
      } catch {}
    });
    items.sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));

    const cntBadge = document.getElementById("mem-count-badge");
    if (cntBadge) cntBadge.textContent = items.length + (items.length === 1 ? " recuerdo" : " recuerdos");

    const wall = document.getElementById("mem-wall");
    if (!wall) return;
    if (!items.length) {
      wall.innerHTML = '<div class="muted-note" style="grid-column:1/-1;">Guardad aquí vuestro primer recuerdo feliz: qué hicisteis, cuándo fue, cómo os sentisteis y una foto si tenéis.</div>';
      return;
    }
    wall.innerHTML = "";
    items.forEach((m) => {
      const card = document.createElement("div");
      card.className = "mem-card" + whoClass(m.who);
      const feelsHtml = (m.feelings || []).map((f) => '<span class="mem-feel-pill">' + esc(f) + '</span>').join(" ");
      card.innerHTML =
        (m.photo ? '<img class="mem-card-img" src="' + m.photo + '" alt="' + esc(m.title) + '" />' : '') +
        '<div class="mem-card-body">' +
          '<div class="row-between">' +
            '<span class="badge badge-soft">' + ico('calendar', 13) + ' ' + esc(m.date) + '</span>' +
            '<span class="grat-foot">Por ' + esc(m.who || "Sara y Martxe") + '</span>' +
          '</div>' +
          '<div class="mem-card-title">' + esc(m.title) + '</div>' +
          (feelsHtml ? '<div class="chip-grid">' + feelsHtml + '</div>' : '') +
          '<div class="mem-card-story">' + esc(m.story) + '</div>' +
        '</div>';
      const imgEl = card.querySelector(".mem-card-img");
      if (imgEl) {
        imgEl.onclick = () => openPhotoModal(m.photo, m.title + " · " + m.date);
      }
      wall.appendChild(card);
    });
  }

  function renderBuzon() {
    const list = appData.buzon || [];
    const pend = list.filter((x) => x.status !== "Tratado");
    document.getElementById("buzon-cnt").textContent = pend.length + (pend.length === 1 ? " pendiente" : " pendientes");
    const box = document.getElementById("buzon-list");
    if (!list.length) {
      box.innerHTML = '<div class="muted-note" style="text-align:center;">Buzón despejado ' + ico('spark', 14) + '</div>';
      return;
    }
    box.innerHTML = "";
    list.forEach((it) => {
      const isDone = it.status === "Tratado";
      const row = document.createElement("div");
      row.className = "item-row" + whoClass(it.who) + (isDone ? " done" : "");
      row.innerHTML =
        '<div style="flex:1;">' +
          '<div style="font-size:11.5px;font-weight:800;color:var(--muted);">' + esc(it.who) + ' · ' + esc(it.date) + ' · ' + esc(it.kind) + '</div>' +
          '<div style="font-size:13px;margin-top:2px;">' + esc(it.text) + '</div>' +
        '</div>' +
        '<button type="button" class="btn-soft">' + (isDone ? "✓ Tratado" : "Marcar tratado") + '</button>';
      row.querySelector("button").onclick = async () => {
        setSync("saving", "Actualizando buzón...");
        try {
          appData = await apiPost({ action: "updateBuzon", row: it.row, status: isDone ? "Pendiente" : "Tratado" });
          setSync("", "Sincronizado");
          renderAll();
        } catch (err) { setSync("error", err.message); }
      };
      box.appendChild(row);
    });
  }

  function renderAgreements() {
    const all = appData.agreements || [];
    const active = all.filter((a) => a.status !== "Superado");
    const won = all.filter((a) => a.status === "Superado");

    const actBox = document.getElementById("agreements-active-list");
    actBox.innerHTML = "";
    if (!active.length) {
      actBox.innerHTML = '<div class="card"><div class="muted-note">Aún no hay acuerdos activos.</div></div>';
    } else {
      active.forEach((a) => {
        const card = document.createElement("div");
        card.className = "ag-card";
        card.innerHTML =
          '<div class="row-between">' +
            '<div><span class="badge badge-soft">' + esc(a.id) + ' · ' + esc(a.area) + '</span> <span class="badge badge-ok">' + esc(a.status) + '</span></div>' +
            '<span style="font-size:11.5px;color:var(--muted);font-weight:700;">Revisión: ' + esc(a.reviewDate || "Sin fecha") + '</span>' +
          '</div>' +
          '<h3 style="font-size:16.5px;font-weight:800;margin-top:8px;">' + esc(a.title) + '</h3>' +
          '<div class="ag-grid">' +
            '<div class="ag-box"><strong>' + ico('check', 14) + ' Plan A (Acuerdo exacto)</strong>' + esc(a.planA) + '</div>' +
            '<div class="ag-box"><strong>' + ico('noche', 14) + ' Plan B (Días agotados)</strong>' + esc(a.planB || "—") + '</div>' +
            '<div class="ag-box"><strong>' + ico('lock', 14) + ' Fuera de debate</strong>' + esc(a.offLimits || "—") + '</div>' +
            '<div class="ag-box"><strong>' + ico('bandaid', 14) + ' Cláusula de tropiezo</strong>' + esc(a.slipClause || "—") + '</div>' +
          '</div>' +
          '<div class="row-between">' +
            '<span style="font-size:11.5px;color:var(--muted);">Confirmado en frío 24h: <strong>' + esc(a.confirmed) + '</strong></span>' +
            '<button type="button" class="btn-soft">' + ico('trophy', 15) + ' Pasar a Bucle Superado</button>' +
          '</div>';
        card.querySelector("button").onclick = async () => {
          setSync("saving", "Actualizando acuerdo...");
          try {
            appData = await apiPost({ action: "updateAgreement", row: a.row, status: "Superado" });
            setSync("", "Sincronizado");
            showToast("¡Consolidado como bucle superado!");
            renderAll();
          } catch (err) { setSync("error", err.message); }
        };
        actBox.appendChild(card);
      });
    }

    document.getElementById("ag-won-cnt").textContent = won.length + " superados";
    const wonBox = document.getElementById("agreements-won-list");
    if (!won.length) {
      wonBox.innerHTML = '<div class="muted-note">Cuando consolidéis un acuerdo tras su revisión, aparecerá aquí como prueba de vuestro avance.</div>';
    } else {
      wonBox.innerHTML = won.map((a) =>
        '<div class="item-row"><div><strong>' + ico('trophy', 15) + ' ' + esc(a.title) + '</strong><div style="font-size:12px;color:var(--muted);margin-top:2px;">' + esc(a.planA) + '</div></div></div>'
      ).join("");
    }
  }

  function renderPlan12() {
    const plan = appData.plan || [];
    const doneCnt = plan.filter((p) => p.status === "✓ Hecho").length;
    document.getElementById("plan12-prog-txt").textContent = doneCnt + " / " + (plan.length || 12);
    document.getElementById("plan12-bar").style.width = Math.round((doneCnt / Math.max(1, plan.length)) * 100) + "%";

    const box = document.getElementById("plan12-list");
    box.innerHTML = "";
    plan.forEach((p) => {
      const isDone = p.status === "✓ Hecho";
      const row = document.createElement("div");
      row.className = "item-row" + (isDone ? " done" : "");
      row.innerHTML =
        '<div style="flex:1;">' +
          '<div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-bottom:3px;">' +
            '<strong style="font-size:13px;">' + esc(p.week) + '</strong>' +
            '<span class="badge badge-soft">' + esc(p.phase) + '</span>' +
            '<span style="font-size:11px;color:var(--muted);">' + esc(p.guide) + '</span>' +
          '</div>' +
          '<div style="font-size:13px;font-weight:700;">' + esc(p.exercise) + '</div>' +
          '<div style="font-size:11.5px;color:var(--muted);margin-top:2px;">' + ico('spark', 13) + ' Hábito: ' + esc(p.habit) + '</div>' +
          (p.note ? '<div style="font-size:11.5px;color:var(--ok);margin-top:3px;">' + ico('feather', 13) + ' ' + esc(p.note) + '</div>' : '') +
        '</div>' +
        '<button type="button" class="btn-soft">' + (isDone ? "✓ Hecho" : "Marcar hecho") + '</button>';
      row.querySelector("button").onclick = async () => {
        setSync("saving", "Guardando progreso...");
        try {
          appData = await apiPost({ action: "updateWeekPlan", row: p.row, status: isDone ? "En curso" : "✓ Hecho" });
          setSync("", "Sincronizado");
          showToast(isDone ? "Semana marcada en curso" : "¡Ejercicio semanal completado!");
          renderAll();
        } catch (err) { setSync("error", err.message); }
      };
      box.appendChild(row);
    });
  }

  function renderLoveCard() {
    const pool = LOVE_CARDS.filter((c) => cardFilter === "all" || c.blk === cardFilter);
    const idx = ((cardIdx % pool.length) + pool.length) % pool.length;
    const card = pool[idx];
    document.getElementById("card-block-lbl").textContent = card.blk === "A" ? "Bloque A · Hoy y ahora (suave)" : "Bloque B · Vínculo y futuro";
    document.getElementById("card-num-lbl").textContent = "Tarjeta " + (idx + 1) + " / " + pool.length;
    document.getElementById("love-card-q").textContent = "«" + card.q + "»";
  }

  function getDoneDatesSet() {
    const ex = ((appData && appData.extras) || []).find((x) => x.category === "Citas" && x.detail === "Hechas");
    try { return new Set(JSON.parse(ex ? ex.value : "[]")); } catch { return new Set(); }
  }

  function renderMicroDates() {
    const doneSet = getDoneDatesSet();
    const pool = MICRO_DATES.filter((d) => dateDurFilter === "all" || d.dur === dateDurFilter);
    const grid = document.getElementById("dates-grid");
    grid.innerHTML = "";
    pool.forEach((d) => {
      const isDone = doneSet.has(d.id);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "date-tile" + (isDone ? " done" : "");
      const durLbl = d.dur === "10" ? "10–20m" : d.dur === "30" ? "30–60m" : "1–3h";
      btn.innerHTML = '<span>' + (isDone ? ico('check', 16) : ico('ejercicios', 16)) + '</span><span style="flex:1;">' + esc(d.text) + '</span><span class="badge badge-soft">' + durLbl + '</span>';
      btn.onclick = async () => {
        if (doneSet.has(d.id)) doneSet.delete(d.id);
        else doneSet.add(d.id);
        setSync("saving", "Guardando cita...");
        try {
          appData = await apiPost({ action: "saveExtra", date: "config", category: "Citas", detail: "Hechas", value: JSON.stringify(Array.from(doneSet)) });
          setSync("", "Sincronizado");
          renderMicroDates();
        } catch (err) { setSync("error", err.message); }
      };
      grid.appendChild(btn);
    });
  }

  function renderLoopMap() {
    const ex = ((appData && appData.extras) || []).find((x) => x.category === "CicloNegativo" && x.detail === "Mapa");
    if (!ex) return;
    try {
      const obj = JSON.parse(ex.value);
      [["lp-name", "name"], ["lp-spark", "spark"], ["lp-a-act", "aAct"], ["lp-a-feel", "aFeel"], ["lp-b-act", "bAct"], ["lp-b-feel", "bFeel"]].forEach(([id, k]) => {
        const el = document.getElementById(id);
        if (el && document.activeElement !== el) el.value = obj[k] || "";
      });
    } catch {}
  }

  function renderReunionAndGuides() {
    // Meetings history
    const mBox = document.getElementById("meetings-history");
    const meetings = appData.meetings || [];
    if (!meetings.length) {
      mBox.innerHTML = '<div class="muted-note">Aquí aparecerá el histórico de vuestras reuniones semanales «Estado de Nosotros».</div>';
    } else {
      mBox.innerHTML = meetings.slice(0, 6).map((m) =>
        '<div class="item-row"><div style="flex:1;">' +
          '<div style="font-size:11.5px;font-weight:800;color:var(--primary);">' + ico('calendar', 13) + ' ' + esc(m.date) + '</div>' +
          (m.wentWell ? '<div style="font-size:12.5px;margin-top:3px;">' + ico('sun', 13) + ' <strong>Bien:</strong> ' + esc(m.wentWell) + '</div>' : '') +
          (m.topic ? '<div style="font-size:12.5px;">' + ico('dialogo', 13) + ' <strong>Tema:</strong> ' + esc(m.topic) + '</div>' : '') +
          (m.plan ? '<div style="font-size:12.5px;color:var(--ok);">' + ico('leaf', 13) + ' <strong>Micro-plan:</strong> ' + esc(m.plan) + '</div>' : '') +
        '</div></div>'
      ).join("");
    }

    // Interactive 15-Book Library
    renderBooksLibrary();

    // Guides (always include Guide 13 Compendio PDF without duplicating)
    const gBox = document.getElementById("guides-list");
    const compPdfUrl = window.COMPENDIO_PDF_URL || "https://drive.google.com/file/d/11S2vbl_gizjxenXopnrpCWLx1d7DbkWP/view?usp=drivesdk";
    const rawGuides = (appData.meta && appData.meta.guides) || [];
    const hasCompendio = rawGuides.some((g) => String(g.url || "").includes("11S2vbl_gizjxenXopnrpCWLx1d7DbkWP"));
    const guides = hasCompendio
      ? rawGuides
      : [{ title: "13 · Compendio Amplio y Ejercicios de los 15 Libros (PDF · 17 págs.)", url: compPdfUrl, featured: true }].concat(rawGuides);

    gBox.innerHTML = guides.map((g) =>
      '<a class="guide-link' + (g.featured ? ' featured' : '') + '" href="' + esc(g.url) + '" target="_blank" rel="noopener"><span>' + esc(g.title) + '</span><span>↗</span></a>'
    ).join("");
  }

  function findSheetBookMatch(bk) {
    const list = (appData && appData.books) || [];
    const needle = String(bk.sheetMatch || bk.title || "").toLowerCase();
    return list.find((s) => String(s.title || "").toLowerCase().includes(needle)) || null;
  }

  function getBookStatus(bk) {
    const matched = findSheetBookMatch(bk);
    if (matched && matched.status) return matched.status;
    const ex = ((appData && appData.extras) || []).find((x) => x.category === "LibroEstado" && x.detail === bk.id);
    return (ex && ex.value) || "Por empezar";
  }

  function getBookExerciseData(bookId) {
    const ex = ((appData && appData.extras) || []).find((x) => x.category === "LibroEj" && x.detail === bookId);
    if (!ex || !ex.value) return null;
    try {
      const parsed = JSON.parse(ex.value);
      return parsed && typeof parsed === "object" ? parsed : null;
    } catch {
      return null;
    }
  }

  function renderBooksLibrary() {
    const bBox = document.getElementById("books-list");
    const fBar = document.getElementById("books-filter-bar");
    const progBadge = document.getElementById("books-progress-badge");
    if (!bBox) return;

    const catalog = window.COMPENDIO_BOOKS || [];
    const filters = window.COMPENDIO_FILTERS || [];
    const cycleStatus = { "Por empezar": "Leyendo", "Leyendo": "Leído ✓", "Leído ✓": "Por empezar" };

    // Progress summary across all 15 books
    let doneExCount = 0;
    let readCount = 0;
    catalog.forEach((bk) => {
      const exData = getBookExerciseData(bk.id);
      const hasContent = exData && exData.fields && Object.values(exData.fields).some((v) => String(v || "").trim().length > 0);
      if (hasContent) doneExCount++;
      if (getBookStatus(bk) === "Leído ✓") readCount++;
    });
    if (progBadge) {
      progBadge.textContent = doneExCount + "/" + catalog.length + " ejercicios · " + readCount + " leídos";
    }

    // Situation filter pills
    if (fBar) {
      fBar.innerHTML = "";
      filters.forEach((f) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "sub-pill" + (bookFilter === f.id ? " active" : "");
        btn.innerHTML = ico(f.icon || "reunion", 14) + " " + esc(f.label);
        btn.onclick = () => {
          bookFilter = f.id;
          renderBooksLibrary();
        };
        fBar.appendChild(btn);
      });
    }

    // Filtered cards
    const visible = bookFilter === "all"
      ? catalog
      : catalog.filter((bk) => (bk.tags || []).includes(bookFilter));

    bBox.innerHTML = "";
    visible.forEach((bk) => {
      const status = getBookStatus(bk);
      const exData = getBookExerciseData(bk.id);
      const savedFields = (exData && exData.fields) || {};
      const hasSaved = Object.values(savedFields).some((v) => String(v || "").trim().length > 0);
      const isOpen = openBookId === bk.id;

      const card = document.createElement("div");
      card.className = "book-card" + (isOpen ? " open" : "");

      const stClass = status === "Leído ✓" ? " st-done" : status === "Leyendo" ? " st-reading" : "";

      const head = document.createElement("div");
      head.className = "book-head";
      head.innerHTML =
        '<div class="book-head-main">' +
          '<div class="book-meta-row">' +
            '<span class="book-num-pill">Libro ' + esc(bk.num) + '</span>' +
            '<span class="book-block-txt">' + esc(bk.block) + '</span>' +
            (hasSaved ? '<span class="book-saved-pill">✓ Ejercicio guardado</span>' : '') +
          '</div>' +
          '<div class="book-title">' + esc(bk.title) + '</div>' +
          '<div class="book-author">' + esc(bk.author) + ' · ' + esc(bk.focus) + '</div>' +
          '<span class="book-toggle-hint">' + (isOpen ? '▲ Ocultar ficha y ejercicio' : '▼ Ver resumen y ejercicio práctico') + '</span>' +
        '</div>' +
        '<div class="book-head-actions">' +
          '<button type="button" class="btn-soft book-status-btn' + stClass + '" title="Cambiar estado de lectura">' + esc(status) + '</button>' +
        '</div>';

      head.onclick = (ev) => {
        if (ev.target && ev.target.closest(".book-status-btn")) return;
        openBookId = isOpen ? null : bk.id;
        renderBooksLibrary();
      };

      const stBtn = head.querySelector(".book-status-btn");
      stBtn.onclick = async (ev) => {
        ev.stopPropagation();
        const nextSt = cycleStatus[status] || "Leyendo";
        const matched = findSheetBookMatch(bk);
        setSync("saving", "Actualizando libro...");
        try {
          if (matched && matched.row) {
            appData = await apiPost({ action: "updateBook", row: matched.row, status: nextSt });
          } else {
            appData = await apiPost({ action: "saveExtra", date: "config", category: "LibroEstado", detail: bk.id, value: nextSt });
          }
          setSync("", "Sincronizado");
          renderBooksLibrary();
        } catch (err) {
          setSync("error", err.message);
        }
      };

      card.appendChild(head);

      if (isOpen) {
        const body = document.createElement("div");
        body.className = "book-body";

        const keysHtml = (bk.keys || []).map((k) => '<li>' + esc(k) + '</li>').join("");
        const fieldsHtml = (bk.fields || []).map((fld) =>
          '<div class="field">' +
            '<label for="bk-' + esc(bk.id) + '-' + esc(fld.id) + '">' + esc(fld.label) + '</label>' +
            '<textarea id="bk-' + esc(bk.id) + '-' + esc(fld.id) + '" data-bk-field="' + esc(fld.id) + '" rows="2" placeholder="' + esc(fld.placeholder || "") + '">' + esc(savedFields[fld.id] || "") + '</textarea>' +
          '</div>'
        ).join("");

        const savedMetaHtml = (hasSaved && exData && exData.updated)
          ? '<span class="book-ex-meta' + whoClass(exData.by) + '">Guardado el ' + esc(exData.updated) + (exData.by ? ' · ' + esc(exData.by) : '') + '</span>'
          : '';

        body.innerHTML =
          '<p class="book-idea"><strong>Idea central:</strong> ' + esc(bk.idea) + '</p>' +
          '<div class="book-keys-box">' +
            '<strong>' + ico('key', 14) + ' Herramientas y claves prácticas</strong>' +
            '<ul>' + keysHtml + '</ul>' +
          '</div>' +
          '<div class="book-rule"><strong>' + ico('recuerdos', 14) + ' Regla de oro:</strong> ' + esc(bk.rule) + '</div>' +
          '<form class="book-exercise">' +
            '<div class="book-ex-head">' +
              '<strong>' + ico('feather', 14) + ' ' + esc(bk.exerciseTitle) + '</strong>' +
              savedMetaHtml +
            '</div>' +
            '<p class="book-ex-intro">' + esc(bk.exerciseIntro) + '</p>' +
            fieldsHtml +
            '<button type="submit" class="btn-primary">' + ico('save', 15) + ' Guardar ejercicio en Drive</button>' +
          '</form>';

        const exForm = body.querySelector("form.book-exercise");
        exForm.onsubmit = async (ev) => {
          ev.preventDefault();
          const collected = {};
          exForm.querySelectorAll("textarea[data-bk-field]").forEach((ta) => {
            collected[ta.dataset.bkField] = ta.value.trim();
          });
          const payload = {
            updated: todayKey(),
            by: currentName(),
            fields: collected
          };
          setSync("saving", "Guardando ejercicio...");
          try {
            appData = await apiPost({
              action: "saveExtra",
              date: "config",
              category: "LibroEj",
              detail: bk.id,
              value: JSON.stringify(payload)
            });
            setSync("", "Sincronizado");
            showToast("Ejercicio del Libro " + bk.num + " guardado en Drive");
            renderBooksLibrary();
          } catch (err) {
            setSync("error", err.message);
          }
        };

        card.appendChild(body);
      }

      bBox.appendChild(card);
    });
  }

  function renderTreguaContent() {
    const c = Object.assign({}, DEFAULT_TREGUA_CONFIG, (appData && appData.config) || {});
    const n = names();
    document.getElementById("tr-orange-txt").textContent =
      (c.zona_previa || "Aplica las líneas rojas también antes de que estalle la discusión.") +
      (c.frase_naranja ? " Frase clave: «" + c.frase_naranja + "»" : "");

    document.getElementById("rl-title-a").textContent = "Compromisos de " + n.a;
    document.getElementById("rl-title-b").textContent = "Compromisos de " + n.b;

    const listA = [c.linea_roja_a_1, c.linea_roja_a_2, c.linea_roja_a_3].filter(Boolean);
    const listB = [c.linea_roja_b_1, c.linea_roja_b_2, c.linea_roja_b_3].filter(Boolean);
    const conds = [c.condicion_1, c.condicion_2, c.condicion_3, c.condicion_4, c.condicion_5].filter(Boolean);

    document.getElementById("rl-list-a").innerHTML = listA.map((x) => "<li>" + esc(x) + "</li>").join("");
    document.getElementById("rl-list-b").innerHTML = listB.map((x) => "<li>" + esc(x) + "</li>").join("");
    document.getElementById("tr-cond-list").innerHTML = conds.map((x) => "<li>" + esc(x) + "</li>").join("");

    const wins = ((appData && appData.extras) || []).filter((x) => x.category === "Tregua").length;
    document.getElementById("tregua-pauses-cnt").textContent = wins + (wins === 1 ? " pausa segura cumplida" : " pausas seguras cumplidas");

    // Append-only dynamic safety agreements (never edit or remove signed truce)
    const extraRules = ((appData && appData.extras) || []).filter((x) => x.category === "ReglaSeguridad");
    const cntEl = document.getElementById("tr-extra-rules-cnt");
    if (cntEl) cntEl.textContent = extraRules.length + (extraRules.length === 1 ? " añadido" : " añadidos");
    const scSel = document.getElementById("tr-rule-scope");
    if (scSel && scSel.options.length >= 3) {
      scSel.options[1].textContent = "Compromiso de " + n.a;
      scSel.options[2].textContent = "Compromiso de " + n.b;
    }
    const rList = document.getElementById("tr-extra-rules-list");
    if (rList) {
      if (!extraRules.length) {
        rList.innerHTML = '<div class="muted-note" style="margin:0;">Vuestro pacto base firmado está protegido arriba. Aquí aparecerán los nuevos acuerdos de seguridad que vayáis sumando.</div>';
      } else {
        rList.innerHTML = extraRules.map((r) => {
          const scopeLbl = r.detail === "A" ? "Compromiso de " + n.a : r.detail === "B" ? "Compromiso de " + n.b : "Regla común";
          return '<div class="g1-rule-item"><span class="g1-rule-meta">' + ico('lock', 12) + ' ' + esc(scopeLbl) + " · " + esc(r.date) + '</span><div>' + esc(r.value) + "</div></div>";
        }).join("");
      }
    }

    renderGuia1PocketTools();
    if (!ttRunning) updateTreguaIdleUI();
  }

  const REPAIR_PHRASES_12 = [
    "Espera, no quiero pelear contigo. Estamos cayendo en el bucle de siempre.",
    "Me estoy sintiendo muy a la defensiva, dame un segundo para escucharte bien.",
    "Eso ha sonado mucho más duro de lo que quería decir. Déjame repetirlo mejor.",
    "No te estoy atacando a ti; estoy asustado/a y no sé cómo explicarlo bien.",
    "Pausa de 30 minutos, por favor. Te quiero y vuelvo a la hora pactada para hablar en calma.",
    "Creo que nos estamos desviando del tema de hoy. Volvamos solo a esto.",
    "Tienes razón en una parte de lo que dices. Déjame entender el resto.",
    "Necesito saber que estamos en el mismo equipo antes de seguir hablando.",
    "¿Podemos bajar el volumen y sentarnos juntos mientras lo hablamos?",
    "Lo siento por mi tono de hace un minuto. No te mereces que te hable así.",
    "Ahora mismo me siento desbordado/a, pero me importa lo que estás sintiendo.",
    "¿Podemos darnos un abrazo de 20 segundos y empezar esta frase de cero?"
  ];

  const FOUR_HORSEMEN = [
    {
      id: "critica", name: "1. Crítica",
      sounds: "Atacar el carácter: «Tú siempre igual, eres egoísta, nunca piensas en mí».",
      antidote: "Inicio suave (queja sin culpa): «Yo me siento [emoción] cuando pasa [hecho concreto] y necesito [petición]»."
    },
    {
      id: "desprecio", name: "2. Desprecio",
      sounds: "Superioridad, burla, sarcasmo, ojos en blanco o descalificaciones.",
      antidote: "Cultura de respeto y aprecio: expresar malestar sin rebajar al otro. Prohibición absoluta de burlas o insultos."
    },
    {
      id: "defensividad", name: "3. Defensividad",
      sounds: "Contraataque o victimismo: «Tú hiciste lo mismo ayer», «yo nunca hago nada bien».",
      antidote: "Asumir una pequeña parte (10%): «Tienes razón en esa parte, me puse a la defensiva y entiendo que te doliera»."
    },
    {
      id: "muro", name: "4. Evasión / Muro",
      sounds: "Desconexión fría: mirar el móvil, callar sin avisar o marcharse dando un portazo.",
      antidote: "Pausa fisiológica pactada: «Estoy demasiado saturado/a para escucharte bien. Pido TIEMPO y vuelvo en 30 min»."
    }
  ];
  let curHorseIdx = 0;

  function copyText(text, toastMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(toastMsg || "Copiado")).catch(() => window.prompt("Copia este texto:", text));
    } else {
      window.prompt("Copia este texto:", text);
    }
  }

  function renderGuia1PocketTools() {
    const repBox = document.getElementById("tr-repair-list");
    if (repBox && !repBox.dataset.ready) {
      repBox.dataset.ready = "1";
      repBox.innerHTML = "";
      REPAIR_PHRASES_12.forEach((phrase) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "g1-repair-btn";
        b.textContent = "«" + phrase + "»";
        b.onclick = () => copyText(phrase, "Frase de reparación copiada");
        repBox.appendChild(b);
      });
    }

    const hChips = document.getElementById("tr-horsemen-chips");
    const hCard = document.getElementById("tr-horseman-card");
    if (hChips && hCard) {
      hChips.innerHTML = "";
      FOUR_HORSEMEN.forEach((h, i) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "chip" + (i === curHorseIdx ? " active" : "");
        b.textContent = h.name;
        b.onclick = () => { curHorseIdx = i; renderGuia1PocketTools(); };
        hChips.appendChild(b);
      });
      const cur = FOUR_HORSEMEN[curHorseIdx] || FOUR_HORSEMEN[0];
      hCard.innerHTML =
        '<div class="g1-h-bad"><strong>' + ico('warning', 14) + ' Cómo suena en el bucle:</strong> ' + esc(cur.sounds) + "</div>" +
        '<div class="g1-h-ok"><strong>' + ico('tregua', 14) + ' Antídoto inmediato:</strong> ' + esc(cur.antidote) + "</div>";
    }
  }

  // =========================================================================
  // Timers (Tregua flexible 30+ min & Conversation 3m / 10m)
  // =========================================================================
  let ttTimer = null;
  let ttEndMs = 0;
  let ttTotalMins = 30;
  let ttRunning = false;

  function formatTimeAt(msEpoch) {
    const d = new Date(msEpoch);
    return String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
  }

  function updateReturnClock(minsFromNow) {
    const hhmm = formatTimeAt(Date.now() + minsFromNow * 60000);
    document.getElementById("tt-return-time").textContent = "Vuelta pactada: " + hhmm;
    return hhmm;
  }

  function updateTreguaIdleUI() {
    const calmMins = Math.max(20, ttTotalMins - 10);
    document.getElementById("tt-clock").textContent = String(ttTotalMins).padStart(2, "0") + ":00";
    document.getElementById("tt-dur-pill").textContent = ttTotalMins + " min";
    document.getElementById("tt-phase-badge").textContent = "Regla " + calmMins + " + 10 min";
    document.getElementById("tt-cue").textContent = "Primeros " + calmMins + " min: calma el cuerpo sin rumiar la discusión. Últimos 10 min: autocrítica y reflexión para volver bien.";
    document.getElementById("btn-tt-start").textContent = "▶ Iniciar pausa (" + ttTotalMins + " min)";
    document.getElementById("btn-tt-m10").disabled = ttTotalMins <= 30;
    updateReturnClock(ttTotalMins);
  }

  function adjustTreguaMins(delta) {
    if (!ttRunning) {
      ttTotalMins = Math.min(180, Math.max(30, ttTotalMins + delta));
      updateTreguaIdleUI();
    } else {
      const nextTotal = Math.min(180, Math.max(30, ttTotalMins + delta));
      const applied = nextTotal - ttTotalMins;
      if (applied === 0) return;
      const newEnd = ttEndMs + applied * 60000;
      if (newEnd - Date.now() < 60000) {
        showToast("Queda menos de 1 minuto para terminar");
        return;
      }
      ttTotalMins = nextTotal;
      ttEndMs = newEnd;
      const newBack = formatTimeAt(ttEndMs);
      document.getElementById("tt-dur-pill").textContent = ttTotalMins + " min";
      document.getElementById("tt-return-time").textContent = "Vuelta pactada: " + newBack;
      document.getElementById("btn-tt-m10").disabled = ttTotalMins <= 30;
      showToast((applied > 0 ? "Pausa ampliada +" + applied : "Pausa ajustada " + applied) + " min · Vuelta: " + newBack);
    }
  }

  function startTreguaTimer() {
    clearInterval(ttTimer);
    ttRunning = true;
    ttEndMs = Date.now() + ttTotalMins * 60 * 1000;
    document.getElementById("tt-return-time").textContent = "Vuelta pactada: " + formatTimeAt(ttEndMs);
    document.getElementById("btn-tt-start").classList.add("hidden");
    document.getElementById("btn-tt-stop").classList.remove("hidden");
    playGentleBell();

    let notifiedReflect = false;
    const tick = () => {
      const rem = Math.max(0, (ttEndMs - Date.now()) / 1000);
      const m = String(Math.floor(rem / 60)).padStart(2, "0");
      const s = String(Math.floor(rem % 60)).padStart(2, "0");
      document.getElementById("tt-clock").textContent = m + ":" + s;
      const back = formatTimeAt(ttEndMs);
      const calmMins = Math.max(20, ttTotalMins - 10);

      if (rem > 600) {
        document.getElementById("tt-phase-badge").textContent = "Fase 1 · Calma corporal (" + calmMins + " min)";
        document.getElementById("tt-cue").textContent = "NO rumies la discusión ahora. Respira lento, bebe agua, camina o escucha música hasta bajar pulsaciones.";
      } else if (rem > 0) {
        if (!notifiedReflect) { notifiedReflect = true; playGentleBell(); }
        document.getElementById("tt-phase-badge").textContent = "Fase 2 · Reflexión y autocrítica (10 min)";
        document.getElementById("tt-cue").textContent = "Ya con el cuerpo calmado: ¿qué podría haber dicho más suave? ¿Qué necesito pedir con cariño al volver a las " + back + "?";
      } else {
        clearInterval(ttTimer);
        ttRunning = false;
        document.getElementById("tt-phase-badge").innerHTML = ico("spark", 14) + " Pausa completada";
        document.getElementById("tt-cue").textContent = "Volved con tono suave, recordando que os queréis y sois equipo.";
        document.getElementById("btn-tt-start").classList.remove("hidden");
        document.getElementById("btn-tt-stop").classList.add("hidden");
        playGentleBell();
      }
    };
    tick();
    ttTimer = setInterval(tick, 500);
  }

  function stopTreguaTimer() {
    clearInterval(ttTimer);
    ttRunning = false;
    ttTotalMins = 30;
    document.getElementById("btn-tt-start").classList.remove("hidden");
    document.getElementById("btn-tt-stop").classList.add("hidden");
    updateTreguaIdleUI();
  }

  let ctTimer = null;
  function startConvTimer(mins, title, sub) {
    clearInterval(ctTimer);
    const end = Date.now() + mins * 60 * 1000;
    document.getElementById("ct-title").textContent = title;
    document.getElementById("ct-sub").textContent = sub;
    document.getElementById("btn-ct-stop").classList.remove("hidden");
    playGentleBell();
    const tick = () => {
      const rem = Math.max(0, (end - Date.now()) / 1000);
      document.getElementById("ct-clock").textContent = String(Math.floor(rem / 60)).padStart(2, "0") + ":" + String(Math.floor(rem % 60)).padStart(2, "0");
      if (rem <= 0) {
        clearInterval(ctTimer);
        document.getElementById("btn-ct-stop").classList.add("hidden");
        document.getElementById("ct-title").innerHTML = ico("bell", 15) + " ¡Cambio de turno!";
        playGentleBell();
      }
    };
    tick();
    ctTimer = setInterval(tick, 300);
  }

  // Soft Startup Preview
  function buildSoftSentence() {
    const emo = (document.getElementById("tr-emo").value || "").trim();
    const fact = (document.getElementById("tr-fact").value || "").trim();
    const need = (document.getElementById("tr-need").value || "").trim();
    const ask = (document.getElementById("tr-ask").value || "").trim();
    if (!emo && !fact && !need && !ask) return "";
    let out = "Yo me siento " + (emo || "___");
    if (fact) out += " cuando pasa que " + fact;
    if (need) out += ", porque para mí es importante " + need;
    if (ask) out += ". ¿Podríamos probar a " + ask + "?";
    else out += ".";
    return out;
  }

  function updateTranslatorPreview() {
    const s = buildSoftSentence();
    document.getElementById("tr-preview").textContent = s || "Escribe arriba y verás aquí tu frase traducida en Inicio Suave…";
  }

  // =========================================================================
  // Event Wiring
  // =========================================================================
  function wireEvents() {
    // Setup & Demo
    document.getElementById("setup-form").onsubmit = async (e) => {
      e.preventDefault();
      const url = document.getElementById("cfg-url").value.trim();
      const pin = document.getElementById("cfg-pin").value.trim();
      const btn = document.getElementById("cfg-submit");
      btn.disabled = true;
      btn.textContent = "Conectando...";
      try {
        const data = await apiGet(url, pin);
        localStorage.setItem(STORAGE_URL, url);
        localStorage.setItem(STORAGE_PIN, pin);
        isDemo = false;
        appData = data;
        showApp();
        setSync("", "Sincronizado");
        renderAll();
        showToast("¡Conectado con vuestro Drive!");
      } catch (err) {
        showSetup(err.message);
      } finally {
        btn.disabled = false;
        btn.innerHTML = ico("link", 15) + " Conectar con nuestro Google Drive";
      }
    };

    document.getElementById("btn-demo-mode").onclick = () => {
      isDemo = true;
      showApp();
      loadData();
      showToast("Explorando en modo vista previa");
    };

    // Nav tabs
    document.querySelectorAll(".sb-btn[data-tab], .bnav-btn[data-tab]").forEach((b) => {
      b.onclick = () => switchTab(b.dataset.tab);
    });
    document.querySelectorAll(".who-btn").forEach((b) => {
      b.onclick = () => { setRole(b.dataset.who); showToast("Ahora escribes como " + currentName()); };
    });

    // Night mode
    ["btn-night-toggle", "sb-night"].forEach((id) => {
      document.getElementById(id).onclick = () => {
        const next = document.body.getAttribute("data-mode") === "night" ? "day" : "night";
        applyNightMode(next);
        showToast(next === "night" ? "Modo Noche chill" : "Modo Día");
      };
    });
    document.querySelectorAll(".mode-opt").forEach((b) => {
      b.onclick = () => applyNightMode(b.dataset.mode);
    });

    // Refresh
    document.getElementById("btn-refresh").onclick = () => {
      if (swRegRef) { try { swRegRef.update(); } catch {} }
      loadData();
    };

    // Novedades bell & mark-all
    const novBell = document.getElementById("btn-nov-bell");
    if (novBell) {
      novBell.onclick = () => {
        const allItems = collectPartnerActivity();
        const seen = getSeenSet(curRole, allItems);
        const unread = allItems.filter((it) => !seen.has(it.id));
        if (unread.length > 0) {
          switchTab("hoy");
          const card = document.getElementById("novedades-card");
          if (card) card.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
          novShowRecent = !novShowRecent;
          if (novShowRecent) switchTab("hoy");
          renderNovedades();
        }
      };
    }
    const novMarkBtn = document.getElementById("btn-nov-mark-all");
    if (novMarkBtn) {
      novMarkBtn.onclick = () => {
        const allItems = collectPartnerActivity();
        const seen = getSeenSet(curRole, allItems);
        const unread = allItems.filter((it) => !seen.has(it.id));
        if (unread.length > 0) {
          markSeenIds(curRole, unread.map((it) => it.id));
          showToast("Novedades marcadas como vistas");
        }
        novShowRecent = false;
        renderNovedades();
      };
    }

    // Auto-refresco suave al volver a abrir la app (tras 60 s)
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible" && !isDemo && appData) {
        const cfg = getConfig();
        if (cfg.url && cfg.pin && Date.now() - lastSyncAt > 60000) {
          loadData();
        }
      }
    });

    // Settings modal
    ["btn-settings", "sb-settings"].forEach((id) => {
      document.getElementById(id).onclick = () => document.getElementById("settings-modal").classList.remove("hidden");
    });
    document.getElementById("btn-close-settings").onclick = () => document.getElementById("settings-modal").classList.add("hidden");
    document.getElementById("settings-modal").onclick = (e) => {
      if (e.target.id === "settings-modal") document.getElementById("settings-modal").classList.add("hidden");
    };
    document.getElementById("btn-copy-partner-link").onclick = () => {
      const cfg = getConfig();
      const base = window.location.origin + window.location.pathname;
      const link = cfg.url ? (base + "?api=" + encodeURIComponent(cfg.url)) : base;
      if (navigator.clipboard) navigator.clipboard.writeText(link).then(() => showToast("Enlace copiado para el móvil de tu pareja"));
      else window.prompt("Copia este enlace:", link);
    };
    document.getElementById("btn-disconnect").onclick = () => {
      isDemo = false;
      localStorage.removeItem(STORAGE_PIN);
      document.getElementById("settings-modal").classList.add("hidden");
      showSetup("");
    };

    // Photo lightbox modal
    document.getElementById("btn-close-photo").onclick = () => document.getElementById("photo-modal").classList.add("hidden");
    document.getElementById("photo-modal").onclick = (e) => {
      if (e.target.id === "photo-modal") document.getElementById("photo-modal").classList.add("hidden");
    };

    // Tregua Modal
    ["btn-top-tregua", "sb-tregua", "btn-hero-tregua", "fab-tregua"].forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.onclick = () => {
        renderTreguaContent();
        document.getElementById("tregua-modal").classList.remove("hidden");
        const fab = document.getElementById("fab-tregua");
        if (fab) fab.classList.add("hidden");
      };
    });
    const closeTreguaModal = () => {
      stopTreguaTimer();
      document.getElementById("tregua-modal").classList.add("hidden");
      const fab = document.getElementById("fab-tregua");
      if (fab && !document.getElementById("app-view").classList.contains("hidden")) {
        fab.classList.remove("hidden");
      }
    };
    document.getElementById("btn-close-tregua").onclick = closeTreguaModal;
    document.getElementById("tregua-modal").onclick = (e) => {
      if (e.target.id === "tregua-modal") closeTreguaModal();
    };
    document.getElementById("btn-tt-m10").onclick = () => adjustTreguaMins(-10);
    document.getElementById("btn-tt-p10").onclick = () => adjustTreguaMins(10);
    document.getElementById("btn-tt-p15").onclick = () => adjustTreguaMins(15);
    document.getElementById("btn-tt-start").onclick = startTreguaTimer;
    document.getElementById("btn-tt-stop").onclick = stopTreguaTimer;
    document.getElementById("btn-tt-wa").onclick = () => {
      const back = ttRunning ? formatTimeAt(ttEndMs) : updateReturnClock(ttTotalMins);
      const minsLbl = ttTotalMins;
      const msg = names().safeWord + " — Me tomo " + minsLbl + " min de pausa para calmar el cuerpo y reflexionar porque te quiero y quiero que resolvamos bien. Volvemos a las " + back + ".";
      if (navigator.clipboard) navigator.clipboard.writeText(msg).then(() => showToast("Aviso de pausa (" + minsLbl + " min) copiado para WhatsApp"));
      else window.prompt("Copia este mensaje:", msg);
    };
    document.getElementById("btn-log-tregua-win").onclick = async () => {
      setSync("saving", "Registrando pausa...");
      try {
        const now = new Date();
        const hhmm = String(now.getHours()).padStart(2, "0") + ":" + String(now.getMinutes()).padStart(2, "0");
        appData = await apiPost({ action: "saveExtra", date: todayKey(), category: "Tregua", detail: hhmm, value: "Pausa segura (" + ttTotalMins + " min) cumplida · " + currentName() });
        setSync("", "Sincronizado");
        showToast("¡Gran trabajo de equipo! Pausa registrada.");
        renderTreguaContent();
      } catch (err) { setSync("error", err.message); }
    };

    const addRuleForm = document.getElementById("tr-add-rule-form");
    if (addRuleForm) {
      addRuleForm.onsubmit = async (e) => {
        e.preventDefault();
        const scope = document.getElementById("tr-rule-scope").value;
        const txt = document.getElementById("tr-rule-text").value.trim();
        if (!txt) return;
        setSync("saving", "Guardando acuerdo...");
        try {
          appData = await apiPost({ action: "saveExtra", date: todayKey(), category: "ReglaSeguridad", detail: scope, value: txt });
          document.getElementById("tr-rule-text").value = "";
          clearDrafts(["tr-rule-text"]);
          setSync("", "Sincronizado");
          showToast("Nuevo acuerdo de seguridad sumado en Drive");
          renderTreguaContent();
        } catch (err) { setSync("error", err.message); }
      };
    }

    const copyReturnBtn = document.getElementById("btn-tr-copy-return");
    if (copyReturnBtn) {
      copyReturnBtn.onclick = () => {
        const emo = (document.getElementById("tr-chk-emo").value || "").trim();
        const p10 = (document.getElementById("tr-chk-10").value || "").trim();
        const parts = ["Ya estoy más calmado/a y quiero que lo hablemos como equipo."];
        if (emo) parts.push("Debajo de mi enfado lo que realmente sentía era: " + emo + ".");
        if (p10) parts.push("Por mi parte reconozco que: " + p10 + ".");
        parts.push("¿Nos sentamos juntos un momento y empezamos en calma?");
        copyText(parts.join(" "), "Frase de Regreso Suave copiada");
      };
    }

    // Hero shortcuts & Botiquin
    document.getElementById("btn-hero-grat").onclick = () => { switchTab("gratitud"); switchGratSub("muro"); };
    document.getElementById("btn-hero-mem").onclick = () => { switchTab("gratitud"); switchGratSub("recuerdos"); };
    document.getElementById("btn-random-botiquin").onclick = () => {
      const grats = (appData && appData.gratitudes) || [];
      if (!grats.length) return;
      const g = grats[Math.floor(Math.random() * grats.length)];
      document.getElementById("keepsake-quote").textContent = "«" + g.text + "»";
      document.getElementById("keepsake-meta").textContent = g.kind + " · De " + g.from + " · " + g.date;
    };

    // Daily Pulse sliders & save
    [["p-clima", "pv-clima"], ["p-seg", "pv-seg"], ["p-tern", "pv-tern"], ["p-est", "pv-est"]].forEach(([inId, outId]) => {
      const inp = document.getElementById(inId);
      inp.oninput = () => { document.getElementById(outId).textContent = inp.value + " / 10"; };
    });
    document.getElementById("btn-save-pulse").onclick = async () => {
      setSync("saving", "Guardando pulso...");
      try {
        appData = await apiPost({
          action: "savePulse",
          date: todayKey(),
          who: currentName(),
          clima: Number(document.getElementById("p-clima").value),
          seguridad: Number(document.getElementById("p-seg").value),
          ternura: Number(document.getElementById("p-tern").value),
          estres: Number(document.getElementById("p-est").value),
          rituals: selectedRituals.join(" · "),
          note: document.getElementById("p-note").value.trim()
        });
        document.getElementById("p-note").value = "";
        clearDrafts(["p-note"]);
        setSync("", "Sincronizado");
        showToast("Pulso de hoy guardado");
        renderAll();
      } catch (err) { setSync("error", err.message); }
    };

    // Gratitude & Memories sub-tabs
    document.querySelectorAll("#grat-sub-bar .sub-pill").forEach((b) => {
      b.onclick = () => switchGratSub(b.dataset.gsub);
    });

    // Gratitude Wall
    document.querySelectorAll("#grat-kind-chips .chip").forEach((b) => {
      b.onclick = () => {
        gratKind = b.dataset.gk;
        document.querySelectorAll("#grat-kind-chips .chip").forEach((x) => x.classList.toggle("active", x === b));
      };
    });
    document.getElementById("btn-save-grat").onclick = async () => {
      const txt = document.getElementById("grat-text").value.trim();
      if (!txt) { showToast("Escribe un detalle bonito primero"); return; }
      setSync("saving", "Guardando en el muro...");
      try {
        appData = await apiPost({ action: "addGratitude", date: todayKey(), from: currentName(), to: partnerName(), kind: gratKind, text: txt });
        document.getElementById("grat-text").value = "";
        clearDrafts(["grat-text"]);
        setSync("", "Sincronizado");
        showToast("¡Añadido a vuestro muro!");
        renderAll();
      } catch (err) { setSync("error", err.message); }
    };

    // Happy Memories photo picker & form
    const photoInp = document.getElementById("mem-photo");
    const clearPhotoBtn = document.getElementById("btn-mem-clear-photo");
    const prevWrap = document.getElementById("mem-photo-preview-wrap");
    const prevImg = document.getElementById("mem-photo-preview");

    function resetMemPhoto() {
      pendingMemPhotoData = "";
      photoInp.value = "";
      prevImg.src = "";
      prevWrap.classList.add("hidden");
      clearPhotoBtn.classList.add("hidden");
    }

    clearPhotoBtn.onclick = resetMemPhoto;
    photoInp.onchange = async () => {
      const file = photoInp.files && photoInp.files[0];
      if (!file) { resetMemPhoto(); return; }
      try {
        showToast("Preparando foto...");
        pendingMemPhotoData = await compressPhotoFile(file);
        prevImg.src = pendingMemPhotoData;
        prevWrap.classList.remove("hidden");
        clearPhotoBtn.classList.remove("hidden");
        showToast("Foto lista para guardar");
      } catch (err) {
        resetMemPhoto();
        showToast(err.message || "No se pudo cargar la foto");
      }
    };

    document.getElementById("memory-form").onsubmit = async (e) => {
      e.preventDefault();
      const title = document.getElementById("mem-title").value.trim();
      const date = document.getElementById("mem-date").value || todayKey();
      const story = document.getElementById("mem-story").value.trim();
      const customFeel = document.getElementById("mem-feel-custom").value.trim();
      if (!title || !story) { showToast("Escribe el título y qué os gustó del momento"); return; }

      const feels = selectedMemFeels.slice();
      if (customFeel) feels.push(customFeel);
      const payloadObj = {
        title: title,
        date: date,
        feelings: feels,
        story: story,
        who: currentName(),
        photo: pendingMemPhotoData || ""
      };
      let valStr = JSON.stringify(payloadObj);
      if (valStr.length > 48500 && payloadObj.photo) {
        const textOverhead = valStr.length - payloadObj.photo.length;
        const budget = Math.max(4000, 48500 - textOverhead);
        payloadObj.photo = await shrinkDataUrlToLimit(payloadObj.photo, budget);
        valStr = JSON.stringify(payloadObj);
      }
      if (valStr.length > 49500) {
        showToast("El texto es demasiado largo para una sola entrada de Google Sheets (límite 50.000 caracteres). Divídelo en dos partes; tu borrador sigue guardado.", true);
        return;
      }
      setSync("saving", "Guardando recuerdo...");
      try {
        appData = await apiPost({
          action: "saveExtra",
          date: date,
          category: "Recuerdo",
          detail: "mem-" + Date.now(),
          value: valStr
        });
        e.target.reset();
        clearDrafts(["mem-title", "mem-feel-custom", "mem-story"]);
        document.getElementById("mem-date").value = todayKey();
        selectedMemFeels = [];
        resetMemPhoto();
        setSync("", "Sincronizado");
        showToast("¡Recuerdo feliz guardado!");
        renderAll();
      } catch (err) { setSync("error", err.message); }
    };

    // Translator & Timers & Buzon
    ["tr-emo", "tr-fact", "tr-need", "tr-ask"].forEach((id) => {
      document.getElementById(id).oninput = updateTranslatorPreview;
    });
    document.getElementById("btn-tr-copy").onclick = () => {
      const s = buildSoftSentence();
      if (!s) { showToast("Rellena al menos un campo arriba"); return; }
      if (navigator.clipboard) navigator.clipboard.writeText(s).then(() => showToast("Frase en Inicio Suave copiada"));
    };
    document.getElementById("btn-tr-buzon").onclick = async () => {
      const s = buildSoftSentence();
      if (!s) { showToast("Escribe primero tu frase en Inicio Suave"); return; }
      setSync("saving", "Aparcando en Buzón...");
      try {
        appData = await apiPost({ action: "addBuzon", date: todayKey(), who: currentName(), kind: "Inicio Suave", text: s });
        ["tr-raw", "tr-emo", "tr-fact", "tr-need", "tr-ask"].forEach((id) => { document.getElementById(id).value = ""; });
        clearDrafts(["tr-raw", "tr-emo", "tr-fact", "tr-need", "tr-ask"]);
        updateTranslatorPreview();
        setSync("", "Sincronizado");
        showToast("Aparcado en vuestro Buzón con Inicio Suave");
        renderAll();
      } catch (err) { setSync("error", err.message); }
    };

    document.getElementById("btn-ct-3").onclick = () => startConvTimer(3, "Hablante–Oyente (3 min)", "Quien escucha solo valida y resume antes de responder.");
    document.getElementById("btn-ct-10").onclick = () => startConvTimer(10, "Reductora de Estrés (10 min)", "Solo estrés externo. Cero consejos no pedidos: empatía y equipo.");
    document.getElementById("btn-ct-stop").onclick = () => {
      clearInterval(ctTimer);
      document.getElementById("btn-ct-stop").classList.add("hidden");
      document.getElementById("ct-clock").textContent = "03:00";
    };

    document.getElementById("buzon-form").onsubmit = async (e) => {
      e.preventDefault();
      const txt = document.getElementById("buzon-input").value.trim();
      if (!txt) return;
      setSync("saving", "Guardando en Buzón...");
      try {
        appData = await apiPost({ action: "addBuzon", date: todayKey(), who: currentName(), kind: "Buzón", text: txt });
        document.getElementById("buzon-input").value = "";
        clearDrafts(["buzon-input"]);
        setSync("", "Sincronizado");
        showToast("Tema aparcado para hablarlo en calma");
        renderAll();
      } catch (err) { setSync("error", err.message); }
    };

    // Agreements form
    document.getElementById("agreement-form").onsubmit = async (e) => {
      e.preventDefault();
      setSync("saving", "Guardando acuerdo...");
      try {
        appData = await apiPost({
          action: "addAgreement",
          title: document.getElementById("ag-title").value.trim(),
          area: document.getElementById("ag-area").value,
          planA: document.getElementById("ag-plana").value.trim(),
          planB: document.getElementById("ag-planb").value.trim(),
          offLimits: document.getElementById("ag-off").value.trim(),
          slipClause: document.getElementById("ag-slip").value.trim(),
          reviewDate: document.getElementById("ag-rev").value.trim()
        });
        e.target.reset();
        clearDrafts(["ag-title", "ag-plana", "ag-planb", "ag-off", "ag-slip", "ag-rev"]);
        setSync("", "Sincronizado");
        showToast("Acuerdo añadido al Libro");
        renderAll();
      } catch (err) { setSync("error", err.message); }
    };

    // Exercises sub-tabs
    document.querySelectorAll("#ex-sub-bar .sub-pill").forEach((b) => {
      b.onclick = () => {
        const sub = b.dataset.esub;
        document.querySelectorAll("#ex-sub-bar .sub-pill").forEach((x) => x.classList.toggle("active", x === b));
        ["plan12", "cards", "dates", "loop"].forEach((k) => {
          document.getElementById("esub-" + k).classList.toggle("hidden", k !== sub);
        });
      };
    });

    // Love cards deck
    document.getElementById("btn-card-rand").onclick = () => {
      cardIdx = Math.floor(Math.random() * 100);
      renderLoveCard();
    };
    document.getElementById("btn-card-next").onclick = () => { cardIdx++; renderLoveCard(); };
    document.querySelectorAll(".deck-filt").forEach((b) => {
      b.onclick = () => {
        cardFilter = b.dataset.df;
        cardIdx = 0;
        document.querySelectorAll(".deck-filt").forEach((x) => x.classList.toggle("active", x === b));
        renderLoveCard();
      };
    });

    // Micro-dates roulette & filters
    document.querySelectorAll("#esub-dates .chip").forEach((b) => {
      b.onclick = () => {
        dateDurFilter = b.dataset.dur;
        document.querySelectorAll("#esub-dates .chip").forEach((x) => x.classList.toggle("active", x === b));
        renderMicroDates();
      };
    });
    document.getElementById("btn-date-roulette").onclick = () => {
      const pool = MICRO_DATES.filter((d) => dateDurFilter === "all" || d.dur === dateDurFilter);
      const pick = pool[Math.floor(Math.random() * pool.length)];
      const box = document.getElementById("date-roulette-box");
      box.innerHTML = ico("spark", 15) + " Propuesta sin minas: " + esc(pick.text);
      box.classList.remove("hidden");
    };

    // Loop Map save
    document.getElementById("loop-form").onsubmit = async (e) => {
      e.preventDefault();
      const obj = {
        name: document.getElementById("lp-name").value.trim(),
        spark: document.getElementById("lp-spark").value.trim(),
        aAct: document.getElementById("lp-a-act").value.trim(),
        aFeel: document.getElementById("lp-a-feel").value.trim(),
        bAct: document.getElementById("lp-b-act").value.trim(),
        bFeel: document.getElementById("lp-b-feel").value.trim()
      };
      setSync("saving", "Guardando Mapa del Bucle...");
      try {
        appData = await apiPost({ action: "saveExtra", date: "config", category: "CicloNegativo", detail: "Mapa", value: JSON.stringify(obj) });
        setSync("", "Sincronizado");
        showToast("Mapa del Bucle guardado en Drive");
      } catch (err) { setSync("error", err.message); }
    };

    // Weekly Meeting save
    document.getElementById("meeting-form").onsubmit = async (e) => {
      e.preventDefault();
      setSync("saving", "Guardando reunión...");
      try {
        appData = await apiPost({
          action: "saveMeeting",
          date: todayKey(),
          gratA: document.getElementById("mt-ga").value.trim(),
          gratB: document.getElementById("mt-gb").value.trim(),
          wentWell: document.getElementById("mt-well").value.trim(),
          topic: document.getElementById("mt-topic").value.trim(),
          experiment: document.getElementById("mt-exp").value.trim(),
          plan: document.getElementById("mt-plan").value.trim()
        });
        e.target.reset();
        clearDrafts(["mt-ga", "mt-gb", "mt-well", "mt-topic", "mt-exp", "mt-plan"]);
        setSync("", "Sincronizado");
        showToast("Reunión «Estado de Nosotros» guardada");
        renderAll();
      } catch (err) { setSync("error", err.message); }
    };

    // PWA Install
    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
      document.getElementById("btn-install").classList.remove("hidden");
    });
    document.getElementById("btn-install").onclick = async () => {
      if (!deferredInstallPrompt) return;
      deferredInstallPrompt.prompt();
      await deferredInstallPrompt.userChoice;
      deferredInstallPrompt = null;
      document.getElementById("btn-install").classList.add("hidden");
    };
  }

  // Service Worker with fresh-version reload
  if ("serviceWorker" in navigator) {
    let reloaded = false;
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (reloaded) return;
      reloaded = true;
      window.location.reload();
    });
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js", { updateViaCache: "none" })
        .then((reg) => { swRegRef = reg; try { reg.update(); } catch {} })
        .catch(() => {});
    });
  }

  window.CoupleApp = {
    getData: () => appData,
    currentName,
    whoClass,
    switchTab,
    showToast,
    clearDrafts,
    saveExtra: async (category, detail, value, toastMsg) => {
      setSync("saving", "Guardando...");
      try {
        appData = await apiPost({ action: "saveExtra", date: todayKey(), category, detail, value });
        setSync("", "Sincronizado");
        if (toastMsg) showToast(toastMsg);
        renderAll();
        return true;
      } catch (err) {
        setSync("error", err.message);
        return false;
      }
    }
  };

  // Boot
  (function boot() {
    if (window.celHydrate) window.celHydrate(document);
    applyNightMode(localStorage.getItem(STORAGE_MODE) || "day");
    wireEvents();
    if (window.CoupleWheel) window.CoupleWheel.init();
    initDraftAutosave();

    const params = new URLSearchParams(window.location.search);
    const apiParam = (params.get("api") || "").trim();
    const savedCfg = getConfig();
    let forceSetup = false;

    if (apiParam && apiParam.startsWith("https://script.google.com/")) {
      if (apiParam !== savedCfg.url) {
        localStorage.setItem(STORAGE_URL, apiParam);
        localStorage.removeItem(STORAGE_PIN);
        forceSetup = true;
      }
      document.getElementById("cfg-url").value = apiParam;
      if (window.history && window.history.replaceState) {
        window.history.replaceState({}, document.title, window.location.pathname);
      }
    }

    const cfg = getConfig();
    if (!forceSetup && cfg.url && cfg.pin) {
      showApp();
      loadData();
    } else {
      showSetup("");
      if (cfg.url) document.getElementById("cfg-url").value = cfg.url;
    }
  })();
})();
