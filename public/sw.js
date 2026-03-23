const CACHE_NAME = "juris-v1";

const CORE_ASSETS = ["/", "/manifest.webmanifest", "/sw.js"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
      .catch(() => {})
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      try {
        await self.clients.claim();
      } catch (_) {}
    })()
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  event.respondWith(
    (async () => {
      const cached = await caches.match(event.request);
      if (cached) return cached;

      try {
        const res = await fetch(event.request);
        const copy = res.clone();
        const cache = await caches.open(CACHE_NAME);
        await cache.put(event.request, copy);
        return res;
      } catch (e) {
        // If offline and not in cache, fallback to home.
        const fallback = await caches.match("/");
        return fallback || Response.error();
      }
    })()
  );
});

