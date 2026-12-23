const CACHE_NAME = "pareja-pwa-v11";
const SHELL_ASSETS = [
  "./",
  "./index.html",
  "./styles.css?v=11",
  "./icons.js?v=11",
  "./feelings-wheel.js?v=11",
  "./books_data.js?v=11",
  "./app.js?v=11",
  "./manifest.json?v=5",
  "./icons/icon-v3-192.png",
  "./icons/icon-v3-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(SHELL_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  const isShell = url.pathname.endsWith("/") ||
    url.pathname.endsWith(".html") ||
    url.pathname.endsWith(".js") ||
    url.pathname.endsWith(".css");

  event.respondWith(
    fetch(isShell ? new Request(req, { cache: "no-cache" }) : req)
      .then((res) => {
        if (res && res.status === 200) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, clone));
        }
        return res;
      })
      .catch(() => caches.match(req).then((c) => c || caches.match("./index.html")))
  );
});
