// Service worker d'auto-nettoyage.
// Il supprime tous les anciens caches, se désinscrit lui-même et recharge
// les onglets ouverts. Ainsi le site se met toujours à jour sans Ctrl+F5.
self.addEventListener("install", function () {
  self.skipWaiting();
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    (async function () {
      try {
        const keys = await caches.keys();
        await Promise.all(keys.map(function (key) { return caches.delete(key); }));
      } catch (e) {}
      try {
        await self.registration.unregister();
      } catch (e) {}
      try {
        const clients = await self.clients.matchAll({ type: "window" });
        clients.forEach(function (client) {
          try { client.navigate(client.url); } catch (e) {}
        });
      } catch (e) {}
    })()
  );
});
