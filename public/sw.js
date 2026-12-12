// Random's service worker: the app is a handful of static files, kept in cache
// so that it opens offline. Network first, cache as a fallback.
const CACHE = 'random-v6';
const PRECACHE = ['/', '/app.css', '/app.js', '/inkrr/inkrr.css', '/inkrr-js/index.js', '/manifest.webmanifest', '/icons/icon-192.png?v=2', '/icons/icon-512.png?v=2'];
const TIMEOUT_MS = 3000;

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});
self.addEventListener('fetch', (e) => {
  const { request } = e;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const key = request.mode === 'navigate' ? '/' : request;
    const network = fetch(request).then((r) => {
      // Only real responses of the app are kept, never a redirect.
      if (r.ok && !r.redirected && new URL(r.url).origin === self.location.origin) cache.put(key, r.clone());
      return r;
    });
    const timeout = new Promise((res) => setTimeout(() => res(null), TIMEOUT_MS));
    try {
      const first = await Promise.race([network, timeout]);
      if (first) return first;
      network.catch(() => {});
    } catch {}
    return (await cache.match(key)) || Response.error();
  })());
});
