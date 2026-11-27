const CACHE_VERSION = "v1";
const PRECACHE_NAME = `mohdev-precache-${CACHE_VERSION}`;
const RUNTIME_NAME = `mohdev-runtime-${CACHE_VERSION}`;

const PRECACHE_URLS = [
  "/",
  "/projects",
  "/offline",
  "/offline.html",
  "/manifest.webmanifest",
  "/favicon.ico",
  "/favicon-16x16.png",
  "/favicon-32x32.png",
  "/apple-touch-icon.png",
  "/icon-192.png",
  "/icon-512.png",
  "/icon-maskable-192.png",
  "/icon-maskable-512.png",
  "/assets/aistudio/file_0000000092e481f4867877fc2b248ce2_4c988e81.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(PRECACHE_NAME).then(async (cache) => {
      await Promise.allSettled(
        PRECACHE_URLS.map(async (url) => {
          try {
            const response = await fetch(url, { cache: "reload" });
            if (response && response.ok) {
              await cache.put(url, response);
            }
          } catch {
            // Skip failed precache entry without aborting entire install
          }
        })
      );
    })
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const cacheNames = await caches.keys();
      await Promise.all(
        cacheNames
          .filter(
            (name) =>
              name.startsWith("mohdev-") &&
              name !== PRECACHE_NAME &&
              name !== RUNTIME_NAME
          )
          .map((name) => caches.delete(name))
      );
      await self.clients.claim();
    })()
  );
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

function isCacheableStaticAsset(url) {
  return (
    url.pathname.startsWith("/_next/static/") ||
    url.pathname.startsWith("/assets/") ||
    url.pathname.startsWith("/projects/") ||
    /\.(?:woff2?|ttf|otf|png|jpe?g|webp|svg|ico|css|js)$/i.test(url.pathname)
  );
}

self.addEventListener("fetch", (event) => {
  const { request } = event;

  // Never intercept or cache non-GET requests (e.g., POST form submissions)
  if (request.method !== "GET") {
    return;
  }

  const url = new URL(request.url);

  // Only handle http(s) requests
  if (url.protocol !== "http:" && url.protocol !== "https:") {
    return;
  }

  // Never cache API routes or Next.js dev/HMR internal endpoints
  if (
    url.pathname.startsWith("/api/") ||
    url.pathname.includes("webpack-hmr") ||
    url.pathname.includes("on-demand-entries-ping")
  ) {
    return;
  }

  // Handle Google Fonts CDN safely if requested cross-origin
  if (
    url.origin === "https://fonts.googleapis.com" ||
    url.origin === "https://fonts.gstatic.com"
  ) {
    event.respondWith(
      caches.open(RUNTIME_NAME).then(async (cache) => {
        const cached = await cache.match(request);
        if (cached) return cached;
        const response = await fetch(request);
        if (response && response.ok) {
          cache.put(request, response.clone());
        }
        return response;
      })
    );
    return;
  }

  // Ignore all other cross-origin requests
  if (url.origin !== self.location.origin) {
    return;
  }

  // Navigation requests: Network-first with cached fallback -> /offline -> /offline.html
  if (request.mode === "navigate") {
    event.respondWith(
      (async () => {
        try {
          const networkResponse = await fetch(request);
          if (networkResponse && networkResponse.ok) {
            const cache = await caches.open(RUNTIME_NAME);
            cache.put(request, networkResponse.clone());
          }
          return networkResponse;
        } catch {
          const cachedPage =
            (await caches.match(request)) ||
            (await caches.match(url.pathname));
          if (cachedPage) {
            return cachedPage;
          }
          const offlineRoute = await caches.match("/offline");
          if (offlineRoute) {
            return offlineRoute;
          }
          const offlineStatic = await caches.match("/offline.html");
          if (offlineStatic) {
            return offlineStatic;
          }
          return new Response("Offline", {
            status: 503,
            statusText: "Service Unavailable",
            headers: { "Content-Type": "text/plain; charset=utf-8" },
          });
        }
      })()
    );
    return;
  }

  // Immutable Next.js static chunks and local font files: Cache-First
  if (
    url.pathname.startsWith("/_next/static/") ||
    /\.(?:woff2?|ttf|otf)$/i.test(url.pathname)
  ) {
    event.respondWith(
      caches.open(RUNTIME_NAME).then(async (cache) => {
        const cached = await cache.match(request);
        if (cached) return cached;
        const response = await fetch(request);
        if (response && response.ok) {
          cache.put(request, response.clone());
        }
        return response;
      })
    );
    return;
  }

  // Logo, icons, manifest, and project assets: Stale-While-Revalidate
  if (isCacheableStaticAsset(url) || url.pathname === "/manifest.webmanifest") {
    event.respondWith(
      caches.open(RUNTIME_NAME).then(async (cache) => {
        const cached = await cache.match(request);
        const networkPromise = fetch(request)
          .then((response) => {
            if (response && response.ok) {
              cache.put(request, response.clone());
            }
            return response;
          })
          .catch(() => null);

        return cached || (await networkPromise) || Response.error();
      })
    );
  }
});
