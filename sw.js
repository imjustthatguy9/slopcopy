// Retired. Fun Party Games used to be served from the site root, and its
// offline helper registered here for the whole site. It now lives in
// /fun-party-games/ (with its own helper there). Browsers that still have the
// old root helper fetch this file on their next update check; it removes the
// old helper and its root-level saved pages, then reloads open tabs so they
// load fresh from the network. Fun Party Games' own saved copy is left alone.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) {
      const cache = await caches.open(name);
      for (const req of await cache.keys()) {
        if (!new URL(req.url).pathname.startsWith('/fun-party-games/')) await cache.delete(req);
      }
    }
    await self.registration.unregister();
    for (const client of await self.clients.matchAll({ type: 'window' })) client.navigate(client.url);
  })());
});
