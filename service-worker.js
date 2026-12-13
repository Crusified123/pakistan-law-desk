/* Pakistan Law Desk service worker v1.0. Caches the app's own files only. No analytics, no third-party requests. */
const CACHE = 'pld-v1.0.0';
const FILES = [
  './', './index.html', './styles.css', './app.js', './manifest.json',
  './data/statutes.json', './data/checklists.json', './data/sources.json', './data/glossary.json',
  './icons/icon.svg', './icons/icon-192.png', './icons/icon-512.png', './icons/icon-512-maskable.png', './privacy.html'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin) return; // never touch other sites
  if (url.pathname.endsWith('.json')) {
    // Data: network first so corrections reach users, cache as fallback offline.
    e.respondWith(fetch(e.request).then(r => {
      const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r;
    }).catch(() => caches.match(e.request)));
    return;
  }
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request)));
});
