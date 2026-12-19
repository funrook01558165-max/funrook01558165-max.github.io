// J.A.R.V.I.S. — офлайн-режим: страница и иконки сохраняются, чтобы Джарвис открывался даже без интернета.
const CACHE = 'jarvis-v1';
const FILES = ['jarvis-web.html', 'jarvis.webmanifest', 'jarvis-192.png', 'jarvis-512.png', 'jarvis-maskable.png', 'jarvis-180.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('jarvis-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;   // погода, курсы, переводы — всегда из интернета
  if (!FILES.some(f => u.pathname.endsWith('/' + f))) return;
  // Сначала интернет (чтобы обновления приходили сразу), без интернета — сохранённая копия
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const cp = r.clone(); caches.open(CACHE).then(c => c.put(e.request, cp)); } return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true })));
});
