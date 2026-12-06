const CACHE = 'wifoot-202612061500';
const FILES = ['./', 'index.html', 'data.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'privacidade.html', 'fonts/fontes.css', 'fonts/barlow-semi-condensed-4f410b-latin.woff2', 'fonts/barlow-semi-condensed-5a1873-latin-ext.woff2', 'fonts/barlow-semi-condensed-6ce81f-latin.woff2', 'fonts/barlow-semi-condensed-c32eaf-latin-ext.woff2', 'fonts/barlow-semi-condensed-e03f44-latin.woff2', 'fonts/barlow-semi-condensed-fd1d4b-latin-ext.woff2', 'fonts/inter-395290-latin-ext.woff2', 'fonts/inter-567244-latin.woff2'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
// Rede primeiro (pega atualizações); sem internet, usa o que está guardado
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok && new URL(e.request.url).origin === location.origin) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return r;
  }).catch(() => caches.match(e.request).then(r => r || caches.match('index.html'))));
});
