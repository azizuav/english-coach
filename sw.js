// Service worker with two caches:
//   english-coach-shell-<VERSION>  app files, replaced on every release (bump VERSION)
//   english-coach-content          lesson content, kept across releases (files carry their version)
// A new worker waits; the page sends 'skipWaiting' between lessons, never mid-lesson.

const VERSION = 'm2-1';
const SHELL_CACHE = `english-coach-shell-${VERSION}`;
const CONTENT_CACHE = 'english-coach-content';

const VERSIONED = /\.v\d+\.json$/; // phase0.v2.json never changes; index.json and traps.json do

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
  './js/srs.js',
  './js/queue.js',
  './js/modes.js',
  './js/match.js',
  './js/traps.js',
  './js/content.js',
  './js/log.js',
  './js/calibration.js',
  './js/catalog.js',
  './js/lesson.js',
  './js/deck.js',
  './js/reply.js',
  './js/check.js',
  './js/listen.js',
  './js/offers.js',
  './js/session.js',
  './js/ui.js',
  './js/screens/home.js',
  './js/screens/onboarding.js',
  './js/screens/settings.js',
  './js/screens/speech-check.js',
  './js/screens/cue-picker.js',
  './js/screens/import-backup.js',
  './js/screens/voice.js',
  './js/screens/widgets.js',
  './js/screens/lesson.js',
  './js/screens/flashcards.js',
  './js/screens/new-items.js',
  './js/screens/pattern.js',
  './js/screens/listening.js',
  './js/screens/reply-practice.js',
  './js/screens/unit-check.js',
  './js/screens/then-now.js',
  './js/screens/offers.js',
  './js/screens/plan-settings.js',
  './icons/icon-180.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(SHELL_CACHE);
    // 'reload' skips the HTTP cache so a new VERSION never precaches stale files.
    await cache.addAll(SHELL.map((url) => new Request(url, { cache: 'reload' })));
  })());
});

self.addEventListener('message', (event) => {
  if (event.data === 'skipWaiting') self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keep = [SHELL_CACHE, CONTENT_CACHE];
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k.startsWith('english-coach-') && !keep.includes(k)).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;
  if (url.pathname.includes('/content/') && !VERSIONED.test(url.pathname)) event.respondWith(networkFirst(request));
  else if (url.pathname.includes('/content/')) event.respondWith(contentFirst(request));
  else event.respondWith(shellFirst(request));
});

async function shellFirst(request) {
  const cache = await caches.open(SHELL_CACHE);
  const hit = await cache.match(request, { ignoreSearch: true });
  if (hit) return hit;
  if (request.mode === 'navigate') {
    const shell = await cache.match('./index.html');
    if (shell) return shell;
  }
  return fetch(request);
}

/** Versioned content files never change, so the cache wins; misses are stored for next time. */
async function contentFirst(request) {
  const cache = await caches.open(CONTENT_CACHE);
  const hit = await cache.match(request);
  if (hit) return hit;
  const response = await fetch(request);
  if (response.ok) cache.put(request, response.clone());
  return response;
}

/** Unversioned content (index.json, traps.json): fresh when online, cached copy offline. */
async function networkFirst(request) {
  const cache = await caches.open(CONTENT_CACHE);
  try {
    const response = await fetch(request);
    if (response.ok) cache.put(request, response.clone());
    return response;
  } catch (e) {
    const hit = await cache.match(request);
    if (hit) return hit;
    throw e;
  }
}
