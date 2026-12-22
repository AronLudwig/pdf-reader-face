// Face Reader service worker: works offline after the first visit.
// Bump VERSION when you upload a new index.html so phones pick it up.
const VERSION = 'face-reader-v7';
const SHELL = ['./', './index.html', './en.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png'];
const LIBS = ['cdn.jsdelivr.net', 'storage.googleapis.com']; // pdf.js, pdf-lib, MediaPipe + face model (versioned URLs)

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION && k !== 'face-reader-libs').map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (LIBS.includes(url.hostname)) {
    // Libraries never change at a given URL: cache first.
    e.respondWith(caches.open('face-reader-libs').then(async c => {
      const hit = await c.match(req); if (hit) return hit;
      const res = await fetch(req); if (res.ok) c.put(req, res.clone()); return res;
    }));
  } else if (url.origin === location.origin) {
    // App files: network first so updates show up, cache when offline.
    e.respondWith(fetch(req).then(res => { if (res.ok) caches.open(VERSION).then(c => c.put(req, res.clone())); return res; })
      .catch(() => caches.match(req).then(r => r || caches.match('./index.html'))));
  }
});
