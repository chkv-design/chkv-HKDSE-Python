/* ==========================================================================
   HKDSE ICT Core D – Python Practice Platform
   Service Worker for Offline Support After First Load
   ========================================================================== */

const CACHE_NAME = 'hkdse-ict-core-d-v16';

const LOCAL_ASSETS = [
  './',
  './index.html',
  './style.css',
  './app.js'
];

const CACHEABLE_HOSTS = [
  'cdn.jsdelivr.net',
  'cdnjs.cloudflare.com',
  'cdn.tailwindcss.com'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(LOCAL_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  const isSameOrigin = url.origin === self.location.origin;
  const isCacheableCDN = CACHEABLE_HOSTS.includes(url.hostname);

  if (!isSameOrigin && !isCacheableCDN) return;

  // Cache-first for versioned CDN assets (Pyodide WASM/packages, Monaco Editor)
  if (isCacheableCDN) {
    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        const cached = await cache.match(request);
        if (cached) return cached;
        try {
          const networkResp = await fetch(request);
          if (networkResp && (networkResp.ok || networkResp.type === 'opaque')) {
            cache.put(request, networkResp.clone());
          }
          return networkResp;
        } catch (err) {
          return cached || Response.error();
        }
      })
    );
    return;
  }

  // Network-first (no-store) with cache fallback for local files so edits apply immediately
  const isPackJson = isSameOrigin && url.pathname.endsWith('/teacher-questions.json');
  const cacheKey = isPackJson ? new URL('./teacher-questions.json', self.location).href : request;

  event.respondWith(
    fetch(request, { cache: 'no-store' })
      .then((networkResp) => {
        if (networkResp && networkResp.ok) {
          const clone = networkResp.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(cacheKey, clone));
        }
        return networkResp;
      })
      .catch(() => caches.match(cacheKey))
  );
});
