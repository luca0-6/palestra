/* Copia dell'app sul telefono, per usarla senza rete. A ogni modifica dei file va cambiata VERSIONE. */
const VERSIONE = 'palestra-13';
const FILE = ['./', 'app.css', 'app.js', 'dati.js', 'esercizi.js', 'fitness.js', 'media.js', 'ponte.js', 'manifest.webmanifest',
  'font/barlow-latin-400-normal.woff2', 'font/barlow-latin-500-normal.woff2', 'font/barlow-latin-600-normal.woff2',
  'font/barlow-condensed-latin-600-normal.woff2', 'font/barlow-condensed-latin-700-normal.woff2',
  'icone/apple-180.png', 'icone/icona-192.png', 'icone/icona-512.png'];

self.addEventListener('install', e => e.waitUntil(caches.open(VERSIONE).then(c => c.addAll(FILE.map(f => new Request(f, { cache: 'reload' }))))));
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(k => Promise.all(k.filter(x => x.startsWith('palestra-') && x !== VERSIONE).map(x => caches.delete(x))))
  .then(() => self.clients.claim())));
self.addEventListener('message', e => { if (e.data === 'aggiorna') self.skipWaiting(); });

/* Video e foto: si salvano la prima volta che si aprono e restano anche quando cambia VERSIONE.
   Safari chiede i video a pezzi (Range) e vuole una risposta 206, quindi il pezzo si ritaglia dalla copia intera. */
const MEDIA = 'media-palestra';
async function daMedia(req) {
  const c = await caches.open(MEDIA), url = req.url;
  let r = await c.match(url);
  if (!r) {
    r = await fetch(url); if (r.status !== 200) return r;
    const copia = r.clone();
    try {
      for (const k of await c.keys()) if (k.url !== url && new URL(k.url).pathname === new URL(url).pathname) await c.delete(k);
      await c.put(url, copia);
    } catch (_) { /* spazio finito: si guarda lo stesso, senza salvarlo */ }
  }
  const m = /^bytes=(\d*)-(\d*)$/.exec(req.headers.get('range') || ''); if (!m || (!m[1] && !m[2])) return r;
  const b = await r.blob(), n = b.size, da = m[1] ? +m[1] : Math.max(0, n - m[2]), a = m[1] && m[2] ? Math.min(+m[2], n - 1) : n - 1;
  if (da > a) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${n}` } });
  return new Response(b.slice(da, a + 1), { status: 206, headers: { 'Content-Type': r.headers.get('Content-Type') || 'video/mp4', 'Content-Length': a - da + 1, 'Content-Range': `bytes ${da}-${a}/${n}`, 'Accept-Ranges': 'bytes' } });
}
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  if (new URL(e.request.url).pathname.includes('/media/')) return e.respondWith(daMedia(e.request));
  const pagina = e.request.mode === 'navigate';
  e.respondWith(caches.open(VERSIONE).then(c => c.match(pagina ? './' : e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
