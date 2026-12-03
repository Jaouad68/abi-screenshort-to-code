"use strict";

// Silhouettes produits dessinées pour Foulée
const ART = {
  veste: (c, a) => `<svg viewBox="0 0 100 100"><path d="M34 18l16 6 16-6 16 10 8 44-12 2-4-28v50H26V46l-4 28-12-2 8-44z" fill="${c}"/><path d="M50 24v68" stroke="${a}" stroke-width="2"/><path d="M42 20q8 10 16 0" fill="none" stroke="${a}" stroke-width="2"/></svg>`,
  collant: (c, a) => `<svg viewBox="0 0 100 100"><path d="M30 10h40l2 14-6 70H54L50 40l-4 54H34l-6-70z" fill="${c}"/><path d="M30 16h40" stroke="${a}" stroke-width="3"/><path d="M36 50q6 10 2 30M64 50q-6 10-2 30" fill="none" stroke="${a}" stroke-width="1.5"/></svg>`,
  short: (c, a) => `<svg viewBox="0 0 100 100"><path d="M24 28h52l6 46H58l-8-24-8 24H18z" fill="${c}"/><path d="M24 34h52" stroke="${a}" stroke-width="3"/></svg>`,
  chaussure: (c, a) => `<svg viewBox="0 0 100 100"><path d="M10 62q2-14 12-16l18-4 10-14 8 4q6 12 20 16l12 4q6 4 4 12H12z" fill="${c}"/><path d="M8 72h86v6q-2 4-6 4H14q-6 0-6-4z" fill="${a}"/><path d="M44 40l14 6M48 34l12 6" stroke="${a}" stroke-width="2"/></svg>`,
  bonnet: (c, a) => `<svg viewBox="0 0 100 100"><circle cx="50" cy="18" r="8" fill="${a}"/><path d="M22 66q0-40 28-40t28 40z" fill="${c}"/><rect x="18" y="62" width="64" height="16" rx="4" fill="${a}"/></svg>`,
  gants: (c, a) => `<svg viewBox="0 0 100 100"><path d="M30 86V44l-8-10 4-4 10 8V18h6v20-24h6v24-20h6v22-16h6v40q0 18-14 18v18z" fill="${c}"/><rect x="30" y="78" width="28" height="10" fill="${a}"/></svg>`,
};

const PRODUCTS = [
  { id: "v1", name: "Veste Averse Shield", sub: "Veste de running déperlante pour homme", cat: "adulte", art: "veste", c: "#4f7ea3", a: "#1b1f24", price: 129.99, badge: "Nouveauté", sizes: ["S", "M", "L", "XL"] },
  { id: "v2", name: "Veste Éclat Réfléchissante", sub: "Veste de running pour femme", cat: "adulte", art: "veste", c: "#e9ecf2", a: "#1b1f24", price: 119.99, badge: "Bientôt épuisé", sizes: ["XS", "S", "M", "L"] },
  { id: "c1", name: "Collant Thermo Run", sub: "Collant de running chaud pour femme", cat: "adulte", art: "collant", c: "#7a1f24", a: "#c65a5f", price: 64.99, sizes: ["XS", "S", "M", "L"] },
  { id: "s1", name: "Short Fondation 13 cm", sub: "Short de running pour homme", cat: "adulte", art: "short", c: "#16181b", a: "#5d636b", price: 39.99, sizes: ["S", "M", "L", "XL"] },
  { id: "k1", name: "Pluie Runner 3", sub: "Chaussure de running sur route", cat: "adulte", art: "chaussure", c: "#f1f2f4", a: "#1f8a8a", price: 139.99, badge: "Meilleure vente", sizes: ["40", "41", "42", "43", "44"] },
  { id: "b1", name: "Bonnet Grand Froid", sub: "Bonnet de course en maille", cat: "adulte", art: "bonnet", c: "#2d3338", a: "#9aa3ab", price: 24.99, sizes: ["Unique"] },
  { id: "e1", name: "Veste Petit Grain", sub: "Veste imperméable pour enfant", cat: "enfant", art: "veste", c: "#e7a33b", a: "#2a2a2a", price: 59.99, badge: "Nouveauté", sizes: ["6 ans", "8 ans", "10 ans", "12 ans"] },
  { id: "e2", name: "Pluie Runner 3 Junior", sub: "Chaussure de running pour enfant", cat: "enfant", art: "chaussure", c: "#3d6fd6", a: "#f1f2f4", price: 69.99, sizes: ["32", "34", "36", "38"] },
  { id: "e3", name: "Collant Mini Thermo", sub: "Collant chaud pour enfant", cat: "enfant", art: "collant", c: "#2f3a4f", a: "#8ea0c4", price: 29.99, sizes: ["6 ans", "8 ans", "10 ans"] },
  { id: "e4", name: "Gants Tactiles Junior", sub: "Gants de course pour enfant", cat: "enfant", art: "gants", c: "#1d1f22", a: "#e7a33b", price: 19.99, sizes: ["S", "M"] },
];

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const eur = (n) => n.toLocaleString("fr-FR", { style: "currency", currency: "EUR" });
const byId = (id) => PRODUCTS.find((p) => p.id === id);
const art = (p) => ART[p.art](p.c, p.a);
const esc = (s) => String(s).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]);

