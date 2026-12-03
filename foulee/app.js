"use strict";

const CFG = window.FOULEE_CONFIG;
const sb = window.supabase.createClient(CFG.supabaseUrl, CFG.supabaseKey);

// Silhouettes produits dessinées pour Foulée
const ART = {
  veste: (c, a) => `<svg viewBox="0 0 100 100"><path d="M34 18l16 6 16-6 16 10 8 44-12 2-4-28v50H26V46l-4 28-12-2 8-44z" fill="${c}"/><path d="M50 24v68" stroke="${a}" stroke-width="2"/><path d="M42 20q8 10 16 0" fill="none" stroke="${a}" stroke-width="2"/></svg>`,
  collant: (c, a) => `<svg viewBox="0 0 100 100"><path d="M30 10h40l2 14-6 70H54L50 40l-4 54H34l-6-70z" fill="${c}"/><path d="M30 16h40" stroke="${a}" stroke-width="3"/><path d="M36 50q6 10 2 30M64 50q-6 10-2 30" fill="none" stroke="${a}" stroke-width="1.5"/></svg>`,
  short: (c, a) => `<svg viewBox="0 0 100 100"><path d="M24 28h52l6 46H58l-8-24-8 24H18z" fill="${c}"/><path d="M24 34h52" stroke="${a}" stroke-width="3"/></svg>`,
  chaussure: (c, a) => `<svg viewBox="0 0 100 100"><path d="M10 62q2-14 12-16l18-4 10-14 8 4q6 12 20 16l12 4q6 4 4 12H12z" fill="${c}"/><path d="M8 72h86v6q-2 4-6 4H14q-6 0-6-4z" fill="${a}"/><path d="M44 40l14 6M48 34l12 6" stroke="${a}" stroke-width="2"/></svg>`,
  bonnet: (c, a) => `<svg viewBox="0 0 100 100"><circle cx="50" cy="18" r="8" fill="${a}"/><path d="M22 66q0-40 28-40t28 40z" fill="${c}"/><rect x="18" y="62" width="64" height="16" rx="4" fill="${a}"/></svg>`,
  gants: (c, a) => `<svg viewBox="0 0 100 100"><path d="M30 86V44l-8-10 4-4 10 8V18h6v20-24h6v24-20h6v22-16h6v40q0 18-14 18v18z" fill="${c}"/><rect x="30" y="78" width="28" height="10" fill="${a}"/></svg>`,
};

const FREE_SHIPPING_FROM = 50, SHIPPING = 4.99;

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const eur = (n) => n.toLocaleString("fr-FR", { style: "currency", currency: "EUR" });
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]);
const hex = (c) => (/^#[0-9a-f]{3,8}$/i.test(c) ? c : "#999");
const art = (p) => (ART[p.art] || ART.veste)(hex(p.c), hex(p.a));

const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { localStorage.setItem(k, JSON.stringify(v)); },
};

let PRODUCTS = [];
let loadState = "loading"; // loading | ok | error
let filter = "tous";
let cart = store.get("foulee-cart", []);
let user = null;
const chosenSize = {};
const byId = (id) => PRODUCTS.find((p) => p.id === id);

// Bandeau : masqué après le 20/12 à 23 h 59
(() => {
  const now = new Date();
  if (now > new Date(now.getFullYear(), 11, 20, 23, 59)) $(".promo").hidden = true;
})();

/* ---------- Catalogue (Supabase) ---------- */
async function loadProducts() {
  loadState = "loading"; renderGrid();
  const { data, error } = await sb.from("products")
    .select("id, name, subtitle, category, art, color, accent, price_cents, badge, variants(size, stock, position)")
    .order("position");
  if (error) { console.error(error); loadState = "error"; renderGrid(); return; }
  PRODUCTS = data.map((p) => {
    const variants = [...p.variants].sort((a, b) => a.position - b.position);
    return {
      id: p.id, name: p.name, sub: p.subtitle, cat: p.category, art: p.art, c: p.color, a: p.accent,
      price: p.price_cents / 100, badge: p.badge,
      sizes: variants.map((v) => v.size),
      stock: Object.fromEntries(variants.map((v) => [v.size, v.stock])),
    };
  });
  loadState = "ok";
  // Le panier ne garde que ce qui existe encore au catalogue
  const before = cart.length;
  cart = cart.filter((l) => byId(l.id)?.sizes.includes(l.size));
  if (cart.length !== before) saveCart();
  renderGrid(); updateBadge();
}

