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
  const defaults = { voie: null, specs: [], done: {}, scores: {}, recent: [], theme: "auto", days: [], checks: {}, plan: {} };
  let S;
  try { S = Object.assign({}, defaults, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch { S = Object.assign({}, defaults); }
  // Profil fixe : Première générale, spécialités Mathématiques, Physique-chimie et LLCER anglais.
  S.voie = "generale"; S.specs = ["maths", "pc", "llcer"];
  delete S.serie;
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
  const ck = (sid, cid) => sid + "/" + cid;
  function subjProgress(s) {
    const n = s.chapters.length; if (!n) return 0;
    return Math.round((s.chapters.filter((c) => S.done[ck(s.id, c.id)]).length / n) * 100);
  }
  function mySubjects() {
    const commun = byGroup("commun");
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
  // Quatre onglets seulement : Accueil, Matières, Épreuves, Moi. La recherche est une loupe en haut des pages.
  const NAV = [
    ["#/", "Accueil", I.home, "home"],
    ["#/matieres", "Matières", I.book, "matieres"],
    ["#/epreuves", "Épreuves", I.exam, "epreuves"],
    ["#/profil", "Moi", I.person, "profil"],
  ];
  function renderNav(active) {
    $("#sidenav").innerHTML =
      NAV.map(([h, l, ic, k]) => `<a class="nav-item ${k === active ? "active" : ""}" href="${h}">${ic}${l}</a>`).join("") +
      `<a class="nav-item" href="#/recherche">${I.search}Rechercher</a>` +
      `<div class="nav-label">Mes spécialités</div>` +
      S.specs.map((id) => P1.get(id)).filter(Boolean).map((s) => `<a class="nav-item ${location.hash.startsWith("#/m/" + s.id) || location.hash.startsWith("#/c/" + s.id + "/") ? "active" : ""}" href="#/m/${s.id}">${iconHTML(s, "mini-icon")}<span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(s.short || s.name)}</span></a>`).join("");
    $("#sidefoot").innerHTML = "";
    $("#tabbar").innerHTML = NAV.map(([h, l, ic, k]) => `<a class="tab ${k === active ? "active" : ""}" href="${h}">${ic}<span>${l}</span></a>`).join("");
  }
  // En-tête des pages principales : titre et loupe de recherche.
  const pageHead = (title, eyebrow) => `<header class="phead"><div>${eyebrow ? `<p class="eyebrow">${eyebrow}</p>` : ""}<h1 class="large">${title}</h1></div><a class="icon-btn" href="#/recherche" aria-label="Rechercher">${I.search}</a></header>`;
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

  function daysLeft() { return Math.max(0, Math.ceil((examDate() - new Date()) / 864e5)); }
  const pill = () => `<span class="pill">${I.cal} J-${daysLeft()} avant l'écrit de français</span>`;
  const subjRow = (s) => { const n = s.chapters.length, d = s.chapters.filter((c) => S.done[ck(s.id, c.id)]).length;
    return `<a class="row has-icon subj" href="#/m/${s.id}">${iconHTML(s, "icon sm")}<span class="body"><span class="t">${esc(s.name.length > 30 ? s.short : s.name)}</span><br><span class="d">${d} chapitre${d > 1 ? "s" : ""} sur ${n} terminé${d > 1 ? "s" : ""}</span><div class="progress"><i style="width:${n ? (d / n) * 100 : 0}%;background:${s.color[1]}"></i></div></span><span class="chev">${I.chev}</span></a>`; };

  /* ---------- séance du jour ---------- */
  const JOURS = ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"];
  const RANG = { Lundi: 1, Mardi: 2, Mercredi: 3, Jeudi: 4, Vendredi: 5, Samedi: 6, "Week-end": 6, Dimanche: 7 };
  function seance() {
    const weeks = plan(), cw = curWeek(weeks), dow = new Date().getDay(), nom = JOURS[dow], rang = RANG[nom];
    const all = cw.tasks.map((tk, j) => ({ tk, id: cw.i + "-" + j, on: !!S.plan[cw.i + "-" + j] }));
    // Avant le premier lundi du planning : rien d'imposé, on propose de prendre de l'avance.
    if (new Date() < weeks[0].debut) return { weeks, cw, today: [], late: [], extra: all.filter((x) => !x.on), all, avant: true };
    const today = all.filter((x) => x.tk.jour === nom || x.tk.jour === "Chaque jour" || ((dow === 0 || dow === 6) && x.tk.jour === "Week-end"));
    const late = all.filter((x) => !x.on && RANG[x.tk.jour] && RANG[x.tk.jour] < rang && !today.includes(x));
    const extra = all.filter((x) => !x.on && !today.includes(x) && !late.includes(x));
    return { weeks, cw, today, late, extra, all };
  }
  const taskLink = (x, cls = "trow") => `<div class="${cls}${x.on ? " on" : ""}"><button class="tick" data-plan="${x.id}" aria-label="${x.on ? "Décocher" : "Cocher"}">${x.on ? I.check : ""}</button><a href="${x.tk.href}" data-task="${x.id}"><span class="t">${x.tk.titre}</span><span class="d">${x.tk.duree}</span></a></div>`;

  function vHome() {
    const hour = new Date().getHours();
    const hello = hour < 6 ? "Bonne nuit" : hour < 18 ? "Bonjour" : "Bonsoir";
    const dateStr = new Date().toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" });
    const { weeks, cw, today, late, extra, avant } = seance();
    const todo = today.filter((x) => !x.on), doneN = today.length - todo.length;
    const next = todo[0] || late[0] || extra[0];
    let head, btn;
    if (todo.length) {
      head = doneN ? `Encore ${todo.length} tâche${todo.length > 1 ? "s" : ""}, tu y es presque` : `${today.length} tâche${today.length > 1 ? "s" : ""}, environ 30 minutes`;
      btn = `<a class="btn big white wide" href="${next.tk.href}" data-task="${next.id}">${doneN ? "Continuer" : "Commencer"}</a>`;
    } else if (today.length) {
      head = "Séance terminée, bravo !";
      btn = next ? `<a class="btn big glass wide" href="${next.tk.href}" data-task="${next.id}">Prendre de l'avance</a>` : `<a class="btn big glass wide" href="#/planning">Voir mon planning</a>`;
    } else if (avant) {
      head = "Ton planning commence " + weeks[0].debut.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" });
      btn = `<a class="btn big white wide" href="${next.tk.href}" data-task="${next.id}">Prendre de l'avance</a>`;
    } else {
      head = "Pas de tâche prévue aujourd'hui";
      btn = next ? `<a class="btn big white wide" href="${next.tk.href}" data-task="${next.id}">Avancer sur la semaine</a>` : `<a class="btn big glass wide" href="#/planning">Voir mon planning</a>`;
    }
    const recent = S.recent.map((k) => { const [sid, cid] = k.split("/"); const s = P1.get(sid); const c = s && s.chapters.find((x) => x.id === cid); return s && c ? { s, c } : null; }).filter(Boolean)[0];
    return `<div class="page">
      ${pageHead(hello, esc(dateStr))}
      <section class="today" style="--ph:${cw.phase.couleur}">
        <div class="flex between"><p class="eyebrow">${avant ? "Bientôt" : "Ta séance du jour"}</p><span class="week">Semaine ${cw.i + 1} sur ${weeks.length}</span></div>
        <h2>${head}</h2>
        ${today.length ? `<div class="bar"><i style="width:${(doneN / today.length) * 100}%"></i></div><div class="tlist">${today.map((x) => taskLink(x)).join("")}</div>` : ""}
        ${btn}
      </section>
      ${late.length ? `<h2 class="section">À rattraper <span class="badge orange">${late.length}</span></h2><div class="tcard">${late.slice(0, 3).map((x) => taskLink(x, "trow dark")).join("")}${late.length > 3 ? `<a class="more" href="#/planning">Voir les ${late.length} tâches dans le planning</a>` : ""}</div>` : ""}
      <div class="mt">${pill()}</div>
      ${recent ? `<h2 class="section">Reprendre</h2><div class="list"><a class="row has-icon subj" href="#/c/${recent.s.id}/${recent.c.id}">${iconHTML(recent.s, "icon sm")}<span class="body"><span class="d">${esc(recent.s.short || recent.s.name)}</span><br><span class="t">${esc(recent.c.t)}</span></span><span class="chev">${I.chev}</span></a></div>` : ""}
      <h2 class="section">Mes spécialités</h2>
      <div class="list">${S.specs.map((id) => P1.get(id)).filter(Boolean).map(subjRow).join("")}</div>
      <h2 class="section">S'entraîner</h2>
      <div class="duo">
        <a class="action" href="#/quiz/tout">${I.bolt}<b>Quiz rapide</b><span>10 questions</span></a>
        <a class="action" href="#/automatismes">${I.cal}<b>Automatismes</b><span>Maths · 20 min</span></a>
      </div>
      <div class="list mt"><a class="row" href="#/planning"><span class="body"><span class="t">Voir tout mon planning</span><br><span class="d">27 semaines jusqu'aux épreuves de juin</span></span><span class="chev">${I.chev}</span></a></div>
    </div>`;
  }

  function vMatieres() {
    const spe = S.specs.map((id) => P1.get(id)).filter(Boolean);
    return `<div class="page">${pageHead("Matières", "Première générale")}
      <h2 class="section first">Mes spécialités</h2><div class="list">${spe.map(subjRow).join("")}</div>
      <h2 class="section">Tronc commun</h2><div class="list">${byGroup("commun").map(subjRow).join("")}</div>
    </div>`;
  }

  function vSubject(sid) {
    const s = P1.get(sid); if (!s) return notFound();
    const n = s.chapters.length, d = s.chapters.filter((c) => S.done[ck(s.id, c.id)]).length;
    const nextI = Math.max(0, s.chapters.findIndex((c) => !S.done[ck(s.id, c.id)]));
    const nq = s.chapters.reduce((a, c) => a + (c.qcm || []).length, 0);
    return `<div class="page">${topbar("#/matieres", "Matières")}
      <div class="shead">${iconHTML(s, "icon lg")}<div><p class="eyebrow">${s.group === "commun" ? "Tronc commun" : "Spécialité"}</p><h1 class="large">${esc(s.name.length > 30 ? s.short : s.name)}</h1></div></div>
      <div class="card"><div class="flex between"><b>${d} chapitre${d > 1 ? "s" : ""} terminé${d > 1 ? "s" : ""} sur ${n}</b><span class="muted small">${Math.round((d / n) * 100)} %</span></div><div class="progress" style="height:8px"><i style="width:${(d / n) * 100}%;background:${s.color[1]}"></i></div>
        <div class="btns"><a class="btn big wide" href="#/c/${s.id}/${s.chapters[nextI].id}">${d ? "Continuer" : "Commencer"} : chapitre ${nextI + 1}</a>${nq ? `<a class="btn big secondary wide" href="#/quiz/${s.id}">${I.bolt} Quiz de la matière</a>` : ""}</div></div>
      <h2 class="section">Chapitres</h2>
      <div class="list">${s.chapters.map((c, i) => { const ok = S.done[ck(s.id, c.id)]; return `<a class="row" href="#/c/${s.id}/${c.id}"><span class="num ${ok ? "done" : ""}">${ok ? I.check.replace("<svg", '<svg width="18" height="18"') : i + 1}</span><span class="body"><span class="t">${esc(c.t)}</span><br><span class="d clamp">${esc(c.d || "")}</span></span><span class="chev">${I.chev}</span></a>`; }).join("")}</div>
      <p class="muted small mt">${s.desc}</p>
    </div>`;
  }

  const STEPS = [["cours", "Cours", "Lire l'essentiel"], ["exemples", "Exemples", "Voir des exemples résolus"], ["exercices", "Exercices", "S'entraîner seul"], ["quiz", "Quiz", "Vérifier ce que tu as retenu"]];
  function vChapter(sid, cid, tab) {
    const s = P1.get(sid); if (!s) return notFound();
    const idx = s.chapters.findIndex((c) => c.id === cid); const c = s.chapters[idx]; if (!c) return notFound();
    const k = ck(sid, cid);
    S.recent = [k, ...S.recent.filter((x) => x !== k)].slice(0, 8); save(); touchDay();
    const count = { cours: (c.cours || []).length, exemples: (c.ex || []).length, exercices: (c.exo || []).length, quiz: (c.qcm || []).length };
    const steps = STEPS.filter(([kk]) => count[kk]);
    tab = steps.find((t) => t[0] === tab) ? tab : steps[0][0];
    const pos = steps.findIndex((t) => t[0] === tab), nextStep = steps[pos + 1];
    let body = "";
    if (tab === "cours") body = `<div class="lesson">${c.cours.map(([h, html]) => `<div class="card block"><h3>${h}</h3>${html}</div>`).join("")}</div>`;
    if (tab === "exemples") body = c.ex.map(([q, r], i) => qa(`<div class="lvl"><span class="badge blue">Exemple ${i + 1}</span></div>${q}`, r, "Voir la résolution", "Résolution")).join("");
    if (tab === "exercices") body = `<p class="hint">Cherche d'abord seul, puis ouvre le corrigé pour vérifier.</p>` + c.exo.map(([q, r, l], i) => qa(`<div class="lvl flex"><span class="badge">Exercice ${i + 1}</span>${lvl(l)}</div>${q}`, r, "Voir le corrigé", "Corrigé")).join("");
    if (tab === "quiz") body = `<div id="quizMount"></div>`;
    const next = s.chapters[idx + 1];
    const done = !!S.done[k];
    return `<div class="page">${topbar("#/m/" + sid, s.short || s.name, `<button class="btn small secondary" data-act="flash">${I.cards} Fiches</button><button class="btn small secondary hide-m" data-act="print" title="Imprimer">${I.print}</button>`)}
      <p class="eyebrow">Chapitre ${idx + 1} sur ${s.chapters.length}</p>
      <h1 class="large">${esc(c.t)}</h1>
      <nav class="stepper" aria-label="Étapes du chapitre">${steps.map(([kk, l], i) => `<button class="${kk === tab ? "on" : ""} ${i < pos ? "past" : ""}" data-tab="${kk}"><span class="n">${i < pos ? "✓" : i + 1}</span><span class="l">${l}</span></button>`).join("")}</nav>
      <p class="step-title">Étape ${pos + 1} sur ${steps.length} · ${STEPS.find((t) => t[0] === tab)[2]}</p>
      ${body}
      ${nextStep ? `<button class="btn big wide mt" data-tab="${nextStep[0]}">Étape suivante : ${nextStep[1]} ${I.chev}</button>` : ""}
      ${!nextStep || done ? `<div class="card mt center">
        <b>${done ? "Chapitre terminé" : "Tu as fini ce chapitre ?"}</b><p class="muted small" style="margin:4px 0 14px">${done ? "Il compte dans ta progression." : "Un quiz à 80 % ou plus le valide tout seul."}</p>
        <button class="btn ${done ? "secondary" : ""} wide" data-act="done">${done ? "Annuler la validation" : I.check + " J'ai terminé ce chapitre"}</button>
        ${next ? `<a class="btn secondary wide mt" href="#/c/${sid}/${next.id}">Chapitre suivant : ${esc(next.t)}</a>` : `<a class="btn secondary wide mt" href="#/m/${sid}">Retour aux chapitres</a>`}
      </div>` : ""}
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
    return `<div class="page">${topbar(s ? "#/m/" + s.id : "#/", s ? s.short || s.name : "Accueil")}<h1 class="large" style="text-align:center">${esc(title)}</h1><p class="subtitle" style="text-align:center;margin-inline:auto">10 questions tirées au hasard, explication après chaque réponse.</p><div id="qm"></div></div>`;
  }

  function vAuto() {
    const pool = P1.epreuves.maths.automatismes;
    setTimeout(() => runQuiz($("#qm"), shuffle(pool).slice(0, 12), { seconds: 20 * 60, points: 6, onFinish: (p) => { S.scores.automatismes = Math.max(S.scores.automatismes || 0, p); save(); } }), 0);
    return `<div class="page">${topbar("#/epreuves", "Épreuves")}<p class="eyebrow" style="text-align:center">Épreuve anticipée · partie 1</p><h1 class="large" style="text-align:center">Automatismes</h1><p class="subtitle" style="text-align:center;margin-inline:auto">12 questions, sans calculatrice, notées sur 6 points. Chrono indicatif : 20 minutes. Les questions sont tirées d'une banque de ${pool.length} items.</p><div id="qm"></div></div>`;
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
    const nf = P1.sujets.filter((x) => x.exam === "francais").length, nm = P1.sujets.filter((x) => x.exam === "maths").length;
    return `<div class="page">${pageHead("Épreuves", "Fin de Première · juin " + examDate().getFullYear())}
      <div style="margin-bottom:18px">${pill()}</div>
      <div class="grid cols-2">
        <a class="exam-card grad-fr" href="#/epreuve/francais"><div><span class="badge" style="background:rgba(255,255,255,.22);color:#fff">Écrit 4 h · oral 20 min</span><h3>Français</h3><p>${nf} sujets corrigés, ${fr.methodes.length} fiches méthode, œuvres et oral.</p></div><span class="btn white small" style="align-self:flex-start">Ouvrir</span></a>
        <a class="exam-card grad-ma" href="#/epreuve/maths"><div><span class="badge" style="background:rgba(255,255,255,.22);color:#fff">2 h · sans calculatrice</span><h3>Mathématiques</h3><p>${ma.automatismes.length} automatismes et ${nm} sujets complets corrigés.</p></div><span class="btn white small" style="align-self:flex-start">Ouvrir</span></a>
      </div>
      <h2 class="section">Pour réussir</h2>
      <div class="list">
        <a class="row has-icon subj" href="#/rediger"><span class="icon sm" style="background:linear-gradient(145deg,#30d158,#0a84ff)">${I.pen.replace("<svg", '<svg width="24" height="24"')}</span><span class="body"><span class="t">Bien rédiger une copie</span><br><span class="d">Maths, français, physique-chimie : les étapes pas à pas</span></span><span class="chev">${I.chev}</span></a>
        <a class="row has-icon subj" href="#/automatismes"><span class="icon sm" style="background:linear-gradient(145deg,#5e5ce6,#0a84ff)">${I.bolt.replace("<svg", '<svg width="24" height="24"')}</span><span class="body"><span class="t">Automatismes de maths</span><br><span class="d">12 questions chronométrées, comme le jour J</span></span><span class="chev">${I.chev}</span></a>
      </div>
      <details class="week mt"><summary><span class="body"><b>Calendrier des épreuves</b></span>${I.down.replace("<svg", '<svg width="18" height="18"')}</summary><div class="list" style="box-shadow:none">${P1.epreuves.calendrier.map(([t, d]) => `<div class="row"><span class="body"><span class="t">${t}</span><br><span class="d">${d}</span></span></div>`).join("")}</div></details>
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
    return `<div class="row task"><button class="num ${on ? "done" : ""}" data-plan="${id}" aria-label="${on ? "Décocher" : "Cocher"}">${on ? "✓" : ""}</button><a class="body" href="${tk.href}" data-task="${id}"><span class="t" style="font-weight:500;${on ? "text-decoration:line-through;color:var(--text-2)" : ""}">${tk.titre}</span><br><span class="d">${tk.jour} · ${tk.duree}</span></a><span class="badge ${ty[1]}">${ty[0]}</span></div>`; };
  const weekDone = (w) => w.tasks.filter((_, j) => S.plan[w.i + "-" + j]).length;
  function vPlanning() {
    const weeks = plan(), cw = curWeek(weeks);
    const all = weeks.reduce((a, w) => a + w.tasks.length, 0), done = weeks.reduce((a, w) => a + weekDone(w), 0);
        return `<div class="page">${topbar("#/", "Accueil")}<p class="eyebrow">Du 7 décembre aux épreuves de juin</p><h1 class="large">Mon planning</h1>
      <p class="subtitle">Environ 30 minutes par jour. Touche une tâche pour l'ouvrir, puis coche le rond quand elle est faite.</p>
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
  let redTab = "maths";
  function vRediger() {
    const R = P1.rediger, M = R[redTab];
    const tabs = [["maths", "Mathématiques"], ["francais", "Français"], ["pc", "Physique-chimie"]];
    const checks = S.checks[redTab] || [];
    const cmpHTML = (st) => st.bad ? `<div class="cmp"><div class="bad"><b>À éviter</b>${st.bad}</div><div class="good"><b>À faire</b>${st.good}</div></div>` : "";
    return `<div class="page">${topbar("#/epreuves", "Épreuves")}<p class="eyebrow">Méthode · épreuves de juin</p><h1 class="large">Bien rédiger</h1>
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
    return `<div class="page">${topbar("#/profil", "Moi")}<p class="eyebrow">Mémorisation active</p><h1 class="large">Entraînement</h1><p class="subtitle">Des sessions courtes, efficaces, avec correction immédiate.</p>
      <div class="grid cols-2">
        <a class="exam-card grad-ma" href="#/automatismes"><div><h3>Automatismes</h3><p>Série chronométrée de l'épreuve anticipée de mathématiques.</p></div><span class="btn white small" style="align-self:flex-start">Go</span></a>
        <a class="exam-card" style="background:linear-gradient(135deg,#30d158,#0a84ff)" href="#/quiz/tout"><div><h3>Quiz mélangé</h3><p>10 questions issues de toutes tes matières.</p></div><span class="btn white small" style="align-self:flex-start">Go</span></a>
      </div>
      <h2 class="section">Quiz par matière</h2><div class="grid cols-3">${mine.map((s) => `<a class="tile" href="#/quiz/${s.id}">${iconHTML(s)}<div class="meta"><div class="name">${esc(s.short || s.name)}</div><div class="sub">${s.chapters.reduce((a, c) => a + (c.qcm || []).length, 0)} questions</div></div><span class="chev">${I.chev}</span></a>`).join("")}</div>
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
    return `<div class="page">${topbar("#/", "Accueil")}<h1 class="large">Rechercher</h1><p class="subtitle">Une notion, un mot du cours : « dérivée », « Lewis », « Olympe de Gouges »…</p>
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
    const tool = (href, ic, grad, t, d) => `<a class="row has-icon subj" href="${href}"><span class="icon sm" style="background:${grad}">${ic.replace("<svg", '<svg width="24" height="24"')}</span><span class="body"><span class="t">${t}</span><br><span class="d">${d}</span></span><span class="chev">${I.chev}</span></a>`;
    return `<div class="page">${pageHead("Moi", "Ta progression")}
      <div class="card"><div class="flex"><div class="ring-sm" style="width:84px;height:84px;position:relative">${ring(Math.round((all / totals.ch) * 100), 84, 8)}<div style="position:absolute;inset:0;display:grid;place-items:center;font-weight:700">${all}</div></div><div><b>${all} chapitre${all > 1 ? "s" : ""} terminé${all > 1 ? "s" : ""} sur ${totals.ch}</b><div class="muted small">${streak()} jour${streak() > 1 ? "s" : ""} de travail d'affilée</div></div></div></div>
      <h2 class="section">Par matière</h2>
      <div class="list">${S.specs.map((id) => P1.get(id)).filter(Boolean).map(subjRow).join("")}<a class="row" href="#/matieres"><span class="body"><span class="t">Tronc commun</span><br><span class="d">${byGroup("commun").reduce((a, s) => a + s.chapters.filter((c) => S.done[ck(s.id, c.id)]).length, 0)} chapitres terminés sur ${byGroup("commun").reduce((a, s) => a + s.chapters.length, 0)}</span></span><span class="chev">${I.chev}</span></a></div>
      <h2 class="section">Mes outils</h2>
      <div class="list">
        ${tool("#/planning", I.cal, "linear-gradient(145deg,#ff9f0a,#ff375f)", "Mon planning", "Toutes les semaines jusqu'en juin")}
        ${tool("#/entrainement", I.bolt, "linear-gradient(145deg,#30d158,#0a84ff)", "Entraînement", "Quiz par matière")}
        ${tool("#/recherche", I.search, "linear-gradient(145deg,#8e8e93,#5e5ce6)", "Rechercher", "Une notion dans tous les cours")}
      </div>
      <h2 class="section">Réglages</h2>
      <div class="card"><b>Apparence</b><div class="segmented" style="margin:10px 0 0">${[["auto", "Automatique"], ["light", "Clair"], ["dark", "Sombre"]].map(([k, l]) => `<button class="${S.theme === k ? "on" : ""}" data-set-theme="${k}">${l}</button>`).join("")}</div></div>
      <div class="flex mt"><button class="btn secondary" data-act="welcome">Revoir le mode d'emploi</button><button class="btn danger" data-act="reset">Effacer ma progression</button></div>
      <p class="muted small mt">Première générale · Maths, Physique-chimie, LLCER anglais. Tes données restent sur cet appareil. Contenu rédigé à partir des programmes officiels (BO) : vérifie les modalités d'examen de ton année sur education.gouv.fr.</p>
    </div>`;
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
      case "quiz": html = vQuiz(a, b); nav = a && a !== "tout" ? "matieres" : "home"; break;
      case "automatismes": html = vAuto(); nav = "epreuves"; break;
      case "epreuves": html = vEpreuves(); nav = "epreuves"; break;
      case "epreuve": html = vExam(a); nav = "epreuves"; break;
      case "sujet": html = vSujet(a); nav = "epreuves"; break;
      case "entrainement": html = vEntrainement(); nav = "profil"; break;
      case "recherche": html = vRecherche(); nav = ""; break;
      case "profil": html = vProfil(); nav = "profil"; break;
      case "rediger": html = vRediger(); nav = "epreuves"; break;
      case "planning": html = vPlanning(); nav = "home"; break;
      case "config": {
        // Ancien lien de configuration : le profil est désormais fixe.
        location.replace("#/planning"); return;
      }
      default: html = notFound();
    }
    view.innerHTML = html;
    renderNav(nav);
    renderTaskbar(p);
    if (p === "c") {
      const s = P1.get(a), ch = s && s.chapters.find((x) => x.id === b);
      const m = $("#quizMount");
      if (m && ch) runQuiz(m, ch.qcm, { onFinish: (pct) => { const k = ck(a, b); S.scores[k] = Math.max(S.scores[k] || 0, pct); if (pct >= 80 && !S.done[k]) { S.done[k] = true; toast("Chapitre validé automatiquement (≥ 80 %)"); } save(); } });
    }
    window.scrollTo(0, 0);
  }

  /* Quand on ouvre une tâche de la séance, une barre en bas permet de dire « J'ai terminé ». */
  const taskbar = document.createElement("div");
  taskbar.className = "taskbar"; taskbar.hidden = true; document.body.appendChild(taskbar);
  function renderTaskbar(p) {
    const id = ss.get("lumen.task");
    const [w, j] = (id || "").split("-").map(Number);
    const tk = id && plan()[w]?.tasks[j];
    const show = !!tk && !S.plan[id] && p !== "" && p !== undefined && p !== "planning";
    taskbar.hidden = !show; document.body.classList.toggle("has-taskbar", show);
    if (show) taskbar.innerHTML = `<div class="tb-text"><span class="eyebrow">Tâche du jour</span><span class="t">${tk.titre}</span></div><button class="btn" data-act="taskdone">${I.check} J'ai terminé</button><button class="tb-x" data-act="taskclose" aria-label="Fermer">✕</button>`;
  }
  function welcome() {
    openSheet(`<h2 style="margin:0 0 6px;letter-spacing:-.02em">Bienvenue dans Lumen</h2><p class="muted" style="margin:0 0 16px">Ton application de révision pour la Première. Trois choses à savoir :</p>
      <ol class="howto"><li><span><b>Chaque jour</b>, ouvre l'Accueil et appuie sur <b>Commencer</b>. Ta séance dure environ 30 minutes.</span></li>
      <li><span>Quand tu as fini une tâche, appuie sur <b>J'ai terminé</b> en bas de l'écran. La suivante s'affiche.</span></li>
      <li><span>Pour revoir un cours, va dans <b>Matières</b>. Pour les sujets du bac, va dans <b>Épreuves</b>.</span></li></ol>
      <button class="btn big wide" id="wOk">C'est parti</button>`, (sh) => { $("#wOk", sh).onclick = () => { S.welcomed = true; save(); closeSheet(); }; });
  }

  let chronoId = null;
  document.addEventListener("click", (e) => {
    const tl = e.target.closest("[data-task]");
    if (tl) ss.set("lumen.task", tl.dataset.task);
    const t = e.target.closest("[data-act],[data-tab],[data-ex],[data-set-theme],[data-red],[data-chk],[data-goto],[data-plan]");
    if (!t) return;
    if (t.dataset.tab) { const [, , sid, cid] = location.hash.split("/"); location.hash = `#/c/${sid}/${cid}/${t.dataset.tab}`; return; }
    if (t.dataset.plan) { const id = t.dataset.plan; if (S.plan[id]) delete S.plan[id]; else { S.plan[id] = true; touchDay(); toast("Tâche cochée"); } save(); const y = scrollY; const open = [...document.querySelectorAll("details.week")].map((d) => d.open); route(); document.querySelectorAll("details.week").forEach((d, i) => { d.open = open[i] ?? d.open; }); scrollTo(0, y); return; }
    if (t.dataset.red) { redTab = t.dataset.red; route(); return; }
    if (t.dataset.goto) { e.preventDefault(); document.getElementById(t.dataset.goto)?.scrollIntoView({ behavior: "smooth", block: "start" }); return; }
    if (t.dataset.chk != null) { const i = +t.dataset.chk; const a = S.checks[redTab] || []; S.checks[redTab] = a.includes(i) ? a.filter((x) => x !== i) : [...a, i]; save(); const y = scrollY; route(); scrollTo(0, y); return; }
    if (t.dataset.ex) { const [w, k] = t.dataset.ex.split(":"); exTab[w] = k; route(); return; }
    if (t.dataset.setTheme) { S.theme = t.dataset.setTheme; save(); applyTheme(); route(); return; }
    const act = t.dataset.act;
    if (act === "qa") t.closest(".qa").classList.toggle("open");
    if (act === "taskdone") { const id = ss.get("lumen.task"); if (id) { S.plan[id] = true; touchDay(); save(); } ss.set("lumen.task", ""); toast("Bien joué !"); location.hash = "#/"; if (location.hash === "#/") route(); }
    if (act === "taskclose") { ss.set("lumen.task", ""); renderTaskbar(""); }
    if (act === "welcome") welcome();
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

  applyTheme();
  route();
  if (!S.welcomed) setTimeout(welcome, 400);
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("sw.js").catch(() => {});
})();
