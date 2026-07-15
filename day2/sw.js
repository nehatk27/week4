const CACHE_NAME = "offline-v1";

const ASSETS_TO_CACHE = [
  "/day2/offline-caching.html",
  "/day2/main.js",
  "/day2/sw.js",
];

// ======= install event ===

self.addEventListener("install", (event) => {
  console.log("Service Worker is installing...");

  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log("Cache opened , Downloading assets into vault...");
      return cache.addAll(ASSETS_TO_CACHE);
    }),
  );
});

// ======= fetch event =====
self.addEventListener("fetch", (event) => {
  const requestUrl = new URL(event.request.url);

  if (requestUrl.pathname.includes("/api/")) {
    //network first
    event.respondWith(
      fetch(event.request)
        .then(async (networkResponse) => {
          if (!networkResponse || networkResponse.status !== 200) {
            return networkResponse;
          }
          const cache = await caches.open(CACHE_NAME);
          cache.put(event.request, networkResponse.clone());
          return networkResponse;
        })
        .catch(() => {
          // If network fails (offline), pull last saved data from  cache
          return caches.match(event.request);
        }),
    );
  } else {
    //cache first
    event.respondWith(
      caches.match(event.request).then((cachedResponse) => {
        // If its in the cache, return it immediately. Otherwise, fetch  from the network
        return cachedResponse || fetch(event.request);
      }),
    );
  }
});

// ======= activate event =====

self.addEventListener("activate", (event) => {
  console.log("Service worker activating..");

  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cache) => {
          if (cache !== CACHE_NAME) {
            console.log("Clearing old, stale cache:", cache);
            return caches.delete(cache);
          }
        }),
      );
    }),
  );
  return self.clients.claim();
});
