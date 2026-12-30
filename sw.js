
const CACHE = 'vale-pwa-4.0.10';

const ASSETS = [
  './index.html',
  './manifest.webmanifest',
  './icon-180.png',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', e =>
  e.waitUntil(
    caches.open(CACHE).then(c =>
      c.addAll(ASSETS.map(u =>
        new Request(u, {cache: "reload"})
      ))
    )
  )
);

self.addEventListener('activate', e =>
  e.waitUntil(
    caches.keys().then(ks =>
      Promise.all(
        ks.filter(k =>
          k.startsWith('vale-pwa-') && k !== CACHE
        ).map(k => caches.delete(k))
      )
    )
  )
);

self.addEventListener('fetch', e => {
  if (
    e.request.method !== 'GET' ||
    new URL(e.request.url).origin !== self.location.origin
  ) return;

  if (e.request.mode === 'navigate') {
    e.respondWith(
      fetch(e.request).catch(() =>
        caches.match('./index.html')
      )
    );
    return;
  }

  e.respondWith(
    caches.match(e.request).then(r =>
      r || fetch(e.request)
    )
  );
});