const soldOut = (p) => p.sizes.every((s) => !p.stock[s]);

function renderGrid() {
  $$(".chip").forEach((c) => c.setAttribute("aria-pressed", String(c.dataset.filter === filter)));
  const grid = $("#grid");
  if (loadState === "loading") { $("#count").textContent = "Chargement…"; grid.innerHTML = ""; return; }
  if (loadState === "error") {
    $("#count").textContent = "";
    grid.innerHTML = `<li class="empty">Le catalogue n'a pas pu être chargé. <button class="link" id="retry">Réessayer</button></li>`;
    return;
  }
  const list = PRODUCTS.filter((p) => filter === "tous" || p.cat === filter);
  $("#count").textContent = `${list.length} article${list.length > 1 ? "s" : ""}`;
  grid.innerHTML = list.map((p) => {
    const single = p.sizes.length === 1;
    return `
    <li class="card" id="p-${esc(p.id)}">
      <div class="card__media">${p.badge ? `<span class="card__tag">${esc(p.badge)}</span>` : ""}${art(p)}</div>
      <div class="card__body">
        <p class="card__name">${esc(p.name)}</p>
        <p class="card__sub">${esc(p.sub)}</p>
        <p class="card__price">${eur(p.price)}</p>
        <div class="card__sizes" role="group" aria-label="Taille pour ${esc(p.name)}">
          ${p.sizes.map((s) => {
            const out = !p.stock[s];
            const low = !out && p.stock[s] <= 3;
            return `<button class="size" data-id="${esc(p.id)}" data-size="${esc(s)}" aria-pressed="${!out && (chosenSize[p.id] === s || single)}" ${out ? 'disabled aria-label="' + esc(s) + ', épuisé"' : ""} ${low ? 'title="Plus que ' + p.stock[s] + ' en stock"' : ""}>${esc(s)}</button>`;
          }).join("")}
        </div>
        ${soldOut(p) ? `<button class="add" disabled>Épuisé</button>` : `<button class="add" data-add="${esc(p.id)}">Ajouter au panier</button>`}
      </div>
    </li>`;
  }).join("");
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
  if (!p) return;
  const size = p.sizes.length === 1 ? p.sizes[0] : chosenSize[id];
  if (!size) { toast("Choisis une taille"); return; }
  const line = cart.find((l) => l.id === id && l.size === size);
  const inCart = line?.qty ?? 0;
  if (inCart + 1 > (p.stock[size] ?? 0)) { toast(`Plus de stock pour ${p.name} en ${size}`); return; }
  if (inCart >= 10) { toast("10 exemplaires maximum par article"); return; }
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
    if (!p) return "";
    const max = Math.min(10, p.stock[l.size] ?? 0);
    return `<li>
      <div class="thumb">${art(p)}</div>
      <div>
        <p><strong>${esc(p.name)}</strong></p>
        <p style="color:var(--muted)">${esc(p.sub)}</p>
        <p style="color:var(--muted)">Taille ${esc(l.size)}</p>
        <p>${eur(p.price * l.qty)}</p>
        <span class="qty">
          <button data-qty="${i}" data-d="-1" aria-label="Retirer un">−</button><span>${l.qty}</span><button data-qty="${i}" data-d="1" aria-label="Ajouter un" ${l.qty >= max ? "disabled" : ""}>+</button>
        </span><button class="remove" data-remove="${i}">Supprimer</button>
      </div></li>`;
  }).join("");
  const sub = cart.reduce((s, l) => s + (byId(l.id)?.price ?? 0) * l.qty, 0);
  const ship = sub >= FREE_SHIPPING_FROM ? 0 : SHIPPING;
  foot.innerHTML = `
    <div class="row"><span>Sous-total</span><span>${eur(sub)}</span></div>
    <div class="row"><span>Livraison</span><span>${ship ? eur(ship) : "Gratuite"}</span></div>
    <div class="row row--total"><span>Total</span><span>${eur(sub + ship)}</span></div>
    ${ship ? `<p class="note">Livraison offerte dès 50 €.</p>` : ""}
    <p class="error" id="checkout-err" role="alert"></p>
    <button class="btn" id="checkout">Paiement</button>
    <p class="note">${user ? `Commande rattachée à ${esc(user.email)}.` : `Tu peux commander sans compte, ou <button class="link" data-open="account">te connecter</button> pour retrouver tes commandes.`}</p>`;
}