const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { localStorage.setItem(k, JSON.stringify(v)); },
};

let filter = "tous";
let cart = store.get("foulee-cart", []);
const chosenSize = {};

// Date limite du bandeau : 20/12 de l'année en cours
(() => {
  const now = new Date();
  const limit = new Date(now.getFullYear(), 11, 20, 23, 59);
  const promo = $(".promo");
  if (now > limit) promo.hidden = true;
})();

/* ---------- Catalogue ---------- */
function renderGrid() {
  const list = PRODUCTS.filter((p) => filter === "tous" || p.cat === filter);
  $("#count").textContent = `${list.length} article${list.length > 1 ? "s" : ""}`;
  $$(".chip").forEach((c) => c.setAttribute("aria-pressed", String(c.dataset.filter === filter)));
  $("#grid").innerHTML = list.map((p) => `
    <li class="card" id="p-${p.id}">
      <div class="card__media">${p.badge ? `<span class="card__tag">${p.badge}</span>` : ""}${art(p)}</div>
      <div class="card__body">
        <p class="card__name">${p.name}</p>
        <p class="card__sub">${p.sub}</p>
        <p class="card__price">${eur(p.price)}</p>
        <div class="card__sizes" role="group" aria-label="Taille pour ${p.name}">
          ${p.sizes.map((s) => `<button class="size" data-id="${p.id}" data-size="${s}" aria-pressed="${chosenSize[p.id] === s || p.sizes.length === 1}">${s}</button>`).join("")}
        </div>
        <button class="add" data-add="${p.id}">Ajouter au panier</button>
      </div>
    </li>`).join("");
}

function setFilter(f) { filter = f; renderGrid(); }

/* ---------- Panneaux ---------- */
let opened = null, lastFocus = null;
function open(id) {
  if (opened) close(false);
  lastFocus = document.activeElement;
  opened = $("#" + id);
  opened.hidden = false;
  $("#scrim").hidden = id === "search";
  document.body.classList.add("locked");
  if (id === "cart") renderCart();
  if (id === "account") renderAccount();
  const first = id === "search" ? $("#search-input") : opened.querySelector("input, button");
  first?.focus();
}
function close(restore = true) {
  if (!opened) return;
  opened.hidden = true;
  opened = null;
  $("#scrim").hidden = true;
  document.body.classList.remove("locked");
  if (restore) lastFocus?.focus();
}

/* ---------- Panier ---------- */
function saveCart() { store.set("foulee-cart", cart); updateBadge(); }
function updateBadge() {
  const n = cart.reduce((s, l) => s + l.qty, 0);
  const b = $("#cart-count");
  b.textContent = n; b.hidden = n === 0;
}
function addToCart(id) {
  const p = byId(id);
  const size = p.sizes.length === 1 ? p.sizes[0] : chosenSize[id];
  if (!size) { toast("Choisis une taille"); return; }
  const line = cart.find((l) => l.id === id && l.size === size);
  if (line) line.qty++; else cart.push({ id, size, qty: 1 });
  saveCart();
  toast(`${p.name} (${size}) ajouté au panier`);
}
function renderCart() {
  const list = $("#cart-list"), foot = $("#cart-foot");
  if (!cart.length) {
    list.innerHTML = `<li class="empty" style="display:block;border:0">Ton panier est vide.</li>`;
    foot.innerHTML = `<button class="btn" data-close data-filter="tous">Découvrir les produits</button>`;
    return;
  }
  list.innerHTML = cart.map((l, i) => {
    const p = byId(l.id);
    return `<li>
      <div class="thumb">${art(p)}</div>
      <div>
        <p><strong>${p.name}</strong></p>
        <p style="color:var(--muted)">${p.sub}</p>
        <p style="color:var(--muted)">Taille ${l.size}</p>
        <p>${eur(p.price * l.qty)}</p>
        <span class="qty">
          <button data-qty="${i}" data-d="-1" aria-label="Retirer un">−</button><span>${l.qty}</span><button data-qty="${i}" data-d="1" aria-label="Ajouter un">+</button>
        </span><button class="remove" data-remove="${i}">Supprimer</button>
      </div></li>`;
  }).join("");
  const sub = cart.reduce((s, l) => s + byId(l.id).price * l.qty, 0);
  const ship = sub >= 50 ? 0 : 4.99;
  foot.innerHTML = `
    <div class="row"><span>Sous-total</span><span>${eur(sub)}</span></div>
    <div class="row"><span>Livraison</span><span>${ship ? eur(ship) : "Gratuite"}</span></div>
    <div class="row row--total"><span>Total</span><span>${eur(sub + ship)}</span></div>
    ${ship ? `<p style="font-size:13px;color:var(--muted)">Livraison offerte dès 50 €.</p>` : ""}
    <button class="btn" id="checkout">Paiement</button>`;
}
function checkout() {
  const user = store.get("foulee-user", null);
  const ref = "F" + Date.now().toString().slice(-6);
  cart = []; saveCart();
  $("#cart-list").innerHTML = `<li style="display:block;border:0"><h3 style="font-weight:500">Merci${user ? " " + esc(user.prenom) : ""} !</h3><p>Commande de démonstration <strong>${ref}</strong> enregistrée. Aucun paiement n'a été débité.</p></li>`;
  $("#cart-foot").innerHTML = `<button class="btn" data-close>Continuer mes achats</button>`;
}

