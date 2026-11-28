/* Hymnes du monde : atlas des hymnes nationaux. Aucune dépendance. */
(() => {
  "use strict";

  const CONTINENTS = { AF: "Afrique", AS: "Asie", EU: "Europe", NA: "Amérique du Nord", SA: "Amérique du Sud", OC: "Océanie" };
  const DATA = (window.HYMNES || []).map((p) => ({ ...p, key: norm(p.pays + " " + p.hymnes.map((h) => [h.titre, h.titreFr, h.paroles, h.musique, h.langues].join(" ")).join(" ")) }));
  const BY_CODE = Object.fromEntries(DATA.map((p) => [p.code, p]));

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const store = {
    get(k, d) { try { const v = localStorage.getItem("hymnes:" + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem("hymnes:" + k, JSON.stringify(v)); } catch { /* stockage indisponible */ } },
  };

  function norm(s) { return (s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase(); }
  function esc(s) { return String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]); }
  const flag = (code) => `flags/${code.toLowerCase()}.svg`;
  const yearOf = (h) => h.anneeNum ?? null;
  const main = (p) => p.hymnes[p.hymnes.length > 1 && p.principal != null ? p.principal : 0];
  const hasAudio = (p) => p.hymnes.some((h) => h.audio);
  const fmt = (t) => (isFinite(t) ? `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}` : "0:00");

  /* ---------------- État ---------------- */
  const state = {
    q: "", continent: "", sort: store.get("sort", "pays"), terr: store.get("terr", false),
    audioOnly: false, view: store.get("view", "grid"), favs: new Set(store.get("favs", [])),
  };
  let filtered = [];

  /* ---------------- Thème ---------------- */
  const savedTheme = store.get("theme", null);
  if (savedTheme) document.documentElement.dataset.theme = savedTheme;
  $("#themeBtn").addEventListener("click", () => {
    const dark = document.documentElement.dataset.theme
      ? document.documentElement.dataset.theme === "dark"
      : matchMedia("(prefers-color-scheme: dark)").matches;
    const next = dark ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    store.set("theme", next);
  });

  /* ---------------- Toast ---------------- */
  let toastT;
  function toast(msg) {
    const t = $("#toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), 2200);
  }

  /* ---------------- Hero, stats, hymne du jour ---------------- */
  function renderIntro() {
    const etats = DATA.filter((p) => p.statut === "etat");
    const anthems = etats.flatMap((p) => p.hymnes);
    const withAudio = etats.filter(hasAudio).length;
    const dated = etats.map((p) => ({ p, y: yearOf(main(p)) })).filter((x) => x.y);
    dated.sort((a, b) => a.y - b.y);
    const oldest = dated[0], newest = dated[dated.length - 1];
    $("#heroLead").textContent = `${etats.length} États et ${DATA.length - etats.length} territoires, avec leur drapeau, le titre original et sa traduction, les auteurs, l'année d'adoption et, pour ${withAudio} pays, un enregistrement à écouter.`;
    $("#stats").innerHTML = [
      [etats.length, "États souverains"],
      [anthems.length, "hymnes nationaux"],
      [oldest ? `${oldest.y}` : "–", oldest ? `le plus ancien : ${oldest.p.pays}` : ""],
      [newest ? `${newest.y}` : "–", newest ? `le plus récent : ${newest.p.pays}` : ""],
    ].map(([b, s]) => `<div class="stat"><b>${esc(b)}</b><span>${esc(s)}</span></div>`).join("");

    const pool = etats.filter(hasAudio);
    const d = new Date(); const seed = d.getFullYear() * 400 + d.getMonth() * 31 + d.getDate();
    const p = pool[(seed * 7919) % pool.length];
    if (!p) return;
    const h = main(p);
    $("#daily").innerHTML = `
      <span class="tag">Hymne du jour</span>
      <img class="flag-lg" src="${flag(p.code)}" alt="Drapeau : ${esc(p.pays)}" />
      <h3>${esc(h.titre)}</h3>
      <p>${esc(p.pays)}${h.titreFr ? " · « " + esc(h.titreFr) + " »" : ""}</p>
      <div class="hero-actions" style="margin:0">
        <button class="btn btn-primary btn-sm" data-play="${p.code}">Écouter</button>
        <button class="btn btn-ghost btn-sm" data-open="${p.code}">Voir la fiche</button>
      </div>`;
  }

  /* ---------------- Filtres ---------------- */
  function renderChips() {
    const base = DATA.filter((p) => state.terr || p.statut === "etat");
    const counts = {}; base.forEach((p) => (counts[p.continent] = (counts[p.continent] || 0) + 1));
    $("#continents").innerHTML = [["", "Tous", base.length], ...Object.entries(CONTINENTS).map(([k, v]) => [k, v, counts[k] || 0])]
      .map(([k, v, n]) => `<button class="chip ${state.continent === k ? "on" : ""}" role="radio" aria-checked="${state.continent === k}" data-cont="${k}">${v}<small>${n}</small></button>`).join("");
  }

  function apply() {
    const q = norm(state.q.trim());
    const terms = q.split(/\s+/).filter(Boolean);
    filtered = DATA.filter((p) => (state.terr || p.statut === "etat")
      && (!state.continent || p.continent === state.continent)
      && (!state.audioOnly || hasAudio(p))
      && terms.every((t) => p.key.includes(t)));
    const by = {
      pays: (a, b) => a.pays.localeCompare(b.pays, "fr"),
      titre: (a, b) => main(a).titre.localeCompare(main(b).titre, "fr"),
      ancien: (a, b) => (yearOf(main(a)) ?? 9999) - (yearOf(main(b)) ?? 9999),
      recent: (a, b) => (yearOf(main(b)) ?? 0) - (yearOf(main(a)) ?? 0),
    }[state.sort];
    filtered.sort(by);
    renderList();
  }

  function card(p) {
    const h = main(p);
    const fav = state.favs.has(p.code);
    const playing = current && current.p.code === p.code && !audio.paused;
    const more = p.hymnes.length > 1 ? ` <span class="pill">${p.hymnes.length} hymnes</span>` : "";
    return `<article class="card" id="c-${p.code}" data-letter="${esc(norm(p.pays)[0].toUpperCase())}">
      <button class="open" data-open="${p.code}" aria-label="Fiche : ${esc(p.pays)}">
        <img class="flag" src="${flag(p.code)}" alt="" loading="lazy" width="320" height="240" />
        <div class="body">
          <span class="country">${esc(p.pays)}</span>
          <span class="title">${esc(h.titre)}</span>
          ${h.titreFr && norm(h.titreFr) !== norm(h.titre) ? `<span class="tr">${esc(h.titreFr)}</span>` : ""}
          <span class="meta">${h.annee ? esc(h.anneeNum || h.annee) : ""}${p.statut !== "etat" ? ' <span class="pill terr">Territoire</span>' : ""}${more}</span>
        </div>
      </button>
      <div class="actions">
        ${hasAudio(p) ? `<button class="round play ${playing ? "on" : ""}" data-play="${p.code}" aria-label="Écouter l'hymne : ${esc(p.pays)}">${playing ? ICON.pause : ICON.play}</button>` : ""}
        <button class="round fav ${fav ? "on" : ""}" data-fav="${p.code}" aria-pressed="${fav}" aria-label="${fav ? "Retirer des" : "Ajouter aux"} favoris : ${esc(p.pays)}">${fav ? ICON.starOn : ICON.star}</button>
      </div>
    </article>`;
  }

  const ICON = {
    play: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M8 5v14l11-7z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M6 5h4v14H6zm8 0h4v14h-4z"/></svg>',
    star: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9z"/></svg>',
    starOn: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9z"/></svg>',
  };

  function renderList() {
    const list = $("#liste");
    list.className = "grid" + (state.view === "list" ? " list" : "");
    list.innerHTML = filtered.map(card).join("");
    $("#empty").hidden = filtered.length > 0;
    $("#count").textContent = `${filtered.length} ${filtered.length > 1 ? "résultats" : "résultat"}`;
    const letters = state.sort === "pays" ? [...new Set(filtered.map((p) => norm(p.pays)[0].toUpperCase()))] : [];
    $("#letters").innerHTML = letters.map((l) => `<a href="#" data-letter="${l}">${l}</a>`).join("");
  }

  function refreshCards() {
    $$(".card").forEach((el) => {
      const p = BY_CODE[el.id.slice(2)];
      if (p) el.outerHTML = card(p);
    });
    renderFavs();
  }

  /* ---------------- Favoris ---------------- */
  function toggleFav(code) {
    if (state.favs.has(code)) state.favs.delete(code); else state.favs.add(code);
    store.set("favs", [...state.favs]);
    $("#favCount").textContent = state.favs.size;
    toast(state.favs.has(code) ? `${BY_CODE[code].pays} ajouté aux favoris` : `${BY_CODE[code].pays} retiré des favoris`);
    refreshCards();
    if ($("#sheet").open && sheetCode === code) openSheet(code, sheetIdx, true);
  }
  function renderFavs() {
    const favs = [...state.favs].map((c) => BY_CODE[c]).filter(Boolean).sort((a, b) => a.pays.localeCompare(b.pays, "fr"));
    $("#favList").innerHTML = favs.map(card).join("");
    $("#favEmpty").hidden = favs.length > 0;
    $("#playFavs").hidden = !favs.some(hasAudio);
    $("#favCount").textContent = state.favs.size;
  }

  /* ---------------- Fiche ---------------- */
  let sheetCode = null, sheetIdx = 0;
  function openSheet(code, idx = 0, keep = false) {
    const p = BY_CODE[code]; if (!p) return;
    sheetCode = code; sheetIdx = idx;
    const h = p.hymnes[idx];
    const fav = state.favs.has(code);
    const order = filtered.length && filtered.includes(p) ? filtered : DATA;
    const i = order.indexOf(p);
    const prev = order[(i - 1 + order.length) % order.length], next = order[(i + 1) % order.length];
    const fact = (k, v) => (v ? `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>` : "");
    $("#sheetBody").innerHTML = `
      <div class="sheet-side">
        <img class="flag-xl" src="${flag(p.code)}" alt="Drapeau : ${esc(p.pays)}" />
        <dl class="side-facts">
          ${fact("Pays", p.pays)}
          ${fact("Continent", CONTINENTS[p.continent])}
          ${fact("Capitale", p.capitale)}
          ${fact("Nom local", p.nomLocal && p.nomLocal !== p.pays ? p.nomLocal : "")}
          ${fact("Statut", p.statut === "etat" ? "État" : "Territoire / nation")}
          ${fact("Code ISO", p.code)}
        </dl>
      </div>
      <div class="sheet-main">
        <button class="icon-btn close" data-close aria-label="Fermer">
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M6.4 5 12 10.6 17.6 5 19 6.4 13.4 12l5.6 5.6-1.4 1.4-5.6-5.6L6.4 19 5 17.6l5.6-5.6L5 6.4z"/></svg>
        </button>
        <p class="eyebrow">Hymne national · ${esc(p.pays)}</p>
        ${p.hymnes.length > 1 ? `<div class="anthem-switch">${p.hymnes.map((x, j) => `<button class="chip ${j === idx ? "on" : ""}" data-switch="${j}">${esc(x.titre)}</button>`).join("")}</div>` : ""}
        <h2 id="sheetTitle">${esc(h.titre)}</h2>
        ${h.titreFr && norm(h.titreFr) !== norm(h.titre) ? `<p class="tr">« ${esc(h.titreFr)} »</p>` : '<p class="tr"></p>'}
        <div class="listen">
          ${h.audio
            ? `<button class="btn btn-primary" data-play="${p.code}" data-idx="${idx}">${current && current.p === p && current.idx === idx && !audio.paused ? "Pause" : "Écouter l'hymne"}</button>
               <p>Enregistrement libre de droits hébergé sur Wikimedia Commons${h.interprete ? " · " + esc(h.interprete) : ""}.</p>`
            : h.navy
              ? `<a class="btn btn-ghost" href="${esc(h.navy)}" target="_blank" rel="noopener">Écouter (source externe)</a><p>Pas d'enregistrement sur Commons : lien vers l'interprétation de l'orchestre de l'US Navy.</p>`
              : `<p>Aucun enregistrement libre n'est référencé pour cet hymne.</p>`}
        </div>
        <dl class="facts">
          ${fact("Paroles", h.paroles)}
          ${fact("Musique", h.musique)}
          ${fact("Adoption", h.annee)}
          ${fact("Langue(s)", h.langues)}
        </dl>
        <div class="links">
          <button class="btn btn-ghost btn-sm" data-fav="${p.code}">${fav ? "★ Dans les favoris" : "☆ Ajouter aux favoris"}</button>
          ${h.wiki ? `<a class="btn btn-ghost btn-sm" href="https://fr.wikipedia.org/wiki/${encodeURIComponent(h.wiki.replace(/ /g, "_"))}" target="_blank" rel="noopener">Article Wikipédia (paroles, histoire)</a>` : ""}
          ${h.audioPage ? `<a class="btn btn-ghost btn-sm" href="${esc(h.audioPage)}" target="_blank" rel="noopener">Fichier audio</a>` : ""}
          <button class="btn btn-ghost btn-sm" data-share="${p.code}">Copier le lien</button>
        </div>
        ${h.note ? `<p class="muted note">${esc(h.note)}</p>` : ""}
        <div class="nav-sheet" ${order.length < 2 ? "hidden" : ""}>
          <button class="btn btn-ghost btn-sm" data-open="${prev.code}">← ${esc(prev.pays)}</button>
          <button class="btn btn-ghost btn-sm" data-open="${next.code}">${esc(next.pays)} →</button>
        </div>
      </div>`;
    const dlg = $("#sheet");
    if (!dlg.open) dlg.showModal();
    if (!keep) $(".sheet-main").scrollTop = 0;
    if (location.hash !== `#/pays/${code}`) history.replaceState(null, "", `#/pays/${code}`);
  }
  $("#sheet").addEventListener("close", () => {
    sheetCode = null;
    if (location.hash.startsWith("#/pays/")) history.replaceState(null, "", "#/");
  });
  $("#sheet").addEventListener("click", (e) => { if (e.target === e.currentTarget) e.currentTarget.close(); });

  /* ---------------- Lecteur ---------------- */
  const audio = $("#audio");
  let current = null; // { p, idx }
  let queue = [];

  function playable(list) { return list.filter(hasAudio); }
  function play(code, idx, list) {
    const p = BY_CODE[code];
    if (idx == null) idx = Math.max(0, p.hymnes.findIndex((h) => h.audio));
    const h = p.hymnes[idx];
    if (!h || !h.audio) { toast("Pas d'enregistrement pour cet hymne"); return; }
    if (current && current.p === p && current.idx === idx) { audio.paused ? audio.play() : audio.pause(); return; }
    queue = playable(list || (filtered.includes(p) ? filtered : DATA));
    current = { p, idx };
    audio.src = h.audio;
    audio.play().catch(() => toast("Lecture impossible : vérifiez votre connexion"));
    $("#player").hidden = false;
    $("#pFlag").src = flag(p.code);
    $("#pTitle").textContent = h.titre;
    $("#pSub").textContent = p.pays + (h.titreFr && norm(h.titreFr) !== norm(h.titre) ? " · " + h.titreFr : "");
    if ("mediaSession" in navigator) {
      navigator.mediaSession.metadata = new MediaMetadata({ title: h.titre, artist: p.pays, album: "Hymnes du monde", artwork: [{ src: flag(p.code), type: "image/svg+xml" }] });
      navigator.mediaSession.setActionHandler("previoustrack", () => step(-1));
      navigator.mediaSession.setActionHandler("nexttrack", () => step(1));
    }
  }
  function step(d) {
    if (!current || !queue.length) return;
    let i = queue.indexOf(current.p);
    i = (i + d + queue.length) % queue.length;
    play(queue[i].code, null, queue);
  }
  function syncPlayingUI() {
    $("#pPlayIcon").setAttribute("d", audio.paused ? "M8 5v14l11-7z" : "M6 5h4v14H6zm8 0h4v14h-4z");
    $("#pPlay").setAttribute("aria-label", audio.paused ? "Lecture" : "Pause");
    refreshCards();
    if ($("#sheet").open && sheetCode) openSheet(sheetCode, sheetIdx, true);
  }
  audio.addEventListener("play", syncPlayingUI);
  audio.addEventListener("pause", syncPlayingUI);
  audio.addEventListener("ended", () => step(1));
  audio.addEventListener("error", () => {
    if (!audio.getAttribute("src") || !current) return;
    const h = current.p.hymnes[current.idx];
    // La copie MP3 de Commons a échoué : on tente le fichier d'origine (Ogg).
    if (h.audioAlt && audio.getAttribute("src") !== h.audioAlt) { audio.src = h.audioAlt; audio.play().catch(() => {}); return; }
    toast("Enregistrement indisponible pour le moment");
  });
  audio.addEventListener("loadedmetadata", () => ($("#pDur").textContent = fmt(audio.duration)));
  audio.addEventListener("timeupdate", () => {
    $("#pCur").textContent = fmt(audio.currentTime);
    if (audio.duration) $("#pSeek").value = Math.round((audio.currentTime / audio.duration) * 1000);
  });
  $("#pSeek").addEventListener("input", (e) => { if (audio.duration) audio.currentTime = (e.target.value / 1000) * audio.duration; });
  $("#pPlay").addEventListener("click", () => (audio.paused ? audio.play() : audio.pause()));
  $("#pPrev").addEventListener("click", () => step(-1));
  $("#pNext").addEventListener("click", () => step(1));
  $("#pClose").addEventListener("click", () => { audio.pause(); audio.removeAttribute("src"); audio.load(); current = null; $("#player").hidden = true; refreshCards(); });
  $("#pFlagBtn").addEventListener("click", () => current && openSheet(current.p.code, current.idx));

  /* ---------------- Quiz ---------------- */
  const quiz = { mode: "drapeau", n: 0, score: 0, streak: 0, best: store.get("best", 0), q: null, answered: false };
  function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  function newQuestion() {
    const pool = DATA.filter((p) => p.statut === "etat" && (quiz.mode !== "ecoute" || hasAudio(p)) && (quiz.mode !== "titre" || norm(main(p).titre) !== norm("Hymne national") ));
    const answer = pool[Math.floor(Math.random() * pool.length)];
    const same = pool.filter((p) => p !== answer && p.continent === answer.continent);
    const others = shuffle(same.length >= 3 ? same : pool.filter((p) => p !== answer)).slice(0, 3);
    quiz.q = { answer, options: shuffle([answer, ...others]) };
    quiz.answered = false;
    renderQuiz();
    if (quiz.mode === "ecoute") play(answer.code, null, [answer]);
  }
  function renderQuiz() {
    const { answer, options } = quiz.q;
    const h = main(answer);
    let q;
    if (quiz.mode === "drapeau") q = `<img src="${flag(answer.code)}" alt="Drapeau à identifier" /><p class="muted">À quel pays appartient ce drapeau ?</p>`;
    else if (quiz.mode === "titre") q = `<p class="muted">Quel pays a pour hymne…</p><h3>${esc(h.titre)}</h3>${h.titreFr && norm(h.titreFr) !== norm(h.titre) ? `<p class="tr">« ${esc(h.titreFr)} »</p>` : ""}`;
    else q = `<button class="big-play" id="qPlay" aria-label="Réécouter">${ICON.play.replace(/16/g, "40")}</button><p class="muted">Écoutez : de quel pays est cet hymne ?</p>`;
    const showFlags = quiz.mode !== "drapeau";
    $("#quiz").innerHTML = `
      <div class="quiz-head"><span>Question ${quiz.n + 1}</span><span>Score ${quiz.score}/${quiz.n} · série ${quiz.streak} · record ${quiz.best}</span></div>
      <div class="quiz-q">${q}</div>
      <div class="quiz-opts">${options.map((o) => `<button data-answer="${o.code}">${showFlags && quiz.answered ? `<img src="${flag(o.code)}" alt="" />` : ""}${esc(o.pays)}</button>`).join("")}</div>
      <div class="quiz-foot"><span id="qFeedback" class="muted"></span><button class="btn btn-primary" id="qNext" ${quiz.answered ? "" : "hidden"}>Question suivante →</button></div>`;
  }
  function answerQuiz(code) {
    if (quiz.answered) return;
    const ok = code === quiz.q.answer.code;
    quiz.answered = true; quiz.n++;
    if (ok) { quiz.score++; quiz.streak++; if (quiz.streak > quiz.best) { quiz.best = quiz.streak; store.set("best", quiz.best); } } else quiz.streak = 0;
    renderQuiz();
    $$("[data-answer]").forEach((b) => {
      b.disabled = true;
      if (b.dataset.answer === quiz.q.answer.code) b.classList.add("good");
      else if (b.dataset.answer === code) b.classList.add("bad");
    });
    const a = quiz.q.answer, h = main(a);
    $("#qFeedback").innerHTML = `${ok ? "Bravo !" : "Raté."} ${esc(a.pays)} : <a href="#" data-open="${a.code}">${esc(h.titre)}</a>`;
    $("#qNext").focus();
  }
  $$("[data-mode]").forEach((b) => b.addEventListener("click", () => {
    $$("[data-mode]").forEach((x) => x.classList.toggle("on", x === b));
    quiz.mode = b.dataset.mode; quiz.n = 0; quiz.score = 0; quiz.streak = 0;
    if (quiz.mode !== "ecoute" && current && !audio.paused) audio.pause();
    newQuestion();
  }));

  /* ---------------- Chronologie ---------------- */
  function renderTimeline() {
    const items = DATA.filter((p) => p.statut === "etat").flatMap((p) => p.hymnes.map((h, idx) => ({ p, h, idx, y: yearOf(h) }))).filter((x) => x.y).sort((a, b) => a.y - b.y);
    const groups = {};
    items.forEach((x) => { const c = Math.floor((x.y - 1) / 100) + 1; (groups[c] = groups[c] || []).push(x); });
    const roman = (n) => ({ 16: "XVIᵉ", 17: "XVIIᵉ", 18: "XVIIIᵉ", 19: "XIXᵉ", 20: "XXᵉ", 21: "XXIᵉ" })[n] || n + "ᵉ";
    $("#timeline").innerHTML = Object.entries(groups).map(([c, xs]) => `
      <div class="century"><h3>${roman(+c)} siècle <small>${xs.length} hymne${xs.length > 1 ? "s" : ""}</small></h3>
      <div class="row">${xs.map((x) => `<button class="tl-item" data-open="${x.p.code}" data-idx="${x.idx}" title="${esc(x.h.titre)}"><img src="${flag(x.p.code)}" alt="" loading="lazy" /><b>${x.y}</b> ${esc(x.p.pays)}</button>`).join("")}</div></div>`).join("");
  }

  /* ---------------- Routage ---------------- */
  function route() {
    const h = location.hash;
    let tab = "atlas";
    if (h.startsWith("#/favoris")) tab = "favoris";
    else if (h.startsWith("#/quiz")) tab = "quiz";
    else if (h.startsWith("#/chronologie")) tab = "chronologie";
    $$(".view").forEach((v) => (v.hidden = v.dataset.view !== tab));
    $$(".tabs a").forEach((a) => a.classList.toggle("on", a.dataset.tab === tab));
    if (tab === "quiz" && !quiz.q) newQuestion();
    if (tab === "chronologie") renderTimeline();
    if (tab === "favoris") renderFavs();
    const m = h.match(/^#\/pays\/([A-Z-]+)/);
    if (m && BY_CODE[m[1]]) openSheet(m[1]);
  }
  window.addEventListener("hashchange", route);

  /* ---------------- Événements ---------------- */
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-play],[data-open],[data-fav],[data-share],[data-close],[data-switch],[data-cont],[data-answer],[data-letter],#qNext,#qPlay");
    if (!t) return;
    if (t.matches("a[data-letter]")) {
      e.preventDefault();
      const el = $(`#liste .card[data-letter="${t.dataset.letter}"]`);
      if (el) el.scrollIntoView({ block: "start" });
    } else if (t.dataset.play) { play(t.dataset.play, t.dataset.idx != null ? +t.dataset.idx : null); }
    else if (t.dataset.open) { e.preventDefault(); openSheet(t.dataset.open, t.dataset.idx != null ? +t.dataset.idx : 0); }
    else if (t.dataset.fav) toggleFav(t.dataset.fav);
    else if (t.dataset.share) {
      const url = location.href.split("#")[0] + "#/pays/" + t.dataset.share;
      (navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject()).then(() => toast("Lien copié"), () => toast(url));
    } else if (t.hasAttribute("data-close")) $("#sheet").close();
    else if (t.dataset.switch) openSheet(sheetCode, +t.dataset.switch);
    else if (t.dataset.cont != null) { state.continent = t.dataset.cont; renderChips(); apply(); }
    else if (t.dataset.answer) answerQuiz(t.dataset.answer);
    else if (t.id === "qNext") newQuestion();
    else if (t.id === "qPlay") { const a = quiz.q.answer; if (current && current.p === a) audio.paused ? audio.play() : (audio.currentTime = 0); else play(a.code, null, [a]); }
  });

  let qT;
  $("#q").addEventListener("input", (e) => { clearTimeout(qT); qT = setTimeout(() => { state.q = e.target.value; apply(); }, 120); });
  $("#sort").value = state.sort;
  $("#sort").addEventListener("change", (e) => { state.sort = e.target.value; store.set("sort", state.sort); apply(); });
  $("#terr").checked = state.terr;
  $("#terr").addEventListener("change", (e) => { state.terr = e.target.checked; store.set("terr", state.terr); renderChips(); apply(); });
  $("#audioOnly").addEventListener("change", (e) => { state.audioOnly = e.target.checked; apply(); });
  function setView(v) {
    state.view = v; store.set("view", v);
    $("#viewGrid").classList.toggle("on", v === "grid"); $("#viewGrid").setAttribute("aria-pressed", v === "grid");
    $("#viewList").classList.toggle("on", v === "list"); $("#viewList").setAttribute("aria-pressed", v === "list");
    renderList();
  }
  $("#viewGrid").addEventListener("click", () => setView("grid"));
  $("#viewList").addEventListener("click", () => setView("list"));
  $("#randomBtn").addEventListener("click", () => {
    const pool = DATA.filter((p) => p.statut === "etat" && hasAudio(p));
    const p = pool[Math.floor(Math.random() * pool.length)];
    openSheet(p.code); play(p.code, null, pool);
  });
  $("#playFavs").addEventListener("click", () => {
    const favs = playable([...state.favs].map((c) => BY_CODE[c]).filter(Boolean));
    if (favs.length) play(favs[0].code, null, favs);
  });
  document.addEventListener("keydown", (e) => {
    const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);
    if (e.key === "/" && !typing) { e.preventDefault(); location.hash = "#/"; $("#q").focus(); }
    else if (e.key === " " && !typing && current && !$("#sheet").open && document.activeElement === document.body) { e.preventDefault(); audio.paused ? audio.play() : audio.pause(); }
    else if ($("#sheet").open && (e.key === "ArrowRight" || e.key === "ArrowLeft") && !typing) {
      const btns = $$(".nav-sheet [data-open]"); (e.key === "ArrowLeft" ? btns[0] : btns[1])?.click();
    }
  });

  /* ---------------- Démarrage ---------------- */
  renderIntro();
  renderChips();
  setView(state.view);
  apply();
  renderFavs();
  route();
})();
