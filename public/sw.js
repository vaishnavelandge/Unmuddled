// Unmuddled service worker (hand-written, no library).
// - Pages: network first, falling back to the cached copy when offline.
// - Hashed build files (/_next/static) and icons: cache first, they never change.
// - On install and on visits, pre-caches the app shell and the 7 most recent published Drops,
//   including the scripts and styles those pages need, so they open in airplane mode.
const CACHE = "unmuddled-v2";
const SHELL = ["/", "/path/", "/library/", "/you/", "/onboarding/", "/how-drops-are-made/", "/manifest.webmanifest", "/icons/icon-192.png"];
const RECENT = 7;

function londonToday() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/London", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
}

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

async function refreshRecentDrops() {
  const cache = await caches.open(CACHE);
  try {
    const list = await (await fetch("/sw-drops.json", { cache: "no-cache" })).json();
    const today = londonToday();
    const recent = list
      .filter((d) => d.publish_date <= today)
      .sort((a, b) => b.number - a.number)
      .slice(0, RECENT);
    await Promise.all(recent.map((d) => cachePageWithAssets(cache, `/drop/${d.number}/`).catch(() => {})));
  } catch {
    /* offline: keep what we have */
  }
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      await Promise.all(SHELL.map((u) => cachePageWithAssets(cache, u).catch(() => {})));
      await refreshRecentDrops();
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
          // Keep the offline set of recent Drops fresh, at most every 6 hours.
          if (Date.now() - lastRefresh > 6 * 3600 * 1000) {
            lastRefresh = Date.now();
            event.waitUntil(refreshRecentDrops());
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
