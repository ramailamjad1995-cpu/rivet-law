/* Offline support. The page is fetched fresh when online, so a new deploy shows up on the next
   open. The saved copy is used when offline or when the network takes over 4 seconds. */
const CACHE = 'rivetlaw-v2'; // bump when the manifest, icons or fonts change
const SHELL = ['./', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'];
const FONTS = 'https://fonts.googleapis.com/css2?family=Russo+One&family=Chakra+Petch:wght@500;600;700&display=swap';

async function saveFonts(cache) {
  const res = await fetch(FONTS);
  if (!res.ok) return;
  const css = await res.clone().text();
  await cache.put(FONTS, res);
  await Promise.all([...css.matchAll(/url\((https:\/\/fonts\.gstatic\.com\/[^)]+)\)/g)].map(m => cache.add(m[1]).catch(() => {})));
}
self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(SHELL.map(u => new Request(u, {cache: 'reload'})));
    await saveFonts(cache).catch(() => {}); // the game still runs with fallback fonts
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    // only this game's old caches: other games share this github.io address
    for (const k of await caches.keys()) if (k.startsWith('rivetlaw-') && k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', e => {
  const r = e.request, url = new URL(r.url);
  if (r.method !== 'GET') return;
  if (r.mode === 'navigate') {
    e.respondWith((async () => {
      const cache = await caches.open(CACHE), saved = await cache.match('./');
      const net = fetch(r, {cache: 'no-cache'}).then(res => {
        if (res.ok) e.waitUntil(cache.put('./', res.clone()));
        return res;
      });
      if (!saved) return net;
      const late = new Promise(ok => setTimeout(() => ok(saved), 4000));
      return Promise.race([net.catch(() => saved), late]);
    })());
  } else if (url.origin === location.origin || /^fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    e.respondWith(caches.open(CACHE).then(c => c.match(r.url)).then(hit => hit || fetch(r)));
  }
});
