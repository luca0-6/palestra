/* Copia dell'app sul telefono, per usarla senza rete. A ogni modifica dei file va cambiata VERSIONE. */
const VERSIONE = 'palestra-4';
const FILE = ['./', 'app.css', 'app.js', 'dati.js', 'esercizi.js', 'fitness.js', 'ponte.js', 'manifest.webmanifest',
  'font/barlow-latin-400-normal.woff2', 'font/barlow-latin-500-normal.woff2', 'font/barlow-latin-600-normal.woff2',
  'font/barlow-condensed-latin-600-normal.woff2', 'font/barlow-condensed-latin-700-normal.woff2',
  'icone/apple-180.png', 'icone/icona-192.png', 'icone/icona-512.png'];

self.addEventListener('install', e => e.waitUntil(caches.open(VERSIONE).then(c => c.addAll(FILE.map(f => new Request(f, { cache: 'reload' }))))));
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(k => Promise.all(k.filter(x => x.startsWith('palestra-') && x !== VERSIONE).map(x => caches.delete(x))))
  .then(() => self.clients.claim())));
self.addEventListener('message', e => { if (e.data === 'aggiorna') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  const pagina = e.request.mode === 'navigate';
  e.respondWith(caches.open(VERSIONE).then(c => c.match(pagina ? './' : e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
