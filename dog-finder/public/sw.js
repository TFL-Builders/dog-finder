const CACHE = "dog-images-v1";
const MAX_IMAGES = 300;

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));

self.addEventListener("fetch", (event) => {
  if (!event.request.url.startsWith("https://images.dog.ceo/")) return;
  event.respondWith(cacheFirst(event));
});

async function cacheFirst(event) {
  const { url } = event.request;
  const cache = await caches.open(CACHE);
  const cached = await cache.match(url, { ignoreVary: true });
  if (cached) return cached;

  let response;
  try {
    response = await fetch(url, { mode: "cors", credentials: "omit" });
  } catch {
    return fetch(event.request); // show the image even if it can't be cached
  }

  if (response.ok) event.waitUntil(save(cache, url, response.clone()));
  return response;
}

async function save(cache, url, response) {
  await cache.put(url, response);
  const keys = await cache.keys();
  const extra = keys.slice(0, Math.max(0, keys.length - MAX_IMAGES));
  await Promise.all(extra.map((key) => cache.delete(key))); // oldest first
}   