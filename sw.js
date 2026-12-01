const CACHE = "cecile-calendrier-v8";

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
  "./days-apply.js",
  "./days/day-01.js",
  "./days/day-02.js",
  "./days/day-03.js",
  "./days/day-04.js",
  "./days/day-05.js",
  "./days/day-06.js",
  "./days/day-07.js",
  "./days/day-08.js",
  "./days/day-09.js",
  "./days/day-10.js",
  "./days/day-11.js",
  "./days/day-12.js",
  "./days/day-13.js",
  "./days/day-14.js",
  "./days/day-15.js",
  "./days/day-16.js",
  "./days/day-17.js",
  "./days/day-18.js",
  "./days/day-19.js",
  "./days/day-20.js",
  "./days/day-21.js",
  "./days/day-22.js",
  "./days/day-23.js",
  "./days/day-24.js",
  "./desktop.js",
  "./advent.js",
  "./manifest.webmanifest",
  "./icons/icon-32.png",
  "./icons/icon-180.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-512-maskable.png",
  "./photos/day-01/image.jpg",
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