/* ---------- Compte (démo, stocké dans le navigateur) ---------- */
function renderAccount() {
  const user = store.get("foulee-user", null);
  const body = $("#account-body");
  if (user) {
    body.innerHTML = `<p>Bonjour <strong>${esc(user.prenom)}</strong>.</p><p style="color:var(--muted)">${esc(user.email)}</p>
      <button class="btn btn--ghost" id="logout">Se déconnecter</button>`;
    return;
  }
  body.innerHTML = `<p>Saisis ton prénom et ton e-mail pour rejoindre Foulée.</p>
    <form id="login" novalidate>
      <label class="field"><span>Prénom</span><input name="prenom" autocomplete="given-name" required></label>
      <label class="field"><span>E-mail</span><input name="email" type="email" autocomplete="email" required></label>
      <p class="error" id="login-err"></p>
      <button class="btn">Continuer</button>
    </form>`;
}

/* ---------- Recherche ---------- */
const norm = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
function search(q) {
  const terms = norm(q).split(/\s+/).filter(Boolean);
  const res = $("#search-results");
  $("#search-hint").hidden = terms.length > 0;
  if (!terms.length) { res.innerHTML = ""; return; }
  const hits = PRODUCTS.filter((p) => { const h = norm(`${p.name} ${p.sub} ${p.art} ${p.cat}`); return terms.every((t) => h.includes(t)); });
  res.innerHTML = hits.length
    ? hits.map((p) => `<li><button data-goto="${p.id}"><span class="thumb">${art(p)}</span><span><strong>${p.name}</strong><br><span style="color:var(--muted)">${p.sub} · ${eur(p.price)}</span></span></button></li>`).join("")
    : `<li class="empty">Aucun résultat pour « ${esc(q)} ».</li>`;
}

/* ---------- Toast ---------- */
let tt;
function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("show"), 2200); }

/* ---------- Événements ---------- */
document.addEventListener("click", (e) => {
  const t = e.target.closest("button, a");
  if (!t) { if (e.target.id === "scrim") close(); return; }
  if (t.dataset.open) { open(t.dataset.open); return; }
  if (t.dataset.filter) { setFilter(t.dataset.filter); if (opened) close(false); if (t.tagName === "BUTTON" && t.hasAttribute("data-close")) $("#catalogue").scrollIntoView(); return; }
  if (t.hasAttribute("data-close")) { close(); return; }
  if (t.dataset.size) { chosenSize[t.dataset.id] = t.dataset.size; $$(`.size[data-id="${t.dataset.id}"]`).forEach((b) => b.setAttribute("aria-pressed", String(b === t))); return; }
  if (t.dataset.add) { addToCart(t.dataset.add); return; }
  if (t.dataset.qty) { const l = cart[+t.dataset.qty]; l.qty += +t.dataset.d; if (l.qty < 1) cart.splice(+t.dataset.qty, 1); saveCart(); renderCart(); return; }
  if (t.dataset.remove) { cart.splice(+t.dataset.remove, 1); saveCart(); renderCart(); return; }
  if (t.id === "checkout") { checkout(); return; }
  if (t.id === "logout") { localStorage.removeItem("foulee-user"); renderAccount(); toast("Tu es déconnecté"); return; }
  if (t.dataset.goto) { const id = t.dataset.goto; setFilter(byId(id).cat); close(false); const el = $("#p-" + id); el.scrollIntoView({ block: "center" }); el.querySelector("button")?.focus({ preventScroll: true }); }
});

document.addEventListener("submit", (e) => {
  if (e.target.id !== "login") return;
  e.preventDefault();
  const f = new FormData(e.target);
  const prenom = String(f.get("prenom")).trim(), email = String(f.get("email")).trim();
  if (!prenom) { $("#login-err").textContent = "Indique ton prénom."; return; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { $("#login-err").textContent = "Adresse e-mail invalide."; return; }
  store.set("foulee-user", { prenom, email });
  renderAccount();
  toast(`Bienvenue ${prenom}`);
});

$("#search-input").addEventListener("input", (e) => search(e.target.value));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });

renderGrid();
updateBadge();
