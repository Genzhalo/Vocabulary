// Офлайн-режим. Спершу пробуємо мережу, щоб оновлення приходили самі,
// а якщо вона повільна або її немає, віддаємо збережену копію.

const CACHE = 'wortschild';
const NETWORK_TIMEOUT = 2500;

const FILES = [
  './',
  'manifest.webmanifest',
  'css/styles.css',
  'js/app.js',
  'js/glossary.js',
  'js/grammar.js',
  'js/grammar-cases.js',
  'js/grammar-basics.js',
  'js/hints.js',
  'js/srs.js',
  'js/store.js',
  'js/texts.js',
  'js/words.js',
  'js/words-a1.js',
  'js/words-a2.js',
  'js/words-b1.js',
  'fonts/sofia-sans-cyrillic.woff2',
  'fonts/sofia-sans-latin.woff2',
  'fonts/sofia-sans-condensed-cyrillic.woff2',
  'fonts/sofia-sans-condensed-latin.woff2',
  'icons/icon-180.png',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png',
];

self.addEventListener('install', (event) => {
  const requests = FILES.map((file) => new Request(file, { cache: 'reload' }));
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(requests)));
  self.skipWaiting();
});

self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;

  const network = fetch(request.url, { cache: 'no-cache' }).then(async (response) => {
    if (response.ok) {
      const cache = await caches.open(CACHE);
      await cache.put(request.url, response.clone());
    }
    return response;
  });
  event.waitUntil(network.catch(() => {}));
  event.respondWith(respond(request, network));
});

async function respond(request, network) {
  const cache = await caches.open(CACHE);
  const cached = await cache.match(request.url, { ignoreSearch: true });
  if (!cached) return network;
  const timeout = new Promise((resolve) => setTimeout(resolve, NETWORK_TIMEOUT));
  const response = await Promise.race([network.catch(() => null), timeout]);
  return response?.ok ? response : cached;
}
