
const NAMA_CACHE = 'kalkulator-naufal-v1';

const asetDisimpan = [
  '/',
  '/index.html',
  '/style.css',
  '/script.js',
  '/manifest.json',
  '/icon.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(NAMA_CACHE)
      .then(cache => cache.addAll(asetDisimpan))
  );

  self.skipWaiting(); 
});

self.addEventListener('activate', event => {

  event.waitUntil(
    caches.keys().then(keys => {
      return Promise.all(
        keys.filter(key => key !== NAMA_CACHE)
          .map(key => caches.delete(key))
      );
    })
  );
  self.clients.claim();
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {

        return response || fetch(event.request);
      })
      .catch(() => {

        return caches.match('/');
      })
  );
});