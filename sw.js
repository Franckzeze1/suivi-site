/* Suivi Chargements — rend le site installable comme une application.
   Les pages du site viennent toujours du réseau en priorité (mises à jour immédiates) ;
   la copie gardée sert seulement à ouvrir l'application quand le réseau est coupé.
   Les données (positions, missions) ne sont jamais gardées ici. */
const CACHE = "suivi-v4";
const FICHIERS = ["./", "./index.html", "./app.js", "./manifest.webmanifest", "./icone-192.png", "./icone-512.png", "./apple-touch-icon.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FICHIERS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(cles => Promise.all(cles.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  // Seulement les fichiers du site lui-même, jamais le serveur de données ni l'APK
  if (e.request.method !== "GET" || url.origin !== location.origin || url.pathname.endsWith(".apk")) return;
  e.respondWith(
    fetch(e.request).then(rep => {
      if (rep.ok) { const copie = rep.clone(); caches.open(CACHE).then(c => c.put(e.request, copie)); }
      return rep;
    }).catch(() => caches.match(e.request).then(r => r || caches.match("./index.html")))
  );
});
