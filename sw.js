// Service Worker untuk SIMULASI CAT BKN PWA
// Versi v2.4.3 - Offline Support & Caching

const CACHE_NAME = 'cat-bkn-v2.4.3';
const urlsToCache = [
  'index.html',
  'app.js',
  'skb-data.js',
  'env.js',
  'env.example.js',
  'data/sscasn-timeline.json'
];

// Install event - cache required files
self.addEventListener('install', function(event) {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(function(cache) {
        return cache.addAll(urlsToCache);
      })
  );
});

// Fetch event - serve from cache or network
self.addEventListener('fetch', function(event) {
  event.respondWith(
    caches.match(event.request)
      .then(function(response) {
        // Return cached response or fetch from network
        return response || fetch(event.request);
      })
      .catch(function() {
        // Fallback for offline mode
        return caches.match('index.html');
      })
  );
});

// Activate event - clean up old caches
self.addEventListener('activate', function(event) {
  event.waitUntil(
    caches.keys().then(function(cacheNames) {
      return Promise.all(
        cacheNames.map(function(cacheName) {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});