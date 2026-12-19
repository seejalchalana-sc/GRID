// GRID Service Worker — offline app shell for v5
// Bump CACHE_VERSION whenever you deploy an update, so users get fresh files.
const CACHE_VERSION = 'grid-v5.1.0';
const CACHE_NAME = `grid-cache-${CACHE_VERSION}`;

const PRECACHE_URLS = [
  './',
  './index.html',
  './manifest.json',
  './vendor/chart.umd.min.js',
  './vendor/supabase.min.js',
  './fonts/fonts.css',
  './fonts/inter-400.woff2',
  './fonts/inter-500.woff2',
  './fonts/inter-600.woff2',
  './fonts/inter-700.woff2',
  './fonts/space-grotesk-500.woff2',
  './fonts/space-grotesk-700.woff2',
  './icon-72.png',
  './icon-96.png',
  './icon-128.png',
  './icon-144.png',
  './icon-152.png',
  './icon-192.png',
  './icon-384.png',
  './icon-512.png',
  './icon-512-maskable.png'
];

// Install: pre-cache the full app shell (HTML, JS libs, fonts, icons).
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS))
  );
  // Do NOT call skipWaiting() here: the page shows a "New version ready" banner
  // and asks the user to reload. The new worker activates on SKIP_WAITING below.
});

// Activate: clean up caches from previous versions, then take control.
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) return caches.delete(key);
        })
      ))
      .then(() => self.clients.claim())
  );
});

// Page asks the waiting worker to activate when the user taps "Reload".
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

// Fetch strategy:
// - non-GET and cross-origin requests (e.g. Supabase API) bypass the cache completely.
// - navigation requests: network-first, fall back to cached index.html when offline.
// - same-origin static assets: stale-while-revalidate (instant offline load, updates in background).
self.addEventListener('fetch', (event) => {
  const { request } = event;

  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;

  if (request.mode === 'navigate' || request.destination === 'document') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put('./index.html', copy));
          }
          return response;
        })
        .catch(() =>
          caches.match(request).then((cached) =>
            cached || caches.match('./index.html') || caches.match('./')
          )
        )
    );
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => {
      const networkFetch = fetch(request)
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => cached);

      if (cached) return cached; // return instantly; network refresh above updates the cache in the background
      return networkFetch;
    })
  );
});
