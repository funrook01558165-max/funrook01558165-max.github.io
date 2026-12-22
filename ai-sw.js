// Джарвис Мини: сохраняет страницу, книгу и движок ИИ, чтобы всё открывалось без интернета.
// Ещё добавляет к странице заголовки изоляции: так движок может думать в несколько потоков (быстрее).
// Сами модели хранит движок (в памяти браузера), их тут нет.
// Имя кэша НЕ начинается с «jarvis-»: страница большого Джарвиса чистит свои кэши с таким началом.
const CACHE = 'aimini-v11';
const OWN = ['ai.html', 'book.js', 'school.js', 'art.js', 'solver.js', 'coder.html', 'coder-kit.js', 'care.js'];
const LIB = ['https://cdn.jsdelivr.net/npm/@wllama/wllama@4.1.0/esm/index.js', 'https://cdn.jsdelivr.net/npm/@wllama/wllama@4.1.0/esm/wasm/wllama.wasm'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => Promise.all([...OWN, ...LIB].map(u => c.add(new Request(u, { mode: u.startsWith('http') ? 'cors' : 'same-origin' })).catch(() => {})))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => (k.startsWith('aimini-') || k.startsWith('jarvis-mini-')) && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
const isolate = r => { if (!r || r.type === 'opaque' || r.status === 0) return r; const h = new Headers(r.headers); h.set('Cross-Origin-Opener-Policy', 'same-origin'); h.set('Cross-Origin-Embedder-Policy', 'credentialless'); h.set('Cross-Origin-Resource-Policy', 'cross-origin'); return new Response(r.body, { status: r.status, statusText: r.statusText, headers: h }); };
// сначала интернет (чтобы обновления приходили), но если он молчит дольше 4 секунд или его нет — сохранённая копия
function netFirst(req, key, wait = 4000) {
  return new Promise(resolve => {
    let done = false; const fromCache = () => caches.open(CACHE).then(c => c.match(key)).then(m => m || null);
    const t = setTimeout(() => fromCache().then(m => { if (m && !done) { done = true; resolve(m); } }), wait);
    fetch(req, { cache: 'no-cache' }).then(r => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put(key, c)); } if (!done) { done = true; clearTimeout(t); resolve(r); } })
      .catch(() => fromCache().then(m => { if (!done) { done = true; clearTimeout(t); resolve(m || Response.error()); } }));
  });
}
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  const name = u.pathname.split('/').pop();
  if (u.origin === location.origin && OWN.includes(name)) {
    e.respondWith(netFirst(e.request, name, name === 'ai.html' && u.searchParams.has('app') ? 15000 : 4000).then(r => name === 'ai.html' || name === 'coder.html' ? isolate(r) : r));
  } else if (u.hostname === 'cdn.jsdelivr.net' && u.pathname.includes('/@wllama/wllama@')) {
    e.respondWith(caches.match(e.request.url).then(m => m || fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request.url, c)); } return r; })));
  }
});
// 🔔 нажали на уведомление «Джарвис ответил» — открываем чат
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(ws => { const w = ws.find(x => /\/ai\.html/.test(x.url)); return w ? w.focus() : self.clients.openWindow('ai.html'); }));
});
