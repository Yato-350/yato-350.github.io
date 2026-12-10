// Until 2.3.0, the game was served here and a service worker kept it for offline play (at the same address:
// ./sw.js). The game has left GitHub for Steam. A browser that checks the old worker for an update gets
// this one instead: it takes over at once, deletes the game's caches (only those named veilleuse-…: other pages of
// the same github.io address keep theirs), removes itself, and reloads the open pages, which then show the teaser.
self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.filter((k) => k.startsWith('veilleuse-')).map((k) => caches.delete(k)));
      await self.registration.unregister();
      const pages = await self.clients.matchAll({ type: 'window' });
      for (const page of pages) page.navigate(page.url).catch(() => {});
    })(),
  );
});
