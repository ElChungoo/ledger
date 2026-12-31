// Keeps a copy of the app itself on the device so it opens without internet. Entries are not handled here.
// Change VERSION with every release: that is what makes devices fetch the new files.
const VERSION = 'ledger-11';
const FILES = ['./', 'fonts.css', 'app.css', 'ledger.css', 'config.js', 'manifest.webmanifest', 'js/main.js', 'js/crypto.js', 'js/device.js', 'js/auth.js', 'js/gcal.js', 'js/store.js', 'js/books.js', 'js/times.js', 'js/ledger.js',
  'vendor/firebase.js', 'icons/icon.svg', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png',
  ...['latin', 'latin-ext'].flatMap(l => [400, 500, 600, 700].map(w => `fonts/outfit-${l}-${w}-normal.woff2`))];
self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(VERSION);
  await c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))); // all or nothing, never half a version
  await self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil((async () => {
  // other apps share this web address and keep their own copies, so only Ledger's old ones go
  for (const k of await caches.keys()) if (k.startsWith('ledger-') && k !== VERSION) await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(VERSION);
    return (await c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true })) || fetch(e.request);
  })());
});
