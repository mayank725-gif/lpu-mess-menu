// LPU Mess App - Resilient Offline Service Worker
const CACHE_NAME = 'lpu-mess-v27';

const ASSETS_TO_CACHE = [
  '/',
  '/index.html',
  '/style.css',
  '/app.js',
  '/data.js',
  '/mess-tracker.js',
  '/manifest.json',
  '/icon-192.png',
  '/icon-512.png',
  '/favicon.png',
  '/og-cover.png',
  '/mess-services-poster.jpg'
];

// Install: Cache critical assets individually with redirect follow
self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      for (const url of ASSETS_TO_CACHE) {
        try {
          const res = await fetch(url, { redirect: 'follow', cache: 'no-cache' });
          if (res && (res.ok || res.type === 'opaque')) {
            await cache.put(url, res);
          }
        } catch (err) {
          console.warn('[SW] Pre-cache skip:', url, err.message);
        }
      }
    })
  );
});

// Activate: Purge old cache versions and claim clients
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch: Bulletproof Network-First for Navigation, Cache-First for Assets
self.addEventListener('fetch', (event) => {
  // Only handle GET requests
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  // 1. Navigation requests (Opening the app, clicking links, loading HTML)
  const isNav = event.request.mode === 'navigate' ||
    (event.request.headers.get('accept') && event.request.headers.get('accept').includes('text/html')) ||
    url.pathname === '/' ||
    url.pathname.endsWith('.html');

  if (isNav) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE_NAME);
        const cached =
          (await cache.match(event.request)) ||
          (await cache.match('/')) ||
          (await cache.match('/index.html'));

        const netPromise = fetch(event.request, { redirect: 'follow' })
          .then((networkResponse) => {
            if (networkResponse && networkResponse.ok) {
              cache.put(event.request, networkResponse.clone());
              cache.put('/', networkResponse.clone());
              cache.put('/index.html', networkResponse.clone());
            }
            return networkResponse;
          })
          .catch(() => null);

        if (cached) {
          // Race network against 1.2s timeout so slow Wi-Fi never blocks initial load
          const timeoutPromise = new Promise((resolve) => setTimeout(() => resolve(cached), 1200));
          const winner = await Promise.race([netPromise, timeoutPromise]);
          return winner || cached;
        }

        const netRes = await netPromise;
        if (netRes) return netRes;

        return new Response(
          '<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"><title>LPU Mess - Offline</title><style>body{font-family:sans-serif;background:#0b0f19;color:#fff;display:flex;align-items:center;justify-content:center;height:100vh;margin:0;text-align:center;padding:1rem;}h1{color:#f97316;margin-bottom:0.5rem;}p{color:#94a3b8;}button{background:#f97316;color:#fff;border:none;padding:0.75rem 1.5rem;border-radius:8px;font-weight:700;margin-top:1rem;cursor:pointer;}</style></head><body><div><h1>LPU Mess App</h1><p>You appear to be offline or reconnecting.</p><button onclick="window.location.reload()">Retry Connection</button></div></body></html>',
          { headers: { 'Content-Type': 'text/html; charset=utf-8' }, status: 200 }
        );
      })()
    );
    return;
  }

  // 2. Static Assets (CSS, JS, Images, Icons)
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) {
        // Return cached and refresh in background (Stale-While-Revalidate)
        fetch(event.request)
          .then((networkResponse) => {
            if (networkResponse && networkResponse.ok) {
              caches.open(CACHE_NAME).then((cache) => cache.put(event.request, networkResponse));
            }
          })
          .catch(() => {});
        return cachedResponse;
      }

      return fetch(event.request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.ok) {
            const clone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return networkResponse;
        })
        .catch(() => {
          return new Response('', { status: 408, statusText: 'Resource Unavailable Offline' });
        });
    })
  );
});

// PWA Notification Click Handler - Focus or Open App
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const targetUrl = event.notification.data?.url || '/';

  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if (client.url.includes(self.location.origin) && 'focus' in client) {
          return client.focus();
        }
      }
      if (clients.openWindow) {
        return clients.openWindow(targetUrl);
      }
    })
  );
});
