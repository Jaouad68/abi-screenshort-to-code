/* Lumen · moteur de l'application (routeur par hash, vues, quiz, progression locale). */
(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const view = $("#view");
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const strip = (h) => String(h).replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

  /* ---------------- icônes (style SF Symbols) ---------------- */
  const I = {
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4.5A1.5 1.5 0 0 1 5.5 3H11v17H5.5A1.5 1.5 0 0 0 4 21.5zM20 4.5A1.5 1.5 0 0 0 18.5 3H13v17h5.5a1.5 1.5 0 0 1 1.5 1.5z"/></svg>',
    exam: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 3.5V6h6V3.5M9 11h6M9 15h4"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    person: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',
    chev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m9 5 7 7-7 7"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m15 5-7 7 7 7"/></svg>',
    down: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
    cards: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="3" y="6" width="14" height="15" rx="2"/><path d="M7 3h12a2 2 0 0 1 2 2v12"/></svg>',
    cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
    pen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/></svg>',
    print: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M7 9V3h10v6M7 17H5a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2"/><rect x="7" y="14" width="10" height="7" rx="1"/></svg>',
  };

  /* ---------------- stockage local ---------------- */
  const KEY = "lumen.premiere.v1";
  const defaults = { voie: null, serie: null, specs: [], done: {}, scores: {}, recent: [], theme: "auto", days: [], checks: {}, plan: {} };
  let S;
  try { S = Object.assign({}, defaults, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch { S = Object.assign({}, defaults); }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* stockage indisponible */ } };
  const ss = { get: (k) => { try { return sessionStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { sessionStorage.setItem(k, v); } catch { /* indisponible */ } } };
  const today = () => new Date().toISOString().slice(0, 10);
  function touchDay() { if (S.days[S.days.length - 1] !== today()) { S.days.push(today()); S.days = S.days.slice(-400); save(); } }
  function streak() {
    let n = 0; const d = new Date();
    for (;;) { const k = d.toISOString().slice(0, 10); if (S.days.includes(k)) { n++; d.setDate(d.getDate() - 1); } else break; }
    return n;
  }

  function applyTheme() {
    const dark = S.theme === "dark" || (S.theme === "auto" && matchMedia("(prefers-color-scheme: dark)").matches);
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  }
  matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", applyTheme);

  /* ---------------- données dérivées ---------------- */
  const subjects = P1.subjects;
  const byGroup = (g) => subjects.filter((s) => s.group === g);
  const series = () => [...new Set(byGroup("techno").map((s) => s.serie))];
  const ck = (sid, cid) => sid + "/" + cid;
  function subjProgress(s) {
    const n = s.chapters.length; if (!n) return 0;
    return Math.round((s.chapters.filter((c) => S.done[ck(s.id, c.id)]).length / n) * 100);
  }
  function mySubjects() {
    const commun = byGroup("commun").filter((s) => (!s.voie || s.voie === (S.voie || "generale")) && !(s.id === "maths-tc" && S.specs.includes("maths")));
    if (S.voie === "techno" && S.serie) return [...commun, ...byGroup("techno").filter((s) => s.serie === S.serie)];
    return [...commun, ...S.specs.map((id) => P1.get(id)).filter(Boolean)];
  }
  const totals = (() => {
    let ch = 0, q = 0, ex = 0;
    subjects.forEach((s) => s.chapters.forEach((c) => { ch++; q += (c.qcm || []).length; ex += (c.exo || []).length + (c.ex || []).length; }));
    return { ch, q, ex, subj: subjects.length };
  })();

  const iconHTML = (s, cls = "icon") => `<div class="${cls}" style="background:linear-gradient(145deg,${s.color[0]},${s.color[1]})">${s.glyph}</div>`;
  const ring = (pct, size = 46, stroke = 5, color = "var(--accent)") => {
    const r = (size - stroke) / 2, c = 2 * Math.PI * r;
    return `<svg width="${size}" height="${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="var(--fill-2)" stroke-width="${stroke}"/><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${color}" stroke-width="${stroke}" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - pct / 100)}"/></svg>`;
  };
  const tile = (s) => `<a class="tile" href="#/m/${s.id}">${iconHTML(s)}<div class="meta"><div class="name">${esc(s.name)}</div><div class="sub">${s.chapters.length} chapitres · ${esc(s.horaire || "")}</div><div class="progress"><i style="width:${subjProgress(s)}%;background:${s.color[1]}"></i></div></div><span class="chev">${I.chev}</span></a>`;

  /* ---------------- navigation ---------------- */
  const NAV = [
    ["#/", "Aujourd'hui", I.home, "home"],
    ["#/matieres", "Matières", I.book, "matieres"],
    ["#/epreuves", "Épreuves", I.exam, "epreuves"],
    ["#/entrainement", "Entraînement", I.bolt, "entrainement"],
    ["#/recherche", "Recherche", I.search, "recherche"],
    ["#/planning", "Planning", I.cal, "planning"],
    ["#/rediger", "Bien rédiger", I.pen, "rediger"],
  ];
  function renderNav(active) {
    $("#sidenav").innerHTML =
      NAV.map(([h, l, ic, k]) => `<a class="nav-item ${k === active ? "active" : ""}" href="${h}">${ic}${l}</a>`).join("") +
      `<div class="nav-label">Mes matières</div>` +
      mySubjects().map((s) => `<a class="nav-item ${location.hash.startsWith("#/m/" + s.id) || location.hash.startsWith("#/c/" + s.id + "/") ? "active" : ""}" href="#/m/${s.id}">${iconHTML(s, "mini-icon")}<span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(s.short || s.name)}</span></a>`).join("");
    $("#sidefoot").innerHTML = `<a class="nav-item ${active === "profil" ? "active" : ""}" href="#/profil">${I.person}Profil et réglages</a>`;
    $("#tabbar").innerHTML = NAV.slice(0, 4).map(([h, l, ic, k]) => `<a class="tab ${k === active ? "active" : ""}" href="${h}">${ic}<span>${l}</span></a>`).join("") +
      `<a class="tab ${active === "profil" || active === "recherche" ? "active" : ""}" href="#/profil">${I.person}<span>Profil</span></a>`;
  }
  const topbar = (href, label, extra = "") => `<div class="topbar"><a class="back" href="${href}">${I.back}${esc(label)}</a><span class="spacer"></span>${extra}</div>`;

  function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("show"), 2200); }

  function openSheet(html, onMount) {
    const sh = $("#sheet"), bd = $("#sheetBackdrop");
    sh.innerHTML = html; sh.hidden = false; bd.hidden = false;
    bd.onclick = closeSheet; onMount && onMount(sh);
  }
  function closeSheet() { $("#sheet").hidden = true; $("#sheetBackdrop").hidden = true; }

  /* ---------------- vues ---------------- */
  function examDate() {
    // Épreuves anticipées : mi-juin. On vise l'écrit de français de juin de l'année scolaire en cours.
    const now = new Date(); const y = now.getMonth() >= 6 ? now.getFullYear() + 1 : now.getFullYear();
    return new Date(y, 5, 11, 8, 0, 0);
  }
  function countdownHTML() {
    const ms = Math.max(0, examDate() - new Date());
    const d = Math.floor(ms / 864e5), h = Math.floor((ms % 864e5) / 36e5), m = Math.floor((ms % 36e5) / 6e4);
    return `<div class="cell"><b>${d}</b><span>jours</span></div><div class="cell"><b>${h}</b><span>heures</span></div><div class="cell"><b>${m}</b><span>minutes</span></div>`;
  }

  function vHome() {
    const mine = mySubjects();
    const hour = new Date().getHours();
    const hello = hour < 6 ? "Bonne nuit" : hour < 18 ? "Bonjour" : "Bonsoir";
    const doneCount = Object.keys(S.done).length;
    const recent = S.recent.map((k) => { const [sid, cid] = k.split("/"); const s = P1.get(sid); const c = s && s.chapters.find((x) => x.id === cid); return s && c ? { s, c } : null; }).filter(Boolean).slice(0, 4);
    const dateStr = new Date().toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" });
    return `<div class="page">
      <p class="eyebrow">${esc(dateStr)}</p>
      <h1 class="large">${hello}.</h1>
      <p class="subtitle">Tout le programme de Première, au même endroit. Cours, exemples, exercices corrigés et entraînement aux épreuves anticipées.</p>
      <section class="hero">
        <p class="eyebrow" style="color:rgba(255,255,255,.8)">Épreuves anticipées · juin ${examDate().getFullYear()}</p>
        <h1 class="large" style="max-width:620px">Français et mathématiques, prêts le jour J.</h1>
        <div class="count" style="margin-top:18px;position:relative;z-index:1">${countdownHTML()}</div>
        <div class="hero-actions">
          <a class="btn white" href="#/epreuve/maths">${I.bolt} Automatismes de maths</a>
          <a class="btn glass" href="#/epreuve/francais">Bac de français</a>
        </div>
        <div class="stats">
          <div class="stat"><b>${doneCount}</b><span>chapitres validés</span></div>
          <div class="stat"><b>${streak()}</b><span>jour${streak() > 1 ? "s" : ""} d'affilée</span></div>
          <div class="stat"><b>${totals.ch}</b><span>chapitres disponibles</span></div>
          <div class="stat"><b>${totals.q + totals.ex}</b><span>questions et exercices</span></div>
        </div>
      </section>
      ${!S.voie ? `<div class="card mt flex between"><div><b>Personnalise Lumen</b><div class="muted small">Choisis ta voie et tes trois spécialités pour un accueil sur mesure.</div></div><button class="btn" data-act="onboard">Choisir</button></div>` : ""}
      ${homePlanCard()}
      ${recent.length ? `<h2 class="section">Reprendre</h2><div class="grid cols-2">${recent.map(({ s, c }) => `<a class="tile" href="#/c/${s.id}/${c.id}">${iconHTML(s)}<div class="meta"><div class="sub">${esc(s.name)}</div><div class="name">${esc(c.t)}</div></div><span class="chev">${I.chev}</span></a>`).join("")}</div>` : ""}
      <h2 class="section">Mes matières <a href="#/matieres">Tout voir</a></h2>
      <div class="grid cols-3">${mine.map(tile).join("")}</div>
      <h2 class="section">À la une</h2>
      <div class="grid cols-2">
        <a class="exam-card grad-ma" href="#/automatismes"><div><span class="badge" style="background:rgba(255,255,255,.22);color:#fff">Chrono 20 min</span><h3>Série d'automatismes</h3><p>12 questions comme dans la première partie de l'épreuve anticipée de mathématiques.</p></div><span class="btn white small" style="align-self:flex-start">Commencer</span></a>
        <a class="exam-card grad-fr" href="#/epreuve/francais"><div><span class="badge" style="background:rgba(255,255,255,.22);color:#fff">Écrit et oral</span><h3>Méthodes du bac de français</h3><p>Commentaire, dissertation, explication linéaire, grammaire et entretien.</p></div><span class="btn white small" style="align-self:flex-start">Réviser</span></a>
        <a class="exam-card grad-ok" href="#/rediger"><div><span class="badge" style="background:rgba(255,255,255,.22);color:#fff">Maths · français · physique-chimie</span><h3>Bien rédiger une copie</h3><p>Les étapes pas à pas, des exemples à éviter et à suivre, et une liste de vérification.</p></div><span class="btn white small" style="align-self:flex-start">Apprendre</span></a>
      </div>
    </div>`;
  }

  let matTab = "commun";
  function vMatieres() {
    const tabs = [["commun", "Tronc commun"], ["spe", "Spécialités (générale)"], ["techno", "Voie technologique"]];
    let body;
    if (matTab === "techno") {
      body = series().map((se) => `<h2 class="section">${esc(se)}</h2><div class="grid cols-3">${byGroup("techno").filter((s) => s.serie === se).map(tile).join("")}</div>`).join("");
    } else {
      body = `<div class="grid cols-3">${byGroup(matTab).map(tile).join("")}</div>`;
    }
    const intro = { commun: "Les enseignements suivis par tous les élèves de Première. Certains existent en version générale et en version technologique.", spe: "En voie générale, tu choisis trois spécialités en Première (4 h chacune) et tu en gardes deux en Terminale.", techno: "En voie technologique, les spécialités dépendent de la série. Chaque série en compte trois en Première." }[matTab];
    return `<div class="page"><p class="eyebrow">Programme officiel de Première</p><h1 class="large">Matières</h1><p class="subtitle">${intro}</p>
      <div class="segmented" role="tablist">${tabs.map(([k, l]) => `<button class="${k === matTab ? "on" : ""}" data-mt="${k}">${l}</button>`).join("")}</div>${body}</div>`;
  }

  function vSubject(sid) {
    const s = P1.get(sid); if (!s) return notFound();
    const pct = subjProgress(s);
    const nq = s.chapters.reduce((a, c) => a + (c.qcm || []).length, 0);
    const ne = s.chapters.reduce((a, c) => a + (c.exo || []).length, 0);
    return `<div class="page">${topbar("#/matieres", "Matières")}
      <div class="subject-head">${iconHTML(s, "icon lg")}<div class="info"><p class="eyebrow">${s.group === "commun" ? "Tronc commun" : s.group === "spe" ? "Spécialité · voie générale" : "Spécialité · " + esc(s.serie)}</p><h1 class="large">${esc(s.name)}</h1>
        <div class="chips"><span class="badge">${esc(s.horaire || "")}</span><span class="badge blue">${s.chapters.length} chapitres</span><span class="badge">${ne} exercices</span><span class="badge">${nq} QCM</span></div></div>
        <div class="flex"><div class="ring-sm" style="width:64px;height:64px;position:relative">${ring(pct, 64, 6, s.color[1])}<div style="position:absolute;inset:0;display:grid;place-items:center;font-weight:700;font-size:14px">${pct}%</div></div>
        ${nq ? `<a class="btn" href="#/quiz/${s.id}">${I.bolt} Quiz de la matière</a>` : ""}</div></div>
      <p class="subtitle">${s.desc}</p>
      <div class="list">${s.chapters.map((c, i) => `<a class="row" href="#/c/${s.id}/${c.id}"><span class="num ${S.done[ck(s.id, c.id)] ? "done" : ""}">${S.done[ck(s.id, c.id)] ? I.check.replace("<svg", '<svg width="18" height="18"') : i + 1}</span><span class="body"><span class="t">${esc(c.t)}</span><br><span class="d">${esc(c.d || "")}</span></span><span class="chev">${I.chev}</span></a>`).join("")}</div>
    </div>`;
  }

  function vChapter(sid, cid, tab) {
    const s = P1.get(sid); if (!s) return notFound();
    const idx = s.chapters.findIndex((c) => c.id === cid); const c = s.chapters[idx]; if (!c) return notFound();
    const k = ck(sid, cid);
    S.recent = [k, ...S.recent.filter((x) => x !== k)].slice(0, 8); save(); touchDay();
    const tabs = [["cours", "Cours", (c.cours || []).length], ["exemples", "Exemples", (c.ex || []).length], ["exercices", "Exercices", (c.exo || []).length], ["quiz", "Quiz", (c.qcm || []).length]].filter((t) => t[2]);
    tab = tabs.find((t) => t[0] === tab) ? tab : tabs[0][0];
    let body = "";
    if (tab === "cours") body = `<div class="lesson">${c.cours.map(([h, html]) => `<div class="card block"><h3>${h}</h3>${html}</div>`).join("")}</div>`;
    if (tab === "exemples") body = c.ex.map(([q, r], i) => qa(`<div class="lvl"><span class="badge blue">Exemple ${i + 1}</span></div>${q}`, r, "Voir la résolution", "Résolution")).join("");
    if (tab === "exercices") body = c.exo.map(([q, r, l], i) => qa(`<div class="lvl flex"><span class="badge">Exercice ${i + 1}</span>${lvl(l)}</div>${q}`, r, "Voir le corrigé", "Corrigé")).join("");
    if (tab === "quiz") body = `<div id="quizMount"></div>`;
    const prev = s.chapters[idx - 1], next = s.chapters[idx + 1];
    const done = !!S.done[k];
    const best = S.scores[k];
    return `<div class="page">${topbar("#/m/" + sid, s.short || s.name, `<button class="btn small secondary" data-act="flash" title="Fiches mémo">${I.cards} Fiches</button><button class="btn small secondary" data-act="print" title="Imprimer">${I.print}</button>`)}
      <p class="eyebrow">Chapitre ${idx + 1} · ${esc(s.name)}</p>
      <h1 class="large">${esc(c.t)}</h1>
      <p class="subtitle">${esc(c.d || "")}${best != null ? ` · <span class="badge green">Meilleur quiz : ${best} %</span>` : ""}</p>
      <div class="tabs"><div class="segmented" style="margin:0">${tabs.map(([kk, l, n]) => `<button class="${kk === tab ? "on" : ""}" data-tab="${kk}">${l} <span class="muted small">${n}</span></button>`).join("")}</div></div>
      ${body}
      <div class="card mt flex between">
        <div><b>${done ? "Chapitre validé" : "Tu maîtrises ce chapitre ?"}</b><div class="muted small">${done ? "Il compte dans ta progression." : "Marque-le comme validé pour suivre ta progression."}</div></div>
        <button class="btn ${done ? "secondary" : ""}" data-act="done">${done ? "Retirer la validation" : I.check + " Valider"}</button>
      </div>
      <div class="grid cols-2 mt">
        ${prev ? `<a class="tile" href="#/c/${sid}/${prev.id}"><span class="chev">${I.back}</span><div class="meta"><div class="sub">Précédent</div><div class="name">${esc(prev.t)}</div></div></a>` : "<span></span>"}
        ${next ? `<a class="tile" href="#/c/${sid}/${next.id}"><div class="meta" style="text-align:right"><div class="sub">Suivant</div><div class="name">${esc(next.t)}</div></div><span class="chev">${I.chev}</span></a>` : ""}
      </div>
    </div>`;
  }
  const lvl = (l) => l ? `<span class="badge ${["", "green", "orange", "red"][l]}">${["", "Facile", "Intermédiaire", "Difficile"][l]}</span>` : "";
  const qa = (q, a, btn, label) => `<div class="qa"><div class="q">${q}</div><button class="toggle" data-act="qa"><span>${btn}</span>${I.down}</button><div class="a"><div class="label">${label}</div>${a}</div></div>`;

  /* ---------- quiz générique ---------- */
  function runQuiz(mount, questions, opts = {}) {
    let i = 0, score = 0, answered = false, timerId = null, left = opts.seconds || 0;
    const results = [];
    const qs = questions.map((q) => {
      // Mélange les choix en gardant la bonne réponse.
      const order = shuffle(q[1].map((_, j) => j));
      return { q: q[0], choices: order.map((j) => q[1][j]), a: order.indexOf(q[2]), why: q[3] || "", src: q[4] };
    });
    function tick() {
      left--; const t = $(".timer", mount); if (t) { t.textContent = fmt(left); t.classList.toggle("warn", left < 120); }
      if (left <= 0) { clearInterval(timerId); finish(); }
    }
    const fmt = (s) => Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
    if (opts.seconds) timerId = setInterval(tick, 1000);
    runQuiz.stop = () => clearInterval(timerId);
    function render() {
      const q = qs[i]; answered = false;
      mount.innerHTML = `<div class="quiz">
        <div class="quiz-top"><span class="muted small" style="font-variant-numeric:tabular-nums">${i + 1} / ${qs.length}</span><div class="progress"><i style="width:${(i / qs.length) * 100}%"></i></div>${opts.seconds ? `<span class="timer">${fmt(left)}</span>` : ""}</div>
        ${q.src ? `<p class="eyebrow">${esc(q.src)}</p>` : ""}
        <div class="question">${q.q}</div>
        <div class="choices">${q.choices.map((c, j) => `<button class="choice" data-c="${j}"><span class="letter">${"ABCDEF"[j]}</span><span>${c}</span></button>`).join("")}</div>
        <div id="explain"></div>
        <div class="quiz-actions"><button class="btn" id="nextQ" hidden>${i + 1 < qs.length ? "Question suivante" : "Voir le résultat"}</button></div>
      </div>`;
      mount.querySelectorAll(".choice").forEach((b) => b.addEventListener("click", () => pick(+b.dataset.c)));
      $("#nextQ", mount).addEventListener("click", () => { i++; i < qs.length ? render() : finish(); });
    }
    function pick(j) {
      if (answered) return; answered = true;
      const q = qs[i], ok = j === q.a; if (ok) score++;
      results.push({ q: q.q, ok, good: q.choices[q.a] });
      mount.querySelectorAll(".choice").forEach((b, k) => { b.disabled = true; if (k === q.a) b.classList.add("good"); else if (k === j) b.classList.add("bad"); });
      if (!opts.silent) $("#explain", mount).innerHTML = `<div class="explain"><b>${ok ? "Bonne réponse." : "Pas tout à fait."}</b> ${q.why}</div>`;
      const n = $("#nextQ", mount); n.hidden = false; n.focus();
    }
    function finish() {
      clearInterval(timerId);
      const pct = Math.round((score / qs.length) * 100);
      opts.onFinish && opts.onFinish(pct, score);
      const color = pct >= 80 ? "var(--green)" : pct >= 50 ? "var(--orange)" : "var(--red)";
      const msg = pct >= 80 ? "Excellent travail." : pct >= 50 ? "C'est en bonne voie." : "Revois le cours puis retente.";
      mount.innerHTML = `<div class="quiz card" style="text-align:center">
        <div class="score-ring">${ring(pct, 160, 12, color)}<div class="val"><div><b>${score}/${qs.length}</b><span class="muted small">${opts.points ? (score * opts.points / qs.length).toFixed(1).replace(".", ",") + " / " + opts.points + " pts" : pct + " %"}</span></div></div></div>
        <h2 style="margin:0 0 6px">${msg}</h2><p class="muted">${opts.seconds ? "Temps restant : " + fmt(Math.max(0, left)) : ""}</p>
        <div class="list" style="text-align:left;margin:18px 0">${results.map((r) => `<div class="row"><span class="num ${r.ok ? "done" : ""}" style="${r.ok ? "" : "background:rgba(255,69,58,.15);color:var(--red)"}">${r.ok ? "✓" : "✕"}</span><span class="body"><span class="d" style="color:var(--text)">${strip(r.q).slice(0, 140)}</span>${r.ok ? "" : `<br><span class="d">Réponse : ${r.good}</span>`}</span></div>`).join("")}</div>
        <button class="btn" id="again">Recommencer</button></div>`;
      $("#again", mount).addEventListener("click", () => runQuiz(mount, shuffle(questions), opts));
    }
    if (!qs.length) { mount.innerHTML = `<div class="empty">Pas encore de questions ici.</div>`; return; }
    render();
  }

  function vQuiz(sid, cid) {
    const s = sid && sid !== "tout" ? P1.get(sid) : null;
    const pool = [];
    (s ? [s] : mySubjects()).forEach((x) => x.chapters.filter((c) => !cid || c.id === cid).forEach((c) => (c.qcm || []).forEach((q) => pool.push([...q.slice(0, 4), x.short + " · " + c.t]))));
    const title = s ? "Quiz · " + s.name : "Quiz mélangé de mes matières";
    setTimeout(() => runQuiz($("#qm"), shuffle(pool).slice(0, 10)), 0);
    return `<div class="page">${topbar(s ? "#/m/" + s.id : "#/entrainement", s ? s.short || s.name : "Entraînement")}<h1 class="large" style="text-align:center">${esc(title)}</h1><p class="subtitle" style="text-align:center;margin-inline:auto">10 questions tirées au hasard, explication après chaque réponse.</p><div id="qm"></div></div>`;
  }

  function vAuto() {
    const pool = P1.epreuves.maths.automatismes;
    setTimeout(() => runQuiz($("#qm"), shuffle(pool).slice(0, 12), { seconds: 20 * 60, points: 6, onFinish: (p) => { S.scores.automatismes = Math.max(S.scores.automatismes || 0, p); save(); } }), 0);
    return `<div class="page">${topbar("#/epreuve/maths", "Épreuve de maths")}<p class="eyebrow" style="text-align:center">Épreuve anticipée · partie 1</p><h1 class="large" style="text-align:center">Automatismes</h1><p class="subtitle" style="text-align:center;margin-inline:auto">12 questions, sans calculatrice, notées sur 6 points. Chrono indicatif : 20 minutes. Les questions sont tirées d'une banque de ${pool.length} items.</p><div id="qm"></div></div>`;
  }

  function vFlash(sid, cid) {
    const s = P1.get(sid); const c = s && s.chapters.find((x) => x.id === cid); if (!c) return notFound();
    const cards = (c.cartes && c.cartes.length ? c.cartes : (c.qcm || []).map((q) => [q[0], q[1][q[2]] + (q[3] ? '<div style="opacity:.85;font-size:15px;margin-top:10px">' + q[3] + "</div>" : "")]));
    let i = 0;
    setTimeout(() => {
      const m = $("#fm");
      const draw = () => {
        m.innerHTML = `<p class="muted" style="text-align:center">${i + 1} / ${cards.length} · touche la carte pour la retourner</p>
          <div class="flash" id="fc"><div class="flash-inner"><div class="flash-face">${cards[i][0]}</div><div class="flash-face back">${cards[i][1]}</div></div></div>
          <div class="flex" style="justify-content:center;margin-top:20px"><button class="btn secondary" id="fp">Précédente</button><button class="btn" id="fn">Suivante</button></div>`;
        $("#fc").onclick = () => $("#fc").classList.toggle("flipped");
        $("#fp").onclick = () => { i = (i - 1 + cards.length) % cards.length; draw(); };
        $("#fn").onclick = () => { i = (i + 1) % cards.length; draw(); };
      };
      cards.length ? draw() : (m.innerHTML = '<div class="empty">Pas de fiches pour ce chapitre.</div>');
    }, 0);
    return `<div class="page">${topbar("#/c/" + sid + "/" + cid, c.t)}<h1 class="large" style="text-align:center">Fiches mémo</h1><p class="subtitle" style="text-align:center;margin-inline:auto">${esc(s.name)} · ${esc(c.t)}</p><div id="fm"></div></div>`;
  }

  function vEpreuves() {
    const fr = P1.epreuves.francais, ma = P1.epreuves.maths;
    return `<div class="page"><p class="eyebrow">Baccalauréat · épreuves de fin de Première</p><h1 class="large">Épreuves anticipées</h1>
      <p class="subtitle">En fin de Première, tu passes l'écrit et l'oral de français, et l'épreuve anticipée de mathématiques. Ici : formats officiels, méthodes, œuvres au programme et sujets d'entraînement corrigés.</p>
      <div class="grid cols-2">
        <a class="exam-card grad-fr" href="#/epreuve/francais"><div><span class="badge" style="background:rgba(255,255,255,.22);color:#fff">Écrit 4 h · oral 20 min</span><h3>Français</h3><p>${P1.sujets.filter((x) => x.exam === "francais").length} sujets d'écrit corrigés, ${fr.methodes.length} fiches méthode, œuvres au programme et préparation à l'oral.</p></div><span class="btn white small" style="align-self:flex-start">Ouvrir</span></a>
        <a class="exam-card grad-ma" href="#/epreuve/maths"><div><span class="badge" style="background:rgba(255,255,255,.22);color:#fff">2 h · sans calculatrice</span><h3>Mathématiques</h3><p>${ma.automatismes.length} automatismes, ${P1.sujets.filter((x) => x.exam === "maths").length} sujets complets corrigés (spécialité et tronc commun).</p></div><span class="btn white small" style="align-self:flex-start">Ouvrir</span></a>
      </div>
      <a class="card mt flex between" href="#/rediger" style="color:var(--text)"><div class="flex">${'<div class="icon" style="background:linear-gradient(145deg,#30d158,#0a84ff)">' + I.pen.replace("<svg", '<svg width="28" height="28"') + "</div>"}<div><b>Bien rédiger une copie</b><div class="muted small">Méthodes pas à pas en maths, français et physique-chimie, avec exemples concrets.</div></div></div><span class="chev">${I.chev}</span></a>
      <h2 class="section">Calendrier type</h2>
      <div class="list">${P1.epreuves.calendrier.map(([t, d]) => `<div class="row"><span class="body"><span class="t">${t}</span><br><span class="d">${d}</span></span></div>`).join("")}</div>
    </div>`;
  }

  let exTab = {};
  function vExam(which) {
    const E = P1.epreuves[which]; if (!E) return notFound();
    const tabs = which === "francais" ? [["format", "Format"], ["methodes", "Méthodes"], ["oeuvres", "Œuvres"], ["sujets", "Sujets"], ["oral", "Oral"]] : [["format", "Format"], ["automatismes", "Automatismes"], ["methodes", "Méthodes"], ["sujets", "Sujets"]];
    const t = exTab[which] || "format";
    let body = "";
    if (t === "format") body = `<div class="card lesson">${E.format}</div>`;
    if (t === "methodes") body = E.methodes.map(([h, html]) => qa(`<b style="font-size:18px">${h}</b>`, `<div class="lesson">${html}</div>`, "Lire la fiche", "Méthode")).join("");
    if (t === "oral") body = `<div class="card lesson">${E.oral}</div>`;
    if (t === "oeuvres") body = `<div class="card lesson">${E.oeuvresIntro}</div>` + E.oeuvres.map((o) => `<h2 class="section">${o.objet}</h2><div class="list">${o.items.map(([a, ti, p]) => `<div class="row"><span class="body"><span class="t">${ti}</span> <span class="muted">· ${a}</span><br><span class="d">Parcours : ${p}</span></span></div>`).join("")}</div>`).join("");
    if (t === "automatismes") body = `<div class="card flex between"><div><b>Série chronométrée</b><div class="muted small">12 questions tirées au hasard, 20 minutes, note sur 6.${S.scores.automatismes != null ? " Meilleur score : " + S.scores.automatismes + " %." : ""}</div></div><a class="btn" href="#/automatismes">${I.bolt} Lancer</a></div><div class="card mt lesson">${E.autoIntro}</div>`;
    if (t === "sujets") body = `<div class="list">${P1.sujets.filter((x) => x.exam === which).map((x) => `<a class="row" href="#/sujet/${x.id}"><span class="body"><span class="t">${x.title}</span><br><span class="d">${x.kind} · ${x.duree}</span></span><span class="chev">${I.chev}</span></a>`).join("")}</div>`;
    return `<div class="page">${topbar("#/epreuves", "Épreuves")}<div class="subject-head"><div class="icon lg" style="background:${which === "francais" ? "linear-gradient(135deg,#ff375f,#ff9f0a)" : "linear-gradient(135deg,#5e5ce6,#0a84ff)"}">${which === "francais" ? "Aa" : "∑"}</div><div class="info"><p class="eyebrow">Épreuve anticipée</p><h1 class="large">${which === "francais" ? "Français" : "Mathématiques"}</h1></div></div>
      <div class="segmented">${tabs.map(([k, l]) => `<button class="${k === t ? "on" : ""}" data-ex="${which}:${k}">${l}</button>`).join("")}</div>${body}</div>`;
  }

  function vSujet(id) {
    const x = P1.sujets.find((s) => s.id === id); if (!x) return notFound();
    return `<div class="page">${topbar("#/epreuve/" + x.exam, x.exam === "francais" ? "Français" : "Mathématiques", `<button class="btn small secondary" data-act="print">${I.print}</button>`)}
      <p class="eyebrow">${x.kind} · ${x.duree}</p><h1 class="large">${x.title}</h1>
      <div class="card flex between" style="margin:16px 0 22px"><div><b>Conseil</b><div class="muted small">Traite le sujet dans les conditions réelles avant d'afficher le corrigé.</div></div><div class="flex"><button class="btn secondary" data-act="chrono" data-min="${x.minutes || 120}">Chrono ${x.minutes ? Math.floor(x.minutes / 60) + " h" + (x.minutes % 60 ? x.minutes % 60 : "") : "2 h"}</button><button class="btn" data-act="corr">Afficher le corrigé</button></div></div>
      <div class="sujet" id="sujet">${x.html}<div class="corrige"><h3>Corrigé</h3>${x.corrige}</div></div></div>`;
  }


  /* ---------- planning de révisions ---------- */
  const TYPES = { ma: ["Maths", "blue"], fr: ["Français", "red"], me: ["Méthode", "green"], qz: ["Quiz", "orange"], sp: ["Spécialité", ""] };
  const fmtD = (d) => d.toLocaleDateString("fr-FR", { day: "numeric", month: "short" });
  const plan = () => P1.buildPlan({ voie: S.voie, specs: S.specs });
  const curWeek = (weeks) => { const n = new Date(); return weeks.find((w) => n >= w.debut && n < new Date(w.fin.getFullYear(), w.fin.getMonth(), w.fin.getDate() + 1)) || (n < weeks[0].debut ? weeks[0] : weeks[weeks.length - 1]); };
  const taskRow = (w, tk, j) => { const id = w.i + "-" + j, on = !!S.plan[id], ty = TYPES[tk.type] || TYPES.sp;
    return `<div class="row task"><button class="num ${on ? "done" : ""}" data-plan="${id}" aria-label="${on ? "Décocher" : "Cocher"}">${on ? "✓" : ""}</button><a class="body" href="${tk.href}"><span class="t" style="font-weight:500;${on ? "text-decoration:line-through;color:var(--text-2)" : ""}">${tk.titre}</span><br><span class="d">${tk.jour} · ${tk.duree}</span></a><span class="badge ${ty[1]}">${ty[0]}</span></div>`; };
  const weekDone = (w) => w.tasks.filter((_, j) => S.plan[w.i + "-" + j]).length;
  function vPlanning() {
    const weeks = plan(), cw = curWeek(weeks);
    const all = weeks.reduce((a, w) => a + w.tasks.length, 0), done = weeks.reduce((a, w) => a + weekDone(w), 0);
    const spes = S.voie === "techno" ? (S.serie || "voie technologique") : S.specs.map((id) => P1.get(id)?.short || id).join(", ");
    return `<div class="page"><p class="eyebrow">Du 7 décembre aux épreuves de juin</p><h1 class="large">Planning de révisions</h1>
      <p class="subtitle">Environ 30 minutes par jour, 27 semaines en 6 étapes. Chaque tâche ouvre directement le bon chapitre, le bon exercice ou le bon sujet. ${spes ? "Adapté à ton profil : " + esc(spes) + " (maths " + esc(weeks[0].maths) + ")." : `<a href="#" data-act="onboard">Indique tes spécialités</a> pour un planning sur mesure.`}</p>
      <div class="card"><div class="flex between"><b>${done} tâches faites sur ${all}</b><span class="muted small">${Math.round((done / all) * 100)} %</span></div><div class="progress" style="height:8px"><i style="width:${(done / all) * 100}%"></i></div>
        <div class="phases">${P1.planPhases.map((ph) => `<div style="flex:${ph.to - ph.from + 1};background:${ph.couleur}${cw.phase.id === ph.id ? "" : "55"}" title="${ph.nom}"></div>`).join("")}</div>
        <div class="phase-legend">${P1.planPhases.map((ph) => `<span><i style="background:${ph.couleur}"></i>${ph.nom}</span>`).join("")}</div></div>
      <h2 class="section">Cette semaine · ${fmtD(cw.debut)} au ${fmtD(cw.fin)}</h2>
      <div class="card" style="border-top:4px solid ${cw.phase.couleur}"><p class="eyebrow" style="color:${cw.phase.couleur}">${cw.phase.nom}</p><p class="muted" style="margin:0 0 12px">${cw.phase.desc}</p><div class="list" style="box-shadow:none;background:var(--bg)">${cw.tasks.map((tk, j) => taskRow(cw, tk, j)).join("")}</div></div>
      <h2 class="section">Toutes les semaines</h2>
      ${weeks.map((w) => { const d = weekDone(w); return `<details class="week" ${w === cw ? "open" : ""}><summary><span class="dot" style="background:${w.phase.couleur}"></span><span class="body"><b>Semaine ${w.i + 1}</b> · ${fmtD(w.debut)} au ${fmtD(w.fin)}<br><span class="muted small">${w.phase.nom}</span></span><span class="badge ${d === w.tasks.length ? "green" : ""}">${d}/${w.tasks.length}</span></summary><div class="list" style="box-shadow:none">${w.tasks.map((tk, j) => taskRow(w, tk, j)).join("")}</div></details>`; }).join("")}
      <div class="card mt lesson"><h3>À savoir</h3><ul><li>Les dates exactes des épreuves sont publiées chaque année au Bulletin officiel. Le planning vise un écrit de français et une épreuve de maths mi-juin, puis l'oral fin juin.</li><li>Pendant les vacances d'hiver et de printemps (dates selon ta zone), garde la série d'automatismes et allège le reste.</li><li>Une semaine en retard ? Pas grave : fais les tâches de maths et de français en priorité, saute le reste.</li></ul></div>
    </div>`;
  }
  function homePlanCard() {
    const weeks = plan(), cw = curWeek(weeks), d = weekDone(cw);
    return `<h2 class="section">Cette semaine <a href="#/planning">Planning complet</a></h2><div class="card" style="border-top:4px solid ${cw.phase.couleur}"><div class="flex between"><div><p class="eyebrow" style="color:${cw.phase.couleur};margin:0">${cw.phase.nom} · semaine ${cw.i + 1} sur ${weeks.length}</p><b>${fmtD(cw.debut)} au ${fmtD(cw.fin)}</b></div><span class="badge ${d === cw.tasks.length ? "green" : "blue"}">${d}/${cw.tasks.length} faites</span></div><div class="list mt" style="box-shadow:none;background:var(--bg)">${cw.tasks.map((tk, j) => taskRow(cw, tk, j)).join("")}</div></div>`;
  }

  let redTab = "maths";
  function vRediger() {
    const R = P1.rediger, M = R[redTab];
    const tabs = [["maths", "Mathématiques"], ["francais", "Français"], ["pc", "Physique-chimie"]];
    const checks = S.checks[redTab] || [];
    const cmpHTML = (st) => st.bad ? `<div class="cmp"><div class="bad"><b>À éviter</b>${st.bad}</div><div class="good"><b>À faire</b>${st.good}</div></div>` : "";
    return `<div class="page"><p class="eyebrow">Méthode · épreuves de juin</p><h1 class="large">Bien rédiger</h1>
      <p class="subtitle">Les étapes à suivre pour rédiger une copie claire, expliquées simplement, avec pour chaque étape un exemple à éviter et un exemple réussi.</p>
      <div class="segmented">${tabs.map(([k, l]) => `<button class="${k === redTab ? "on" : ""}" data-red="${k}">${l}</button>`).join("")}</div>
      <div class="card lesson"><h3>${M.titre}</h3><p style="margin:0">${M.intro}</p></div>
      <div class="scroll-steps">${M.etapes.map((st, i) => `<a href="#etape-${i + 1}" data-goto="etape-${i + 1}">${i + 1}. ${esc(st.t)}</a>`).join("")}</div>
      <div class="steps">${M.etapes.map((st, i) => `<section class="card step lesson" id="etape-${i + 1}"><div class="step-head"><span class="step-num">${i + 1}</span><h3>${st.t}</h3></div>${st.html}${cmpHTML(st)}</section>`).join("")}</div>
      <h2 class="section">${M.exemple.titre}</h2><div class="card lesson">${M.exemple.html}</div>
      <h2 class="section">${M.modele.titre}</h2><div class="card lesson">${M.modele.html}</div>
      <h2 class="section">Les erreurs qui coûtent des points</h2><div class="card lesson"><ul class="errs">${M.erreurs.map((e) => `<li>${e}</li>`).join("")}</ul></div>
      <h2 class="section">Avant de rendre la copie <span class="muted small" style="font-weight:500">${checks.length}/${M.check.length} vérifiés</span></h2>
      <div class="list">${M.check.map((c, i) => `<button class="row" data-chk="${i}"><span class="num ${checks.includes(i) ? "done" : ""}">${checks.includes(i) ? "✓" : ""}</span><span class="body"><span class="t" style="font-weight:500">${c}</span></span></button>`).join("")}</div>
      <div class="flex mt"><button class="btn secondary small" data-act="chkreset">Tout décocher</button>${redTab === "maths" ? `<a class="btn small" href="#/epreuve/maths">S'entraîner sur un sujet de maths</a>` : redTab === "francais" ? `<a class="btn small" href="#/epreuve/francais">S'entraîner sur un sujet de français</a>` : `<a class="btn small" href="#/m/pc">Exercices de physique-chimie</a>`}</div>
      <h2 class="section">Conseils pour accompagner son enfant</h2><div class="card lesson">${R.parents}</div>
    </div>`;
  }

  function vEntrainement() {
    const mine = mySubjects().filter((s) => s.chapters.some((c) => (c.qcm || []).length));
    return `<div class="page"><p class="eyebrow">Mémorisation active</p><h1 class="large">Entraînement</h1><p class="subtitle">Des sessions courtes, efficaces, avec correction immédiate.</p>
      <div class="grid cols-2">
        <a class="exam-card grad-ma" href="#/automatismes"><div><h3>Automatismes</h3><p>Série chronométrée de l'épreuve anticipée de mathématiques.</p></div><span class="btn white small" style="align-self:flex-start">Go</span></a>
        <a class="exam-card" style="background:linear-gradient(135deg,#30d158,#0a84ff)" href="#/quiz/tout"><div><h3>Quiz mélangé</h3><p>10 questions issues de toutes tes matières.</p></div><span class="btn white small" style="align-self:flex-start">Go</span></a>
      </div>
      <h2 class="section">Quiz par matière</h2><div class="grid cols-3">${mine.map((s) => `<a class="tile" href="#/quiz/${s.id}">${iconHTML(s)}<div class="meta"><div class="name">${esc(s.short || s.name)}</div><div class="sub">${s.chapters.reduce((a, c) => a + (c.qcm || []).length, 0)} questions</div></div><span class="chev">${I.chev}</span></a>`).join("")}</div>
      <h2 class="section">Toutes les matières</h2><div class="grid cols-3">${subjects.filter((s) => !mine.includes(s)).map((s) => `<a class="tile" href="#/quiz/${s.id}">${iconHTML(s)}<div class="meta"><div class="name">${esc(s.short || s.name)}</div><div class="sub">${s.group === "techno" ? esc(s.serie) : s.group === "spe" ? "Spécialité" : "Tronc commun"}</div></div><span class="chev">${I.chev}</span></a>`).join("")}</div>
    </div>`;
  }

  // Index de recherche construit une seule fois.
  let INDEX;
  function buildIndex() {
    INDEX = [];
    subjects.forEach((s) => s.chapters.forEach((c) => {
      INDEX.push({ href: `#/c/${s.id}/${c.id}`, s, title: c.t, text: norm(c.t + " " + (c.d || "") + " " + (c.cours || []).map(([h, x]) => h + " " + strip(x)).join(" ")) , raw: (c.cours || []).map(([h, x]) => strip(x)).join(" ") });
    }));
    P1.sujets.forEach((x) => INDEX.push({ href: "#/sujet/" + x.id, s: null, title: x.title, text: norm(x.title + " " + strip(x.html)), raw: strip(x.html) }));
  }
  function vRecherche() {
    setTimeout(() => { const inp = $("#q"); inp.focus(); inp.addEventListener("input", () => doSearch(inp.value)); doSearch(inp.value); }, 0);
    return `<div class="page"><h1 class="large">Recherche</h1><p class="subtitle">Cherche une notion dans tous les cours et tous les sujets : « dérivée », « Lewis », « Olympe de Gouges », « mitose »…</p>
      <label class="search">${I.search}<input id="q" type="search" placeholder="Rechercher dans Lumen" autocomplete="off" value="${esc(ss.get("lumen.q") || "")}" /></label><div id="results"></div></div>`;
  }
  function doSearch(q) {
    ss.set("lumen.q", q);
    const out = $("#results"); if (!out) return;
    const n = norm(q.trim());
    if (n.length < 2) { out.innerHTML = `<div class="empty">Tape au moins deux lettres.</div>`; return; }
    if (!INDEX) buildIndex();
    const words = n.split(/\s+/);
    const hits = INDEX.map((e) => ({ e, sc: words.every((w) => e.text.includes(w)) ? words.reduce((a, w) => a + (norm(e.title).includes(w) ? 5 : 1), 0) : 0 })).filter((h) => h.sc).sort((a, b) => b.sc - a.sc).slice(0, 40);
    if (!hits.length) { out.innerHTML = `<div class="empty">Aucun résultat pour « ${esc(q)} ».</div>`; return; }
    out.innerHTML = `<div class="list">${hits.map(({ e }) => {
      const rawN = norm(e.raw); const p = rawN.indexOf(words[0]); const snip = p >= 0 ? e.raw.slice(Math.max(0, p - 60), p + 120) : e.raw.slice(0, 160);
      const mark = esc(snip).replace(new RegExp("(" + q.trim().split(/\s+/).map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|") + ")", "gi"), "<mark>$1</mark>");
      return `<a class="row has-icon" href="${e.href}">${e.s ? iconHTML(e.s, "mini-icon") : '<span class="mini-icon" style="background:#ff375f">S</span>'}<span class="body"><span class="t">${esc(e.title)}</span> <span class="muted small">· ${e.s ? esc(e.s.short || e.s.name) : "Sujet d'épreuve"}</span><br><span class="d">…${mark}…</span></span><span class="chev">${I.chev}</span></a>`;
    }).join("")}</div>`;
  }

  function vProfil() {
    const all = Object.keys(S.done).length;
    const mine = mySubjects();
    return `<div class="page"><h1 class="large">Profil</h1><p class="subtitle">Tes données restent sur cet appareil.</p>
      <div class="grid cols-2">
        <div class="card"><p class="eyebrow">Mon parcours</p><dl class="kv"><dt>Voie</dt><dd>${S.voie === "techno" ? "Technologique" : S.voie === "generale" ? "Générale" : "Non choisie"}</dd>${S.voie === "techno" ? `<dt>Série</dt><dd>${esc(S.serie || "")}</dd>` : `<dt>Spécialités</dt><dd>${S.specs.map((id) => esc(P1.get(id)?.short || id)).join(", ") || "Aucune"}</dd>`}</dl><button class="btn mt" data-act="onboard">Modifier</button></div>
        <div class="card"><p class="eyebrow">Apparence</p><div class="segmented" style="margin:6px 0 0">${[["auto", "Automatique"], ["light", "Clair"], ["dark", "Sombre"]].map(([k, l]) => `<button class="${S.theme === k ? "on" : ""}" data-set-theme="${k}">${l}</button>`).join("")}</div><p class="muted small">Lumen fonctionne aussi hors ligne et peut être ajoutée à l'écran d'accueil.</p></div>
      </div>
      <h2 class="section">Progression</h2>
      <div class="card"><div class="flex"><div class="ring-sm" style="width:84px;height:84px;position:relative">${ring(Math.round((all / totals.ch) * 100), 84, 8)}<div style="position:absolute;inset:0;display:grid;place-items:center;font-weight:700">${all}</div></div><div><b>${all} chapitres validés sur ${totals.ch}</b><div class="muted small">Série en cours : ${streak()} jour(s). Jours d'étude : ${S.days.length}.</div></div></div></div>
      <div class="list mt">${mine.map((s) => `<a class="row has-icon" href="#/m/${s.id}">${iconHTML(s, "mini-icon")}<span class="body"><span class="t">${esc(s.name)}</span><div class="progress"><i style="width:${subjProgress(s)}%;background:${s.color[1]}"></i></div></span><span class="muted small">${subjProgress(s)} %</span></a>`).join("")}</div>
      <h2 class="section">Données</h2><div class="flex"><button class="btn danger" data-act="reset">Réinitialiser ma progression</button></div>
      <p class="muted small mt">Contenu rédigé à partir des programmes officiels de Première (BO). Vérifie toujours les modalités d'examen de ton année auprès de ton établissement et sur education.gouv.fr.</p>
    </div>`;
  }

  function onboard() {
    let voie = S.voie || "generale", specs = S.specs.slice(), serie = S.serie || series()[0];
    const draw = (sh) => {
      sh.innerHTML = `<h2 style="margin:0 0 4px;letter-spacing:-.02em">Ton parcours</h2><p class="muted">Lumen adapte l'accueil et le menu à tes matières.</p>
        <div class="segmented">${[["generale", "Voie générale"], ["techno", "Voie technologique"]].map(([k, l]) => `<button class="${voie === k ? "on" : ""}" data-v="${k}">${l}</button>`).join("")}</div>
        ${voie === "generale" ? `<b>Choisis 3 spécialités</b> <span class="muted small">(${specs.length}/3)</span><div class="check-grid">${byGroup("spe").map((s) => `<button class="check ${specs.includes(s.id) ? "on" : ""}" data-s="${s.id}">${iconHTML(s, "mini-icon")}${esc(s.short || s.name)}</button>`).join("")}</div>`
        : `<b>Choisis ta série</b><div class="check-grid">${series().map((se) => `<button class="check ${serie === se ? "on" : ""}" data-se="${esc(se)}">${esc(se)}</button>`).join("")}</div>`}
        <div class="flex" style="justify-content:flex-end"><button class="btn secondary" id="cancel">Annuler</button><button class="btn" id="ok">Enregistrer</button></div>`;
      sh.querySelectorAll("[data-v]").forEach((b) => b.onclick = () => { voie = b.dataset.v; draw(sh); });
      sh.querySelectorAll("[data-s]").forEach((b) => b.onclick = () => { const id = b.dataset.s; if (specs.includes(id)) specs = specs.filter((x) => x !== id); else if (specs.length < 3) specs.push(id); else toast("Trois spécialités maximum"); draw(sh); });
      sh.querySelectorAll("[data-se]").forEach((b) => b.onclick = () => { serie = b.dataset.se; draw(sh); });
      $("#cancel", sh).onclick = closeSheet;
      $("#ok", sh).onclick = () => { S.voie = voie; S.specs = specs; S.serie = voie === "techno" ? serie : null; save(); closeSheet(); route(); toast("Parcours enregistré"); };
    };
    openSheet("", draw);
  }

  function notFound() { return `<div class="page empty"><h1>Page introuvable</h1><a class="btn" href="#/">Revenir à l'accueil</a></div>`; }

  /* ---------------- routeur ---------------- */
  function route() {
    runQuiz.stop && runQuiz.stop();
    clearInterval(chronoId);
    const parts = location.hash.replace(/^#\/?/, "").split("/").map(decodeURIComponent);
    const [p, a, b, c] = parts;
    let html, nav = "";
    switch (p) {
      case "": case undefined: html = vHome(); nav = "home"; break;
      case "matieres": html = vMatieres(); nav = "matieres"; break;
      case "m": html = vSubject(a); nav = "matieres"; break;
      case "c": html = vChapter(a, b, c); nav = "matieres"; break;
      case "flash": html = vFlash(a, b); nav = "matieres"; break;
      case "quiz": html = vQuiz(a, b); nav = "entrainement"; break;
      case "automatismes": html = vAuto(); nav = "epreuves"; break;
      case "epreuves": html = vEpreuves(); nav = "epreuves"; break;
      case "epreuve": html = vExam(a); nav = "epreuves"; break;
      case "sujet": html = vSujet(a); nav = "epreuves"; break;
      case "entrainement": html = vEntrainement(); nav = "entrainement"; break;
      case "recherche": html = vRecherche(); nav = "recherche"; break;
      case "profil": html = vProfil(); nav = "profil"; break;
      case "rediger": html = vRediger(); nav = "rediger"; break;
      case "planning": html = vPlanning(); nav = "planning"; break;
      case "config": {
        // Lien de configuration : #/config/generale/maths,pc,llcer ou #/config/techno/STMG
        if (a === "techno") { S.voie = "techno"; S.serie = series().find((x) => x.startsWith(b || "")) || null; S.specs = []; }
        else { S.voie = "generale"; S.specs = (b || "").split(",").filter((id) => P1.get(id)?.group === "spe").slice(0, 3); S.serie = null; }
        save(); ss.set("lumen.onb", "1"); location.replace("#/planning"); toast("Profil enregistré"); return;
      }
      default: html = notFound();
    }
    view.innerHTML = html;
    renderNav(nav);
    if (p === "c") {
      const s = P1.get(a), ch = s && s.chapters.find((x) => x.id === b);
      const m = $("#quizMount");
      if (m && ch) runQuiz(m, ch.qcm, { onFinish: (pct) => { const k = ck(a, b); S.scores[k] = Math.max(S.scores[k] || 0, pct); if (pct >= 80 && !S.done[k]) { S.done[k] = true; toast("Chapitre validé automatiquement (≥ 80 %)"); } save(); } });
    }
    window.scrollTo(0, 0);
  }

  let chronoId = null;
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-act],[data-tab],[data-mt],[data-ex],[data-set-theme],[data-red],[data-chk],[data-goto],[data-plan]");
    if (!t) return;
    if (t.dataset.tab) { const [, , sid, cid] = location.hash.split("/"); location.hash = `#/c/${sid}/${cid}/${t.dataset.tab}`; return; }
    if (t.dataset.plan) { const id = t.dataset.plan; if (S.plan[id]) delete S.plan[id]; else { S.plan[id] = true; touchDay(); } save(); const y = scrollY; const open = [...document.querySelectorAll("details.week")].map((d) => d.open); route(); document.querySelectorAll("details.week").forEach((d, i) => { d.open = open[i] ?? d.open; }); scrollTo(0, y); return; }
    if (t.dataset.red) { redTab = t.dataset.red; route(); return; }
    if (t.dataset.goto) { e.preventDefault(); document.getElementById(t.dataset.goto)?.scrollIntoView({ behavior: "smooth", block: "start" }); return; }
    if (t.dataset.chk != null) { const i = +t.dataset.chk; const a = S.checks[redTab] || []; S.checks[redTab] = a.includes(i) ? a.filter((x) => x !== i) : [...a, i]; save(); const y = scrollY; route(); scrollTo(0, y); return; }
    if (t.dataset.mt) { matTab = t.dataset.mt; route(); return; }
    if (t.dataset.ex) { const [w, k] = t.dataset.ex.split(":"); exTab[w] = k; route(); return; }
    if (t.dataset.setTheme) { S.theme = t.dataset.setTheme; save(); applyTheme(); route(); return; }
    const act = t.dataset.act;
    if (act === "qa") t.closest(".qa").classList.toggle("open");
    if (act === "onboard") { e.preventDefault(); onboard(); }
    if (act === "chkreset") { S.checks[redTab] = []; save(); const y = scrollY; route(); scrollTo(0, y); }
    if (act === "print") { document.querySelectorAll(".qa").forEach((q) => q.classList.add("open")); window.print(); }
    if (act === "flash") { const [, , sid, cid] = location.hash.split("/"); location.hash = `#/flash/${sid}/${cid}`; }
    if (act === "done") { const [, , sid, cid] = location.hash.split("/"); const k = ck(sid, cid); if (S.done[k]) delete S.done[k]; else { S.done[k] = true; toast("Chapitre validé"); } touchDay(); save(); route(); }
    if (act === "corr") { const el = $("#sujet"); el.classList.toggle("show-corr"); t.textContent = el.classList.contains("show-corr") ? "Masquer le corrigé" : "Afficher le corrigé"; }
    if (act === "chrono") {
      let left = +t.dataset.min * 60; clearInterval(chronoId);
      const f = () => { const h = Math.floor(left / 3600), m = Math.floor((left % 3600) / 60), s = left % 60; t.textContent = (h ? h + ":" : "") + String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0"); };
      f(); chronoId = setInterval(() => { left--; f(); if (left <= 0) { clearInterval(chronoId); toast("Temps écoulé !"); } }, 1000);
    }
    if (act === "reset") openSheet(`<h2 style="margin:0 0 6px">Effacer ta progression ?</h2><p class="muted">Chapitres validés, scores et série de jours seront supprimés sur cet appareil.</p><div class="flex" style="justify-content:flex-end"><button class="btn secondary" id="rNo">Annuler</button><button class="btn danger" id="rYes">Effacer</button></div>`, (sh) => {
      $("#rNo", sh).onclick = closeSheet;
      $("#rYes", sh).onclick = () => { S.done = {}; S.scores = {}; S.recent = []; S.days = []; save(); closeSheet(); route(); toast("Progression réinitialisée"); };
    });
  });
  addEventListener("keydown", (e) => { if (e.key === "Escape") closeSheet(); if ((e.metaKey || e.ctrlKey) && e.key === "k") { e.preventDefault(); location.hash = "#/recherche"; } });
  addEventListener("hashchange", route);
  setInterval(() => { const c = $(".count"); if (c) c.innerHTML = countdownHTML(); }, 30000);

  applyTheme();
  route();
  if (!S.voie && !ss.get("lumen.onb")) { ss.set("lumen.onb", "1"); setTimeout(onboard, 500); }
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("sw.js").catch(() => {});
})();
