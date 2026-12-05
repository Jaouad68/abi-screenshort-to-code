// Service worker : tout le contenu est local, l'app fonctionne entièrement hors ligne.
const CACHE = "lumen-v11";
const SHELL = ["./", "index.html", "style.css", "app.js", "manifest.webmanifest", "icon.svg",
  "data/core.js", "data/maths.js", "data/maths-exos.js", "data/francais.js", "data/francais-exos.js", "data/sciences.js", "data/pc-exos.js", "data/humanites.js",
  "data/specialites.js", "data/llcer-exos.js", "data/epreuves.js", "data/rediger.js", "data/planning.js"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x !== CACHE).map((x) => caches.delete(x)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  // Réseau d'abord pour profiter des mises à jour, cache en secours.
  e.respondWith(fetch(e.request).then((r) => { const c = r.clone(); caches.open(CACHE).then((x) => x.put(e.request, c)); return r; })
    .catch(() => caches.match(e.request).then((r) => r || caches.match("index.html"))));
});