async function checkout(btn) {
  const err = $("#checkout-err");
  err.textContent = "";
  btn.disabled = true; btn.textContent = "Redirection vers le paiement…";
  try {
    const headers = { "Content-Type": "application/json" };
    const { data } = await sb.auth.getSession();
    if (data.session) headers.Authorization = `Bearer ${data.session.access_token}`;
    const res = await fetch("/api/checkout", { method: "POST", headers, body: JSON.stringify({ items: cart }) });
    const body = await res.json().catch(() => ({}));
    if (!res.ok || !body.url) throw new Error(body.error || "Paiement indisponible pour le moment.");
    location.assign(body.url);
  } catch (e) {
    err.textContent = e.message;
    btn.disabled = false; btn.textContent = "Paiement";
    loadProducts(); // le stock a peut-être changé
  }
}

/* ---------- Compte (Supabase Auth) ---------- */
let authMode = "login";
async function renderAccount() {
  const body = $("#account-body");
  if (user) {
    const prenom = user.user_metadata?.prenom;
    body.innerHTML = `<p>Bonjour <strong>${esc(prenom || user.email)}</strong>.</p><p class="note">${esc(user.email)}</p>
      <h3 class="sub">Mes commandes</h3><ul class="orders" id="orders"><li class="note">Chargement…</li></ul>
      <button class="btn btn--ghost" id="logout">Se déconnecter</button>`;
    const { data, error } = await sb.from("orders")
      .select("id, status, total_cents, subtotal_cents, created_at, order_items(name, size, quantity)")
      .in("status", ["paid"]).order("created_at", { ascending: false }).limit(20);
    const ul = $("#orders");
    if (!ul) return;
    if (error) { ul.innerHTML = `<li class="error">Impossible de charger tes commandes.</li>`; return; }
    ul.innerHTML = data.length ? data.map((o) => `
      <li><div class="row"><strong>N° ${esc(o.id.slice(0, 8).toUpperCase())}</strong><span>${eur((o.total_cents ?? o.subtotal_cents) / 100)}</span></div>
      <p class="note">${new Date(o.created_at).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })} · payée</p>
      <p class="note">${o.order_items.map((i) => `${i.quantity} × ${esc(i.name)} (${esc(i.size)})`).join("<br>")}</p></li>`).join("")
      : `<li class="note">Aucune commande pour l'instant.</li>`;
    return;
  }
  const signup = authMode === "signup";
  body.innerHTML = `
    <div class="tabs" role="tablist">
      <button role="tab" class="tab" data-auth="login" aria-selected="${!signup}">Se connecter</button>
      <button role="tab" class="tab" data-auth="signup" aria-selected="${signup}">Créer un compte</button>
    </div>
    <form id="auth" novalidate>
      ${signup ? `<label class="field"><span>Prénom</span><input name="prenom" autocomplete="given-name" required></label>` : ""}
      <label class="field"><span>E-mail</span><input name="email" type="email" autocomplete="email" required></label>
      <label class="field"><span>Mot de passe${signup ? " (8 caractères minimum)" : ""}</span><input name="password" type="password" autocomplete="${signup ? "new-password" : "current-password"}" required minlength="8"></label>
      <p class="error" id="auth-err" role="alert"></p>
      <button class="btn">${signup ? "Créer mon compte" : "Se connecter"}</button>
    </form>`;
}

const AUTH_ERRORS = {
  invalid_credentials: "E-mail ou mot de passe incorrect.",
  email_not_confirmed: "Confirme d'abord ton adresse e-mail grâce au lien reçu.",
  user_already_exists: "Un compte existe déjà avec cet e-mail.",
  weak_password: "Mot de passe trop faible.",
  over_email_send_rate_limit: "Trop de tentatives, réessaie dans quelques minutes.",
};

