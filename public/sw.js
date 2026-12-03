/**
 * FlashType — Service Worker
 * Local-first offline caching with versioned cleanup and safe update activation.
 */

const CACHE_VERSION = 'flashtype-v1';
const CACHE_NAME = `${CACHE_VERSION}`;

const DEFAULT_PRECACHE = [
    '/',
    '/index.html',
    '/manifest.json',
    '/favicon.svg',
    '/favicon.ico',
    '/apple-touch-icon.png',
    '/icons/flashtype-icon.svg',
    '/icons/flashtype-logo-primary.svg',
    '/icons/flashtype-logo-primary-light.svg',
    '/icons/flashtype-logo-compact.svg',
    '/icons/flashtype-logo-monochrome.svg'
];

const PRECACHE_ASSETS = self.__PRECACHE_MANIFEST || DEFAULT_PRECACHE;

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            return cache.addAll(PRECACHE_ASSETS);
        })
    );
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((keys) => {
            return Promise.all(
                keys
                    .filter((key) => key.startsWith('flashtype-') && key !== CACHE_NAME)
                    .map((oldKey) => caches.delete(oldKey))
            );
        }).then(() => self.clients.claim())
    );
});

self.addEventListener('message', (event) => {
    if (event.data && event.data.type === 'SKIP_WAITING') {
        self.skipWaiting();
    }
});

self.addEventListener('fetch', (event) => {
    const { request } = event;
    if (request.method !== 'GET') return;

    const url = new URL(request.url);
    // Only handle same-origin requests; skip source maps and non-HTTP schemes
    if (url.origin !== self.location.origin) return;
    if (url.pathname.endsWith('.map')) return;

    // Navigation requests: Network-first with offline fallback to cached index.html
    if (request.mode === 'navigate') {
        event.respondWith(
            fetch(request)
                .then((networkRes) => {
                    if (networkRes && networkRes.ok) {
                        const copy = networkRes.clone();
                        caches.open(CACHE_NAME).then((cache) => cache.put('/index.html', copy));
                    }
                    return networkRes;
                })
                .catch(() => caches.match('/index.html'))
        );
        return;
    }

    // Same-origin static assets: Cache-first with network fallback & runtime cache
    event.respondWith(
        caches.match(request).then((cachedRes) => {
            if (cachedRes) return cachedRes;

            return fetch(request).then((networkRes) => {
                if (networkRes && networkRes.ok && networkRes.type === 'basic') {
                    const copy = networkRes.clone();
                    caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
                }
                return networkRes;
            });
        })
    );
});
