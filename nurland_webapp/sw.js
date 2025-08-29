self.addEventListener('fetch', (event) => {
  // Эта строка гарантирует, что для любой навигации Service Worker будет возвращать index.html
  if (event.request.mode === 'navigate') {
    event.respondWith(caches.match('index.html'));
    return;
  }

  // Это правило для кэширования всего остального
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open('my-app-cache').then((cache) => {
      return cache.add('/index.html');
    })
  );
});
