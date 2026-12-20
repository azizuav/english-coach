// Service worker: precache the app shell, serve cache-first, drop old caches.
// Bump VERSION on every release so phones fetch the new files.

const VERSION = 'm1-7';
const CACHE = `english-coach-${VERSION}`;

const SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './css/app.css',
  './js/app.js',
  './js/router.js',
  './js/db.js',
  './js/backup.js',
  './js/stats.js',
  './js/speech.js',
  './js/profile.js',
  './js/ui.js',
  './js/screens/home.js',
  './js/screens/onboarding.js',
  './js/screens/settings.js',
  './js/screens/speech-check.js',
  './js/screens/cue-picker.js',
  './js/screens/import-backup.js',
  './icons/icon-180.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    // 'reload' skips the HTTP cache so a new VERSION never precaches stale files.
    await cache.addAll(SHELL.map((url) => new Request(url, { cache: 'reload' })));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k.startsWith('english-coach-') && k !== CACHE).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith(cacheFirst(request));
});

async function cacheFirst(request) {
  const cache = await caches.open(CACHE);
  const hit = await cache.match(request, { ignoreSearch: true });
  if (hit) return hit;
  if (request.mode === 'navigate') {
    const shell = await cache.match('./index.html');
    if (shell) return shell;
  }
  const response = await fetch(request);
  if (response.ok) cache.put(request, response.clone()); // e.g. content files added later
  return response;
}
