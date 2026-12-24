
const CACHE_NAME = "rehearsal-reader-v6";
const HOME = new URL("./", self.registration.scope).href;

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.add(
        new Request(HOME, { cache: "reload" })
      ))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys
          .filter(key =>
            key.startsWith("rehearsal-reader-") &&
            key !== CACHE_NAME
          )
          .map(key => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  if (event.request.mode !== "navigate") return;

  event.respondWith(
    fetch(event.request)
      .then(response => {
        if (!response.ok) {
          throw new Error("Network unavailable");
        }
        return response;
      })
      .catch(() =>
        caches.open(CACHE_NAME)
          .then(cache => cache.match(HOME))
      )
  );
});

