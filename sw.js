/* Word Search PWA Service Worker (v1.0.1) */
const CACHE_NAME = 'word-search-pwa-v1.0.1';
const CORE_ASSETS = [
  './',
  './index.html',
  './wordlists.js',
  './manifest.json',
  './icons/icon.svg?v=1.0.0',
  './icons/icon-192.png?v=1.0.0',
  './icons/icon-512.png?v=1.0.0',
  './icons/icon-maskable-512.png?v=1.0.0'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  // Bypass external origins (e.g., Datamuse / Wikipedia online discovery APIs)
  if (url.origin !== self.location.origin) {
    return;
  }

  // Network-first with cache fallback & ignoreSearch matching
  event.respondWith(
    fetch(req)
      .then((networkResp) => {
        if (networkResp && networkResp.ok && networkResp.type === 'basic') {
          const clone = networkResp.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, clone)).catch(() => {});
        }
        return networkResp;
      })
      .catch(() =>
        caches.match(req, { ignoreSearch: true }).then((cached) => {
          if (cached) return cached;
          if (req.mode === 'navigate') {
            return caches.match('./index.html', { ignoreSearch: true });
          }
          return new Response('Offline', { status: 503, statusText: 'Offline' });
        })
      )
  );
});
