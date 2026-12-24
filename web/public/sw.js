// Julesange service worker: makes the app installable, and keeps every song readable without internet.
// There is no API: everything is the shell and its hashed assets. Bump CACHE when shell files change.
const CACHE = 'julesange-v1';
const SHELL = ['/', '/manifest.webmanifest', '/icons/icon-192.png', '/favicon.svg'];

// The page is cached together with the script and stylesheet it names, so one visit is enough.
async function install() {
  const cache = await caches.open(CACHE);
  await cache.addAll(SHELL);
  const html = await (await cache.match('/')).text();
  await cache.addAll([...html.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g)].map((m) => m[1]));
}

self.addEventListener('install', (event) => {
  event.waitUntil(install().then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

async function keep(key, res) {
  if (res.ok) {
    const copy = res.clone();
    await (await caches.open(CACHE)).put(key, copy);
  }
  return res;
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin || req.method !== 'GET') return;

  // Pages: network first (always the newest app), the saved one when offline. A shared programme
  // (?p=…) is the same page.
  if (req.mode === 'navigate') {
    event.respondWith(fetch(req).then((res) => keep('/', res)).catch(() => caches.match('/')));
    return;
  }

  // Hashed build assets never change; icons and manifest rarely do: cache first.
  event.respondWith(caches.match(req).then((hit) => hit ?? fetch(req).then((res) => keep(req, res))));
});
