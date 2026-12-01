const CACHE = "cecile-calendrier-v4";

const ASSETS = [
  "./",
  "./index.html",
  "./style.css",
  "./advent.css",
  "./phone.css",
  "./phone.js",
  "./bouquet-engine.js",
  "./rubik.js",
  "./apps.js",
  "./advent-data.js",
  "./desktop.js",
  "./advent.js",
  "./manifest.webmanifest",
  "./icons/icon-32.png",
  "./icons/icon-180.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-512-maskable.png",
  "./bouquets/01-lys-blancs.htm",
  "./bouquets/02-roses-rouges.htm",
  "./bouquets/03-tournesols.htm",
  "./bouquets/04-pivoines.htm",
  "./bouquets/05-lavande-bleuets.htm",
  "./bouquets/06-tulipes.htm"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(
      caches.match("./index.html")
        .then((cached) => cached || fetch(request))
        .catch(() => caches.match("./index.html"))
    );
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request).then((response) => {
        if (!response || response.status !== 200 || response.type !== "basic") return response;
        const copy = response.clone();
        caches.open(CACHE).then((cache) => cache.put(request, copy));
        return response;
      });
    })
  );
});
