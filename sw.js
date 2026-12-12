/* Guarda la app en el celular para que abra sin internet. Cambie la versión al actualizar archivos. */
const CACHE = 'comandas-mrrich-v1';
const ARCHIVOS = ['./', './index.html', './app.js', './menu.js', './logo.png', './icon-192.png', './icon-512.png',
                  './manifest.webmanifest'];

self.addEventListener('install', e => {
    e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
    e.waitUntil(caches.keys()
        .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
        .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
    if (e.request.method !== 'GET') return;
    e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request)));
});
