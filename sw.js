// Caché sin conexión. Al cambiar una app, sube la versión (v1 → v2) para que el móvil descargue la nueva.
const CACHE = "urologia-v1";
const FILES = ["./", "./index.html", "./bcg.html", "./briganti.html", "./bcg.webmanifest", "./briganti.webmanifest",
  "./bcg-180.png", "./bcg-192.png", "./bcg-512.png", "./briganti-180.png", "./briganti-192.png", "./briganti-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request)));
});
