const CACHE_NAME = "media-player-v1";
const APP_FILES = [
  "./",
  "./index.html",
  "./manifest.json",
  "./css/mediaPlayer.css",
  "./js/mediaPlayer.js",
  "./images/SharonLogo.png",
  "./images/icon-192.png",
  "./images/icon-512.png",
];

// Save the app files on the first visit
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_FILES))
  );
});

// Use the saved copy first, so opening the app needs little or no data.
// A fresh copy is fetched in the background for next time.
self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== "GET" || url.origin !== location.origin) return;

  event.respondWith(
    caches.open(CACHE_NAME).then(async (cache) => {
      const saved = await cache.match(event.request);
      const fresh = fetch(event.request).then((response) => {
        if (response.ok) cache.put(event.request, response.clone());
        return response;
      });
      if (saved) {
        event.waitUntil(fresh.catch(() => {}));
        return saved;
      }
      return fresh;
    })
  );
});