async function submitAuth(form) {
  const f = new FormData(form), err = $("#auth-err"), btn = form.querySelector(".btn");
  const email = String(f.get("email")).trim(), password = String(f.get("password"));
  const prenom = String(f.get("prenom") ?? "").trim();
  err.textContent = "";
  if (authMode === "signup" && !prenom) { err.textContent = "Indique ton prénom."; return; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { err.textContent = "Adresse e-mail invalide."; return; }
  if (password.length < 8) { err.textContent = "Le mot de passe doit faire au moins 8 caractères."; return; }
  btn.disabled = true;
  const res = authMode === "signup"
    ? await sb.auth.signUp({ email, password, options: { data: { prenom }, emailRedirectTo: location.origin + location.pathname } })
    : await sb.auth.signInWithPassword({ email, password });
  btn.disabled = false;
  if (res.error) { err.textContent = AUTH_ERRORS[res.error.code] || res.error.message; return; }
  if (authMode === "signup" && !res.data.session) {
    $("#account-body").innerHTML = `<p>Compte créé. Ouvre le lien envoyé à <strong>${esc(email)}</strong> pour l'activer, puis connecte-toi.</p>`;
    authMode = "login";
    return;
  }
  toast(`Bienvenue ${prenom || ""}`.trim());
}

sb.auth.onAuthStateChange((_event, session) => {
  user = session?.user ?? null;
  if (opened?.id === "account") setTimeout(renderAccount, 0);
  if (opened?.id === "cart") renderCart();
});

/* ---------- Recherche ---------- */
const norm = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
function search(q) {
  const terms = norm(q).split(/\s+/).filter(Boolean);
  const res = $("#search-results");
  $("#search-hint").hidden = terms.length > 0;
  if (!terms.length) { res.innerHTML = ""; return; }
  const hits = PRODUCTS.filter((p) => { const h = norm(`${p.name} ${p.sub} ${p.art} ${p.cat}`); return terms.every((t) => h.includes(t)); });
  res.innerHTML = hits.length
    ? hits.map((p) => `<li><button data-goto="${esc(p.id)}"><span class="thumb">${art(p)}</span><span><strong>${esc(p.name)}</strong><br><span style="color:var(--muted)">${esc(p.sub)} · ${eur(p.price)}</span></span></button></li>`).join("")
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
  if (t.dataset.size) { chosenSize[t.dataset.id] = t.dataset.size; $$(".size").filter((b) => b.dataset.id === t.dataset.id).forEach((b) => b.setAttribute("aria-pressed", String(b === t))); return; }
  if (t.dataset.add) { addToCart(t.dataset.add); return; }
  if (t.dataset.qty) {
    const l = cart[+t.dataset.qty], p = byId(l.id);
    const next = l.qty + +t.dataset.d;
    if (next > Math.min(10, p?.stock[l.size] ?? 0)) return;
    l.qty = next; if (l.qty < 1) cart.splice(+t.dataset.qty, 1);
    saveCart(); renderCart(); return;
  }
  if (t.dataset.remove) { cart.splice(+t.dataset.remove, 1); saveCart(); renderCart(); return; }
  if (t.dataset.auth) { authMode = t.dataset.auth; renderAccount(); return; }
  if (t.id === "checkout") { checkout(t); return; }
  if (t.id === "retry") { loadProducts(); return; }
  if (t.id === "logout") { sb.auth.signOut().then(() => toast("Tu es déconnecté")); return; }
  if (t.dataset.goto) { const id = t.dataset.goto; setFilter(byId(id).cat); close(false); const el = $("#p-" + id); el.scrollIntoView({ block: "center" }); el.querySelector("button")?.focus({ preventScroll: true }); }
});

document.addEventListener("submit", (e) => {
  if (e.target.id !== "auth") return;
  e.preventDefault();
  submitAuth(e.target);
});

$("#search-input").addEventListener("input", (e) => search(e.target.value));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });

updateBadge();
loadProducts().then(() => {
  // Retour depuis Stripe sans payer : on rouvre le panier
  if (new URLSearchParams(location.search).get("panier") === "1") {
    history.replaceState(null, "", location.pathname);
    open("cart");
  }
});
