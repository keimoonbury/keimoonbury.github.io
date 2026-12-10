const IMAGE_CACHE_NAME = 'shigakkai-images-v1';
const IMAGE_CACHE_TTL_SECONDS = 24 * 60 * 60;
const IMAGE_CACHE_TTL_MS = IMAGE_CACHE_TTL_SECONDS * 1000;

self.addEventListener('install', function(event) {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', function(event) {
  event.waitUntil(
    caches.keys().then(function(cacheNames) {
      return Promise.all(
        cacheNames
          .filter(function(cacheName) {
            return cacheName.indexOf('shigakkai-images-') === 0 &&
              cacheName !== IMAGE_CACHE_NAME;
          })
          .map(function(cacheName) {
            return caches.delete(cacheName);
          })
      );
    }).then(function() {
      return self.clients.claim();
    })
  );
});

self.addEventListener('fetch', function(event) {
  var request = event.request;
  if (request.method !== 'GET') return;

  var url = new URL(request.url);
  var isImageRequest = request.destination === 'image' ||
    /\.(avif|bmp|gif|jpe?g|png|svg|webp)$/i.test(url.pathname);

  if (!isImageRequest || url.origin !== self.location.origin) return;

  event.respondWith(
    caches.open(IMAGE_CACHE_NAME).then(function(cache) {
      return cache.match(request).then(function(cachedResponse) {
        if (cachedResponse) {
          var cachedAt = Number(cachedResponse.headers.get('X-Image-Cached-At'));
          if (cachedAt && Date.now() - cachedAt < IMAGE_CACHE_TTL_MS) {
            return cachedResponse;
          }
        }

        return fetch(request).then(async function(networkResponse) {
          if (networkResponse.ok) {
            var responseHeaders = new Headers(networkResponse.headers);
            responseHeaders.set('X-Image-Cached-At', String(Date.now()));

            var body = await networkResponse.clone().arrayBuffer();
            var cacheResponse = new Response(body, {
              status: networkResponse.status,
              statusText: networkResponse.statusText,
              headers: responseHeaders
            });
            await cache.put(request, cacheResponse);
          }
          return networkResponse;
        }).catch(function() {
          return cachedResponse || Response.error();
        });
      });
    })
  );
});
