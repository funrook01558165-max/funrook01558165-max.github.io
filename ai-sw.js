// Джарвис Мини: сохраняет страницу и движок ИИ, чтобы всё открывалось без интернета.
// Ещё добавляет к странице заголовки изоляции: так движок может думать в несколько потоков (быстрее).
// Сами модели хранит движок (в памяти браузера), их тут нет.
const CACHE = 'jarvis-mini-v2';
const CORE = ['ai.html', 'https://cdn.jsdelivr.net/npm/@wllama/wllama@4.1.0/esm/index.js', 'https://cdn.jsdelivr.net/npm/@wllama/wllama@4.1.0/esm/wasm/wllama.wasm'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => Promise.all(CORE.map(u => c.add(new Request(u, { mode: u.startsWith('http') ? 'cors' : 'same-origin' })).catch(() => {})))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('jarvis-mini-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
const isolate = r => { if (!r || r.type === 'opaque' || r.status === 0) return r; const h = new Headers(r.headers); h.set('Cross-Origin-Opener-Policy', 'same-origin'); h.set('Cross-Origin-Embedder-Policy', 'credentialless'); h.set('Cross-Origin-Resource-Policy', 'cross-origin'); return new Response(r.body, { status: r.status, statusText: r.statusText, headers: h }); };
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  const own = u.origin === location.origin && /\/ai\.html$/.test(u.pathname);
  const lib = u.hostname === 'cdn.jsdelivr.net' && u.pathname.includes('/@wllama/wllama@');
  if (own) e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put('ai.html', c)); } return isolate(r); }).catch(() => caches.match('ai.html').then(isolate)));
  else if (lib) e.respondWith(caches.match(e.request.url).then(m => m || fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request.url, c)); } return r; })));
});
