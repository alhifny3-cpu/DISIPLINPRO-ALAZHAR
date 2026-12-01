self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open('abdnet-v1').then((cache) => {
      return cache.addAll([
        '/abdussalam-smpalazhar/',
        '/abdussalam-smpalazhar/index.html'
      ]);
    })
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.url.includes('script.google.com')) {
    e.respondWith(fetch(e.request));
    return;
  }
  e.respondWith(
    caches.match(e.request).then((response) => {
      return response || fetch(e.request);
    })
  );
});
