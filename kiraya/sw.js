// Change VERSION whenever a file changes. Must not start with "days-count-" (the other app clears those).
const VERSION = "kiraya-v1";
const FILES = ["./", "index.html", "manifest.json", "icon-192.png", "icon-512.png", "icon-maskable.png", "apple-touch-icon.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(VERSION)
  .then(c => c.addAll(FILES.map(f => new Request(f, {cache:"reload"})))).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys()
  .then(k => Promise.all(k.filter(x => x.startsWith("kiraya-") && x !== VERSION).map(x => caches.delete(x))))
  .then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(caches.open(VERSION).then(c => c.match(e.request, {ignoreSearch:true}))
    .then(hit => hit || fetch(e.request)));
});
