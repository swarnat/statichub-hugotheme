// Service Worker für params.offline. Hugo setzt die Seitenliste ein, Aufbau siehe layouts/partials/offline.html.
// Seiten kommen immer zuerst aus dem Netz, damit niemand einen alten Stand liest. Nur ohne Netz gilt der Speicher.
const PAGES = {{ .pages | jsonify | safeJS }};
const REMOVE = {{ .remove }};
const CACHE = 'statichub-1';
const LIMIT = 400;
// Hugo schreibt eine Prüfsumme in diese Namen: Der Inhalt ändert sich nie
const FIXED = /\.[0-9a-f]{64}\.|_hu_?[0-9a-f]{8,}/;

const keep = async (request, response) => {
  if (!response.ok || response.type !== 'basic') return;
  const cache = await caches.open(CACHE);
  await cache.put(request, response);
  const keys = await cache.keys();
  await Promise.all(keys.slice(0, Math.max(0, keys.length - LIMIT)).map((k) => cache.delete(k)));
};
// Eine Seite samt Stilen, Skripten und Schriften. Bilder folgen beim ersten Besuch.
const store = async (url) => {
  const page = await fetch(url, { cache: 'no-cache' });
  const html = await page.clone().text();
  await keep(url, page);
  const files = [...html.matchAll(/(?:href|src)=["']?([^"' >]+\.(?:css|js|woff2|webmanifest))["' >]/g)].map((m) => new URL(m[1], new URL(url, location)))
    .filter((u) => u.origin === location.origin);
  await Promise.all(files.map(async (u) => { if (!await caches.match(u.href)) await keep(u.href, await fetch(u.href)); }));
};

self.addEventListener('install', (e) => {
  self.skipWaiting();
  if (REMOVE) return;
  e.waitUntil((async () => {
    const list = [...PAGES];
    await Promise.all([1, 2, 3, 4].map(async () => { while (list.length) await store(list.shift()).catch(() => {}); }));
  })());
});
self.addEventListener('activate', (e) => e.waitUntil((async () => {
  // Auch Speicher eines früheren Service Workers derselben Adresse
  await Promise.all((await caches.keys()).filter((k) => REMOVE || k !== CACHE).map((k) => caches.delete(k)));
  if (REMOVE) await self.registration.unregister(); else await self.clients.claim();
})()));
self.addEventListener('fetch', (e) => {
  const { request } = e;
  const url = new URL(request.url);
  if (REMOVE || request.method !== 'GET' || url.origin !== location.origin || request.headers.has('range')) return;
  e.respondWith((async () => {
    if (FIXED.test(url.pathname)) {
      const hit = await caches.match(request);
      if (hit) return hit;
    }
    try {
      const response = await fetch(request);
      e.waitUntil(keep(request, response.clone()));
      return response;
    } catch (error) {
      const hit = await caches.match(request, { ignoreSearch: request.mode === 'navigate' });
      if (hit) return hit;
      if (request.mode === 'navigate') { const home = await caches.match(PAGES[0]); if (home) return home; }
      throw error;
    }
  })());
});
