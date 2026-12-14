// Unmuddled service worker (hand-written, no library).
// - Pages: network first, falling back to the cached copy when offline.
// - Hashed build files (/_next/static) and icons: cache first, they never change.
// - On install, and at most every 6 hours after, saves the app shell and every tool and
//   lesson page (with the scripts and styles they need), so the whole directory opens offline.
const CACHE = "unmuddled-v5";
const SHELL = ["/", "/explore/", "/categories/", "/new/", "/learning/", "/manifest.webmanifest", "/icons/icon-192.png"];

async function cachePageWithAssets(cache, url) {
  const res = await fetch(url, { cache: "no-cache" });
  if (!res.ok) return;
  const html = await res.clone().text();
  await cache.put(url, res);
  const assets = new Set();
  for (const m of html.matchAll(/(?:src|href)="(\/_next\/static\/[^"]+)"/g)) assets.add(m[1]);
  await Promise.all(
    [...assets].map(async (a) => {
      if (await cache.match(a)) return;
      try {
        const r = await fetch(a);
        if (r.ok) await cache.put(a, r);
      } catch {}
    }),
  );
}

async function refreshAllPages() {
  const cache = await caches.open(CACHE);
  try {
    const pages = await (await fetch("/sw-pages.json", { cache: "no-cache" })).json();
    await Promise.all([...SHELL, ...pages].map((u) => cachePageWithAssets(cache, u).catch(() => {})));
  } catch {
    /* offline: keep what we have */
  }
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      await refreshAllPages();
      await self.skipWaiting();
    })(),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys()) if (key !== CACHE) await caches.delete(key);
      await self.clients.claim();
    })(),
  );
});

let lastRefresh = 0;

self.addEventListener("fetch", (event) => {
  const req = event.request;
  const url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== self.location.origin) return;

  // Immutable build files and icons: cache first.
  if (url.pathname.startsWith("/_next/static/") || url.pathname.startsWith("/icons/")) {
    event.respondWith(
      caches.match(req).then(
        (hit) =>
          hit ||
          fetch(req).then((res) => {
            if (res.ok) caches.open(CACHE).then((c) => c.put(req, res.clone()));
            return res.clone();
          }),
      ),
    );
    return;
  }

  // Everything else (pages and their data): network first, cache as fallback.
  event.respondWith(
    (async () => {
      try {
        const res = await fetch(req);
        if (res.ok && req.mode === "navigate") {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(url.pathname, copy));
          // Keep the offline copies fresh, at most every 6 hours.
          if (Date.now() - lastRefresh > 6 * 3600 * 1000) {
            lastRefresh = Date.now();
            event.waitUntil(refreshAllPages());
          }
        }
        return res;
      } catch {
        const cached = await caches.match(url.pathname, { ignoreSearch: true });
        if (cached) return cached;
        if (req.mode === "navigate") {
          return (await caches.match("/")) || new Response("You're offline.", { status: 503, headers: { "Content-Type": "text/plain" } });
        }
        return new Response("", { status: 504 });
      }
    })(),
  );
});
