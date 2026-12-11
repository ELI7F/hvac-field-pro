const CACHE_NAME = 'hvac-field-pro-v12';
const ASSETS = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './data/brand-logos.js',
  './data/error-codes.js',
  './data/error-codes-extra.js',
  './data/error-codes-wave2.js',
  './data/error-codes-wave3.js',
  './data/refrigerants.js',
  './data/sensors.js',
  './data/backup-validator.js',
  './data/calculators.js',
  './manifest.webmanifest',
  './icons/icon.svg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response && response.status === 200) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
