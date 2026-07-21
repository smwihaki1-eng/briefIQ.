/* BriefIQ service worker — offline support without staleness.
   Strategy:
   - navigations + same-origin assets: NETWORK-FIRST, fall back to cache
     (updates always win when online; offline serves the last good copy)
   - Google Fonts: cache-first (immutable files)
   - uncached offline navigation: offline.html */
const V = "briefiq-v37";
const SHELL = [
  "./", "index.html", "offline.html", "support.html", "privacy.html", "terms.html", "manifest.webmanifest",
  "css/studio.css", "css/design-page.css", "css/responsive.css", "css/landing.css",
  "js/backend.js", "js/doodle-trail.js", "js/owner.js", "js/brand-config.js", "js/markets.js",
  "js/intel.js", "js/roles.js", "js/frameworks.js", "js/engine-local.js", "js/inspiration.js",
  "js/prompt-builder.js", "js/ai/connector-openai.js", "js/ai/connector-anthropic.js",
  "js/ai/connector-gemini.js", "js/ai/router.js", "js/agents.js",
  "js/production.js", "js/sparring.js", "js/cultural.js", "js/universal.js", "js/media.js", "js/exporter.js", "js/app.js", "js/founder-lab.js", "js/site-runtime.js", "js/demo.js",
  "icons/icon-192.png", "icons/icon-512.png", "assets/og-image.png"
];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const u = new URL(req.url);
  const isFont = /fonts\.(googleapis|gstatic)\.com/.test(u.host);
  if (isFont) {
    e.respondWith(
      caches.match(req).then(hit => hit || fetch(req).then(res => {
        const copy = res.clone(); caches.open(V).then(c => c.put(req, copy)); return res;
      }))
    );
    return;
  }
  if (u.origin !== location.origin) return;   // let other cross-origin pass through
  e.respondWith(
    fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(V).then(c => c.put(req, copy)); }
      return res;
    }).catch(() =>
      caches.match(req, { ignoreSearch: true }).then(hit =>
        hit || (req.mode === "navigate" ? caches.match("offline.html") : Response.error())
      )
    )
  );
});
