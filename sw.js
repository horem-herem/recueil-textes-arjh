// Keeps the whole booklet on the device so it can be read without a connection.
const V = "arjh-livret-2026-v3-32p";
const FILES = ["./", "index.html", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "pages/001.jpg", "pages/002.jpg", "pages/003.jpg", "pages/004.jpg", "pages/005.jpg", "pages/006.jpg", "pages/007.jpg", "pages/008.jpg", "pages/009.jpg", "pages/010.jpg", "pages/011.jpg", "pages/012.jpg", "pages/013.jpg", "pages/014.jpg", "pages/015.jpg", "pages/016.jpg", "pages/017.jpg", "pages/018.jpg", "pages/019.jpg", "pages/020.jpg", "pages/021.jpg", "pages/022.jpg", "pages/023.jpg", "pages/024.jpg", "pages/025.jpg", "pages/026.jpg", "pages/027.jpg", "pages/028.jpg", "pages/029.jpg", "pages/030.jpg", "pages/031.jpg", "pages/032.jpg"];
self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(V);
    for (let i = 0; i < FILES.length; i += 8){
      await Promise.all(FILES.slice(i, i + 8).map(f => c.match(f).then(r => r || c.add(f))));
      const all = await self.clients.matchAll({includeUncontrolled: true});
      all.forEach(x => x.postMessage({p: Math.min(1, (i + 8) / FILES.length)}));
    }
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== V) await caches.delete(k);
    await self.clients.claim();
    const all = await self.clients.matchAll({includeUncontrolled: true});
    all.forEach(x => x.postMessage({ready: true}));
  })());
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, {ignoreSearch: true}).then(r => r || fetch(e.request).catch(() => caches.match('index.html'))));
});
