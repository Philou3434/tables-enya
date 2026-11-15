const CACHE_VERSION = 4;
const PREFIX = 'tables-enya:' + self.registration.scope + ':';
const CACHE = PREFIX + CACHE_VERSION;
const FILES = ['./index.html', './tables.js', './mental.js', './manifest.webmanifest', './icon-192.png', './icon-512.png'];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(FILES.map(path => new Request(new URL(path, self.registration.scope), {
      cache: 'reload'
    })));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(PREFIX) && key !== CACHE)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  const path = new URL(request.url).pathname;
  const root = new URL(self.registration.scope).pathname;
  if (request.mode === 'navigate' && (path === root || path === root + 'index.html')) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      return (await cache.match(new URL('./index.html', self.registration.scope))) || fetch(request);
    })());
  } else if (FILES.some(file => new URL(file, self.registration.scope).href === request.url)) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      return (await cache.match(request)) || fetch(request);
    })());
  }
});
