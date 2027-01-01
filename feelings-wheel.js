/* =========================================================================
   RUEDA DE LAS EMOCIONES · 3 NIVELES (Modelo Gloria Willcox / Geoffrey Roberts)
   7 emociones básicas (centro) → 41 intermedias → 82 concretas = 130 emociones
   Módulo interactivo para Nuestro Espacio · Pareja y Vínculo
   ========================================================================= */
(function () {
  "use strict";

  const WHEEL_3 = [
    {
      id: "feliz", name: "Feliz", icon: "sun",
      c1: "#D99B00", c2: "#EFC04A", c3: "#F8DF9B", ink1: "#FFFFFF", ink2: "#1F1A0A", ink3: "#1F1A0A",
      cue: "Bienestar, logro o cercanía. Compartirla multiplica la oxitocina y fortalece el Ratio 5:1.",
      need: "Saborearla juntos, agradecerlo en voz alta o guardarlo en vuestro muro.",
      subs: [
        { n: "Juguetón@", o: ["Emocionad@", "Pícar@"] },
        { n: "Content@", o: ["Libre", "Alegre"] },
        { n: "Interesad@", o: ["Curios@", "Inquisitiv@"] },
        { n: "Orgullos@", o: ["Capaz", "Segur@"] },
        { n: "Aceptad@", o: ["Respetad@", "Valorad@"] },
        { n: "Poderos@", o: ["Valiente", "Creativ@"] },
        { n: "En paz", o: ["Cariños@", "Agradecid@"] },
        { n: "Confiad@", o: ["Sensible", "Cercan@"] },
        { n: "Optimista", o: ["Esperanzad@", "Inspirad@"] }
      ]
    },
    {
      id: "sorpresa", name: "Sorpresa", icon: "spark",
      c1: "#0E94A8", c2: "#4CC2D4", c3: "#B4E8F0", ink1: "#FFFFFF", ink2: "#0B2429", ink3: "#0B2429",
      cue: "Algo inesperado ha abierto tu atención; conviene respirar antes de sacar conclusiones.",
      need: "Claridad, preguntar con curiosidad en vez de presuponer.",
      subs: [
        { n: "Sobresaltad@", o: ["Impactad@", "Desconcertad@"] },
        { n: "Confundid@", o: ["Desilusionad@", "Perplej@"] },
        { n: "Asombrad@", o: ["Atónit@", "Maravillad@"] },
        { n: "Entusiasmad@", o: ["Impaciente", "Enérgic@"] }
      ]
    },
    {
      id: "malestar", name: "Malestar", icon: "mist",
      c1: "#52657A", c2: "#879CB0", c3: "#CBD6E2", ink1: "#FFFFFF", ink2: "#141D26", ink3: "#141D26",
      cue: "Cansancio físico o saturación externa. No es contra tu pareja, es falta de batería.",
      need: "Avisar («llego con poca batería»), descansar y posponer temas densos.",
      subs: [
        { n: "Aburrid@", o: ["Indiferente", "Apátic@"] },
        { n: "Ocupad@", o: ["Presionad@", "Apresurad@"] },
        { n: "Estresad@", o: ["Abrumad@", "Desbordad@"] },
        { n: "Cansad@", o: ["Con sueño", "Desenfocad@"] }
      ]
    },
    {
      id: "miedo", name: "Miedo", icon: "wave",
      c1: "#7048C6", c2: "#A080E6", c3: "#D8CAFA", ink1: "#FFFFFF", ink2: "#1B1233", ink3: "#1B1233",
      cue: "Alarma interna ante incertidumbre o temor a desconectar. Ponerle nombre exacto calma el cuerpo.",
      need: "Seguridad, palabras tranquilas, abrazo o confirmación de equipo.",
      subs: [
        { n: "Asustad@", o: ["Indefens@", "Aterrad@"] },
        { n: "Ansios@", o: ["Agobiad@", "Preocupad@"] },
        { n: "Insegur@", o: ["Insuficiente", "Pequeñ@"] },
        { n: "Débil", o: ["Sin valor", "Insignificante"] },
        { n: "Rechazad@", o: ["Excluid@", "Apartad@"] },
        { n: "Amenazad@", o: ["Nervios@", "Expuest@"] }
      ]
    },
    {
      id: "ira", name: "Ira", icon: "flame",
      c1: "#C9434F", c2: "#E57A84", c3: "#F7C2C7", ink1: "#FFFFFF", ink2: "#2C0E12", ink3: "#2C0E12",
      cue: "Suele ser la armadura de una herida, un límite o una expectativa rota debajo.",
      need: "Bajar un punto el tono, usar Inicio Suave o pedir TIEMPO para volver en calma.",
      subs: [
        { n: "Defraudad@", o: ["Traicionad@", "Resentid@"] },
        { n: "Humillad@", o: ["Irrespetad@", "Ridiculizad@"] },
        { n: "Amargad@", o: ["Indignad@", "Vulnerad@"] },
        { n: "Furios@", o: ["Rabios@", "Celos@"] },
        { n: "A la defensiva", o: ["Provocad@", "Hostil"] },
        { n: "Frustrad@", o: ["Exasperad@", "Molest@"] },
        { n: "Distante", o: ["Retraíd@", "Frí@"] },
        { n: "Crític@", o: ["Escéptic@", "Desdeños@"] }
      ]
    },
    {
      id: "asco", name: "Asco", icon: "leaf",
      c1: "#3D8B62", c2: "#73BA94", c3: "#BEE3CF", ink1: "#FFFFFF", ink2: "#0D2418", ink3: "#0D2418",
      cue: "Rechazo hacia algo que choca con tus valores o te satura por dentro.",
      need: "Expresar tu límite con honestidad y sin desprecio hacia la persona.",
      subs: [
        { n: "Desaprobad@", o: ["Juzgad@", "Avergonzad@"] },
        { n: "Decepcionad@", o: ["Espantad@", "Chocad@"] },
        { n: "Aversión", o: ["Con náuseas", "Saturad@"] },
        { n: "Repelid@", o: ["Dudos@", "Disgustad@"] }
      ]
    },
    {
      id: "tristeza", name: "Tristeza", icon: "drop",
      c1: "#2F66C7", c2: "#6998E8", c3: "#BED6FA", ink1: "#FFFFFF", ink2: "#0D1C36", ink3: "#0D1C36",
      cue: "Avisa de una herida, distancia o necesidad de cuidado que pide ternura.",
      need: "Escucha sin arreglarlo corriendo, abrazo y sentirte acompañad@.",
      subs: [
        { n: "Sol@", o: ["Aislad@", "Abandonad@"] },
        { n: "Vulnerable", o: ["Frágil", "Sin apoyo"] },
        { n: "Desesperad@", o: ["Sin salida", "Impotente"] },
        { n: "Culpable", o: ["Arrepentid@", "Apenad@"] },
        { n: "Deprimid@", o: ["Vací@", "Sin ganas"] },
        { n: "Herid@", o: ["Dolid@", "Desengañad@"] }
      ]
    }
  ];

  const BODY_CUES = ["Pecho", "Garganta", "Estómago", "Hombros", "Cabeza", "Mandíbula", "Todo el cuerpo", "Ligereza"];

  let zoomCoreId = null;
  let selCoreId = "feliz";
  let selMidIdx = 6;
  let selOutIdx = 1;
  let intensity = 6;
  let bodyPicked = [];

  function isFem() {
    const b = document.getElementById("who-btn-a");
    return !b || b.classList.contains("active");
  }

  function fmt(str) {
    if (!str) return "";
    const f = isFem();
    if (str === "Juguetón@") return f ? "Juguetona" : "Juguetón";
    return str.replace(/@/g, f ? "a" : "o");
  }

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function polar(cx, cy, r, deg) {
    const rad = ((deg - 90) * Math.PI) / 180;
    return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
  }

  function arcPath(cx, cy, rIn, rOut, a0, a1) {
    const p1 = polar(cx, cy, rOut, a0);
    const p2 = polar(cx, cy, rOut, a1);
    const p3 = polar(cx, cy, rIn, a1);
    const p4 = polar(cx, cy, rIn, a0);
    const large = a1 - a0 > 180 ? 1 : 0;
    return [
      "M", p1.x.toFixed(1), p1.y.toFixed(1),
      "A", rOut, rOut, 0, large, 1, p2.x.toFixed(1), p2.y.toFixed(1),
      "L", p3.x.toFixed(1), p3.y.toFixed(1),
      "A", rIn, rIn, 0, large, 0, p4.x.toFixed(1), p4.y.toFixed(1), "Z"
    ].join(" ");
  }

  function radialText(cx, cy, r, deg, label, cls, fill, size) {
    const pos = polar(cx, cy, r, deg);
    let rot = deg - 90;
    if (deg > 180) rot += 180;
    return '<text x="' + pos.x.toFixed(1) + '" y="' + (pos.y + size * 0.34).toFixed(1) +
      '" text-anchor="middle" transform="rotate(' + rot.toFixed(1) + ' ' + pos.x.toFixed(1) + ' ' + pos.y.toFixed(1) +
      ')" class="' + cls + '" fill="' + fill + '" font-size="' + size + '">' + esc(label) + "</text>";
  }

  function getSelection() {
    const fam = WHEEL_3.find((f) => f.id === selCoreId) || WHEEL_3[0];
    const sub = fam.subs[selMidIdx] || fam.subs[0];
    const out = sub.o[selOutIdx] || sub.o[0];
    return { fam, sub, out, midName: fmt(sub.n), outName: fmt(out) };
  }

  function renderWheelSvg() {
    const stage = document.getElementById("cw-svg-stage");
    if (!stage) return;

    const cx = 450, cy = 450;
    const isZoom = Boolean(zoomCoreId);
    const families = isZoom ? WHEEL_3.filter((f) => f.id === zoomCoreId) : WHEEL_3;
    const totalOut = families.reduce((acc, f) => acc + f.subs.reduce((s, m) => s + m.o.length, 0), 0);

    const r0 = isZoom ? 74 : 68;
    const r1 = isZoom ? 168 : 178;
    const r2 = isZoom ? 300 : 308;
    const r3 = 442;
    const gap = isZoom ? 1.1 : 0.45;
    const f1 = isZoom ? 18 : 14.5;
    const f2 = isZoom ? 14.5 : 11.5;
    const f3 = isZoom ? 14 : 11;

    let cursor = 0;
    let svg = '<svg viewBox="0 0 900 900" class="cw-svg" role="img" aria-label="Rueda de las emociones de 3 niveles">';

    families.forEach((fam) => {
      const famOutCount = fam.subs.reduce((s, m) => s + m.o.length, 0);
      const famSpan = (famOutCount / totalOut) * 360;
      const fa0 = cursor;
      const fa1 = cursor + famSpan;
      const fMid = (fa0 + fa1) / 2;
      const isFamSel = fam.id === selCoreId;

      if (isZoom) {
        svg += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r1 + '" fill="' + fam.c1 + '" stroke="var(--card-pure)" stroke-width="2" class="cw-slice" data-lvl="1" data-core="' + fam.id + '" />';
        svg += '<text x="' + cx + '" y="' + (cy - 102) + '" text-anchor="middle" class="cw-lbl-core" fill="' + fam.ink1 + '" font-size="20">' + esc(fam.name) + "</text>";
      } else {
        svg += '<path class="cw-slice" data-lvl="1" data-core="' + fam.id + '" d="' + arcPath(cx, cy, r0, r1, fa0 + 0.5, fa1 - 0.5) + '" fill="' + fam.c1 + '" stroke="var(--card-pure)" stroke-width="2"/>';
        svg += radialText(cx, cy, (r0 + r1) / 2, fMid, fam.name, "cw-lbl-core", fam.ink1, f1);
      }

      let mCursor = fa0;
      fam.subs.forEach((sub, mi) => {
        const mSpan = (sub.o.length / famOutCount) * famSpan;
        const ma0 = mCursor;
        const ma1 = mCursor + mSpan;
        const mMid = (ma0 + ma1) / 2;
        const isMidSel = isFamSel && mi === selMidIdx;

        svg += '<path class="cw-slice" data-lvl="2" data-core="' + fam.id + '" data-mid="' + mi + '" d="' + arcPath(cx, cy, r1 + 2, r2, ma0 + gap, ma1 - gap) + '" fill="' + (isMidSel ? fam.c1 : fam.c2) + '" stroke="var(--card-pure)" stroke-width="' + (isMidSel ? "2.4" : "1.4") + '"/>';
        svg += radialText(cx, cy, (r1 + r2) / 2, mMid, fmt(sub.n), "cw-lbl", isMidSel ? fam.ink1 : fam.ink2, f2);

        const oSpan = mSpan / sub.o.length;
        sub.o.forEach((outW, oi) => {
          const oa0 = ma0 + oi * oSpan;
          const oa1 = oa0 + oSpan;
          const oMid = (oa0 + oa1) / 2;
          const isOutSel = isMidSel && oi === selOutIdx;

          svg += '<path class="cw-slice" data-lvl="3" data-core="' + fam.id + '" data-mid="' + mi + '" data-out="' + oi + '" d="' + arcPath(cx, cy, r2 + 2, r3, oa0 + gap * 0.7, oa1 - gap * 0.7) + '" fill="' + (isOutSel ? fam.c1 : fam.c3) + '" stroke="var(--card-pure)" stroke-width="' + (isOutSel ? "2.5" : "1.1") + '"/>';
          svg += radialText(cx, cy, (r2 + r3) / 2, oMid, fmt(outW), "cw-lbl", isOutSel ? fam.ink1 : fam.ink3, f3);
        });

        mCursor = ma1;
      });
      cursor = fa1;
    });

    const active = getSelection().fam;
    svg += '<g id="cw-center-btn" style="cursor:pointer;">';
    svg += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r0 - 2) + '" fill="var(--card-pure)" stroke="' + active.c1 + '" stroke-width="4"/>';
    if (isZoom) {
      svg += '<g transform="translate(' + (cx - 12) + ',' + (cy - 26) + ')" fill="none" stroke="' + active.c1 + '" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + ((window.CEL_ICONS && window.CEL_ICONS[active.icon]) || '') + '</g>';
      svg += '<text x="' + cx + '" y="' + (cy + 18) + '" text-anchor="middle" fill="var(--ink)" font-size="13" font-weight="700">← Las 7</text>';
    } else {
      svg += '<g transform="translate(' + (cx - 12) + ',' + (cy - 26) + ')" fill="none" stroke="' + active.c1 + '" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + ((window.CEL_ICONS && window.CEL_ICONS[active.icon]) || '') + '</g>';
      svg += '<text x="' + cx + '" y="' + (cy + 20) + '" text-anchor="middle" fill="var(--muted)" font-size="12" font-weight="700">Acercar</text>';
    }
    svg += "</g></svg>";
    stage.innerHTML = svg;

    stage.querySelectorAll(".cw-slice").forEach((el) => {
      el.onclick = () => {
        const cid = el.dataset.core;
        const lvl = Number(el.dataset.lvl);
        selCoreId = cid;
        if (lvl === 1) {
          selMidIdx = 0; selOutIdx = 0;
          if (!zoomCoreId) zoomCoreId = cid;
        } else if (lvl === 2) {
          selMidIdx = Number(el.dataset.mid); selOutIdx = 0;
        } else {
          selMidIdx = Number(el.dataset.mid); selOutIdx = Number(el.dataset.out);
        }
        renderAllWheel();
      };
    });

    const cbtn = document.getElementById("cw-center-btn");
    if (cbtn) cbtn.onclick = () => { zoomCoreId = zoomCoreId ? null : selCoreId; renderAllWheel(); };
  }

  function renderMeta() {
    const { fam, midName, outName } = getSelection();

    const bAll = document.getElementById("cw-btn-all");
    const bZoom = document.getElementById("cw-btn-zoom");
    if (bAll && bZoom) {
      bAll.classList.toggle("active", !zoomCoreId);
      bZoom.classList.toggle("active", Boolean(zoomCoreId));
      bZoom.innerHTML = (window.celIcon ? window.celIcon("search", 14) : "") + " " + (zoomCoreId ? "Viendo " + esc(fam.name) : "Acercar " + esc(fam.name));
    }

    const pills = document.getElementById("cw-fam-pills");
    if (pills) {
      pills.innerHTML = "";
      WHEEL_3.forEach((f) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "cw-fam-pill" + (f.id === selCoreId ? " active" : "");
        b.style.setProperty("--fc", f.c1);
        b.innerHTML = (window.celIcon ? window.celIcon(f.icon, 14) : "") + " " + esc(f.name);
        b.onclick = () => {
          selCoreId = f.id; selMidIdx = 0; selOutIdx = 0;
          if (zoomCoreId) zoomCoreId = f.id;
          renderAllWheel();
        };
        pills.appendChild(b);
      });
    }

    const pathBox = document.getElementById("cw-path");
    if (pathBox) {
      pathBox.innerHTML =
        '<span class="cw-crumb" style="background:' + fam.c1 + ';color:#fff;">' + (window.celIcon ? window.celIcon(fam.icon, 13) : "") + " " + esc(fam.name) + "</span>" +
        '<span class="cw-arrow">→</span>' +
        '<span class="cw-crumb" style="background:' + fam.c2 + ';color:' + fam.ink2 + ';">' + esc(midName) + "</span>" +
        '<span class="cw-arrow">→</span>' +
        '<span class="cw-crumb cw-crumb-end" style="background:' + fam.c3 + ';color:' + fam.ink3 + ';border-color:' + fam.c1 + ';">' + esc(outName) + "</span>";
    }

    const cue = document.getElementById("cw-cue");
    if (cue) cue.innerHTML = "<strong>" + esc(outName) + ":</strong> " + esc(fam.cue) + " <em>" + esc(fam.need) + "</em>";

    const tree = document.getElementById("cw-tree");
    if (tree) {
      tree.innerHTML = "";
      fam.subs.forEach((s, mi) => {
        const row = document.createElement("div");
        row.className = "cw-tree-row";
        const mBtn = document.createElement("button");
        mBtn.type = "button";
        mBtn.className = "cw-t-mid" + (mi === selMidIdx ? " active" : "");
        mBtn.style.setProperty("--fc", fam.c1);
        mBtn.style.setProperty("--fc2", fam.c2);
        mBtn.style.setProperty("--fi2", fam.ink2);
        mBtn.textContent = fmt(s.n);
        mBtn.onclick = () => { selMidIdx = mi; selOutIdx = 0; renderAllWheel(); };
        row.appendChild(mBtn);

        s.o.forEach((o, oi) => {
          const oBtn = document.createElement("button");
          oBtn.type = "button";
          const isS = mi === selMidIdx && oi === selOutIdx;
          oBtn.className = "cw-t-out" + (isS ? " active" : "");
          oBtn.style.setProperty("--fc", fam.c1);
          oBtn.style.setProperty("--fc3", fam.c3);
          oBtn.style.setProperty("--fi3", fam.ink3);
          oBtn.textContent = fmt(o);
          oBtn.onclick = () => { selMidIdx = mi; selOutIdx = oi; renderAllWheel(); };
          row.appendChild(oBtn);
        });
        tree.appendChild(row);
      });
    }

    const bodyBox = document.getElementById("cw-body-chips");
    if (bodyBox) {
      bodyBox.innerHTML = "";
      BODY_CUES.forEach((z) => {
        const c = document.createElement("button");
        c.type = "button";
        c.className = "chip" + (bodyPicked.includes(z) ? " active" : "");
        c.textContent = z;
        c.onclick = () => {
          if (bodyPicked.includes(z)) bodyPicked = bodyPicked.filter((x) => x !== z);
          else bodyPicked.push(z);
          renderMeta();
        };
        bodyBox.appendChild(c);
      });
    }
  }

  function renderRecentEmotions() {
    const list = document.getElementById("cw-recent-list");
    if (!list || !window.CoupleApp) return;
    const data = window.CoupleApp.getData();
    const rows = (data && data.extras ? data.extras : [])
      .filter((e) => e.category === "Emocion")
      .slice()
      .reverse()
      .slice(0, 6);

    if (!rows.length) {
      list.innerHTML = '<div class="empty-soft">Aún no habéis guardado emociones con la rueda. Elegid vuestra emoción exacta arriba para dejarla visible aquí.</div>';
      return;
    }

    list.innerHTML = rows.map((r) => {
      let obj = null;
      try { obj = JSON.parse(r.value); } catch {}
      if (!obj) {
        return '<div class="cw-log-item"><strong>' + esc(r.date) + "</strong> · " + esc(r.value) + "</div>";
      }
      const fam = WHEEL_3.find((f) => f.id === obj.coreId) || WHEEL_3[0];
      return '<div class="cw-log-item' + (window.CoupleApp.whoClass ? window.CoupleApp.whoClass(obj.who) : "") + '">' +
        '<div class="cw-log-top">' +
        '<span class="cw-log-who">' + esc(obj.who || "") + " · " + esc(r.date) + "</span>" +
        '<span class="cw-crumb" style="background:' + fam.c1 + ';color:#fff;">' + (window.celIcon ? window.celIcon(fam.icon, 13) : "") + " " + esc(obj.core) + " → " + esc(obj.mid) + " → " + esc(obj.out) + " (" + esc(obj.intensity || 6) + "/10)</span>" +
        "</div>" +
        (obj.body && obj.body.length ? '<div class="cw-log-meta">' + (window.celIcon ? window.celIcon("wave", 13) : "") + ' Cuerpo: ' + esc(obj.body.join(", ")) + "</div>" : "") +
        (obj.note ? '<div class="cw-log-note">' + esc(obj.note) + "</div>" : "") +
        "</div>";
    }).join("");
  }

  function renderAllWheel() {
    renderWheelSvg();
    renderMeta();
    renderRecentEmotions();
  }

  function wireWheel() {
    const bAll = document.getElementById("cw-btn-all");
    const bZoom = document.getElementById("cw-btn-zoom");
    if (bAll) bAll.onclick = () => { zoomCoreId = null; renderAllWheel(); };
    if (bZoom) bZoom.onclick = () => { zoomCoreId = zoomCoreId ? null : selCoreId; renderAllWheel(); };

    const intEl = document.getElementById("cw-intensity");
    if (intEl) {
      intEl.oninput = () => {
        intensity = Number(intEl.value);
        const lbl = document.getElementById("cw-int-val");
        if (lbl) lbl.textContent = intensity + " / 10";
      };
    }

    const search = document.getElementById("cw-search");
    const sRes = document.getElementById("cw-search-results");
    if (search && sRes) {
      search.oninput = () => {
        const q = search.value.trim().toLowerCase();
        if (!q) { sRes.classList.add("hidden"); sRes.innerHTML = ""; return; }
        const hits = [];
        WHEEL_3.forEach((f) => {
          if (f.name.toLowerCase().includes(q)) hits.push({ f, mi: 0, oi: 0, label: f.name });
          f.subs.forEach((s, mi) => {
            if (fmt(s.n).toLowerCase().includes(q)) hits.push({ f, mi, oi: 0, label: f.name + " → " + fmt(s.n) });
            s.o.forEach((o, oi) => {
              if (fmt(o).toLowerCase().includes(q)) hits.push({ f, mi, oi, label: f.name + " → " + fmt(s.n) + " → " + fmt(o) });
            });
          });
        });
        sRes.classList.remove("hidden");
        if (!hits.length) {
          sRes.innerHTML = '<span class="muted-note" style="margin:0;">Sin coincidencias</span>';
          return;
        }
        sRes.innerHTML = "";
        hits.slice(0, 10).forEach((h) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "cw-fam-pill active";
          btn.style.setProperty("--fc", h.f.c1);
          btn.innerHTML = (window.celIcon ? window.celIcon(h.f.icon, 14) : "") + " " + esc(h.label);
          btn.onclick = () => {
            selCoreId = h.f.id; selMidIdx = h.mi; selOutIdx = h.oi; zoomCoreId = h.f.id;
            search.value = ""; sRes.classList.add("hidden");
            renderAllWheel();
          };
          sRes.appendChild(btn);
        });
      };
    }

    const saveBtn = document.getElementById("cw-btn-save");
    if (saveBtn) {
      saveBtn.onclick = async () => {
        if (!window.CoupleApp) return;
        const { fam, midName, outName } = getSelection();
        const noteEl = document.getElementById("cw-note");
        const note = noteEl ? noteEl.value.trim() : "";
        const who = window.CoupleApp.currentName();
        const hhmm = new Date().toTimeString().slice(0, 5);
        const payload = {
          who,
          coreId: fam.id,
          core: fam.name,
          mid: midName,
          out: outName,
          intensity,
          body: bodyPicked.slice(),
          note
        };
        const ok = await window.CoupleApp.saveExtra("Emocion", who + " · " + hhmm, JSON.stringify(payload), "Emoción guardada: " + outName);
        if (ok) {
          if (noteEl) noteEl.value = "";
          if (window.CoupleApp.clearDrafts) window.CoupleApp.clearDrafts(["cw-note"]);
          bodyPicked = [];
          renderAllWheel();
        }
      };
    }

    const sendSoft = document.getElementById("cw-btn-to-soft");
    if (sendSoft) {
      sendSoft.onclick = () => {
        const { outName } = getSelection();
        const sFeel = document.getElementById("tr-emo");
        if (sFeel) {
          sFeel.value = outName.toLowerCase();
          sFeel.dispatchEvent(new Event("input"));
        }
        if (window.CoupleApp) {
          window.CoupleApp.switchTab("dialogo");
          window.CoupleApp.showToast("Emoción «" + outName + "» llevada a Inicio Suave");
        }
      };
    }

    const heroBtn = document.getElementById("btn-hero-wheel");
    if (heroBtn) {
      heroBtn.onclick = () => {
        const card = document.getElementById("couple-wheel-card");
        if (card) card.scrollIntoView({ behavior: "smooth", block: "start" });
      };
    }

    // Re-render wording when user switches between Sara / Martxe
    document.querySelectorAll(".who-btn").forEach((b) => {
      b.addEventListener("click", () => setTimeout(renderAllWheel, 30));
    });
  }

  window.CoupleWheel = {
    render: renderAllWheel,
    init: function () {
      wireWheel();
      renderAllWheel();
    }
  };
})();
