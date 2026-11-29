/* Mnemo, versione web: tiene l'app in cache così si apre subito e funziona senza internet.
   Strategia: risponde dalla cache e intanto scarica la versione aggiornata (stale-while-revalidate).
   Se l'app è cambiata, avvisa la pagina, che propone "Aggiorna".
   Solo file di questo sito: GitHub, raw.githubusercontent e gli altri siti non passano di qui.
   I dati dell'utente sono in IndexedDB, non in questa cache. */
const CACHE = 'mnemo-app';
const CORE = ['./', './index.html', './manifest.webmanifest', './icon.png', './icon-512.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

const stamp = (r) => r && (r.headers.get('etag') || r.headers.get('last-modified') || r.headers.get('content-length'));

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  const isPage = req.mode === 'navigate';
  const key = isPage ? new Request('./index.html') : req;

  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(key, { ignoreSearch: true });
    const fresh = fetch(isPage ? './index.html' : req, { cache: 'no-cache' }).then(async (res) => {
      if (res && res.ok) {
        await cache.put(key, res.clone());
        if (isPage && cached && stamp(cached) && stamp(res) && stamp(cached) !== stamp(res)) {
          (await self.clients.matchAll({ type: 'window' })).forEach((c) => c.postMessage('mnemo-updated'));
        }
      }
      return res;
    }).catch(() => null);
    if (cached) { e.waitUntil(fresh); return cached; }
    return (await fresh) || new Response('Mnemo non è raggiungibile e non è ancora in cache. Riprova quando sei online.', { status: 503, headers: { 'content-type': 'text/plain; charset=utf-8' } });
  })());
});
