const CACHE_NAME = 'labgenie-v30.1';
// web fonts live in their own cache so they survive app updates
const FONT_CACHE = 'labgenie-fonts-v1';

const urlsToCache = [
  './',
  './index.html',
  './manifest.json',
  './css/report.css',
  './css/sop.css',
  './css/sop2.css',
  './css/app.css',
  './css/wide.css',
  './js/sop/boot.js',
  './js/sop/tests.js',
  './js/sop/tests2a.js',
  './js/sop/tests2b.js',
  './js/sop/handling.js',
  './js/sop/methods.js',
  './js/sop/visuals.js',
  './js/sop/guides.js',
  './js/sop/atlas-haem.js',
  './js/sop/bloodbank.js',
  './js/sop/bloodbank2.js',
  './js/sop/microbiology.js',
  './js/sop/learn.js',
  './js/sop/tests3a.js',
  './js/sop/tests3b.js',
  './js/sop/sop.js',
  './js/app/ux.js',
  './js/report/catalog.js',
  './js/report/engine.js',
  './js/report/signature.js',
  './js/report/render.js',
  './js/report/export.js',
  './js/report/ui.js',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png'
];

self.addEventListener('install', event => {
  console.log('Service Worker installing...');
  // Force the waiting service worker to become the active service worker immediately
  self.skipWaiting();
  
  event.waitUntil(
    caches.open(CACHE_NAME)
      // file by file: one missing file must not leave the whole app without an offline copy
      .then(cache => Promise.all(urlsToCache.map(u => cache.add(u).catch(err => console.error('Caching failed: ' + u, err)))))
  );
});

self.addEventListener('activate', event => {
  console.log('Service Worker activating...');
  const whitelist = [CACHE_NAME, FONT_CACHE];
  
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.map(key => {
          if (!whitelist.includes(key)) {
            console.log('Deleting old cache:', key);
            return caches.delete(key);
          }
        })
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  // Only handle GET requests
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);

  // App code (pages, scripts, styles, manifest): network-first so updates
  // always arrive; the cached copy is only used when offline.
  if (url.origin === self.location.origin && (event.request.mode === 'navigate' || /\.(html|js|css|json)$/.test(url.pathname) || url.pathname.endsWith('/'))) {
    event.respondWith(
      fetch(event.request)
        .then(networkRes => {
          if (networkRes && networkRes.status === 200 && networkRes.type === 'basic') {
            const clone = networkRes.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
          }
          return networkRes;
        })
        .catch(() => caches.match(event.request, { ignoreSearch: true })
          .then(r => r || (event.request.mode === 'navigate' ? caches.match('./index.html') : undefined)))
    );
    return;
  }

  // Web fonts (stylesheet and files): cache-first, so reports and e-signatures keep their look offline.
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    event.respondWith(
      caches.open(FONT_CACHE).then(cache => cache.match(event.request).then(hit => hit || fetch(url.href, { mode: 'cors', credentials: 'omit' }).then(res => {
        if (res && res.status === 200) cache.put(event.request, res.clone());
        return res;
      })))
    );
    return;
  }

  // Everything else (icons, images): cache-first.
  event.respondWith(
    caches.match(event.request).then(cachedRes => {
      return cachedRes || fetch(event.request)
        .then(networkRes => {
          // Check if we received a valid response from our own origin
          if (networkRes && networkRes.status === 200 && networkRes.type === 'basic') {
            const clone = networkRes.clone();
            caches.open(CACHE_NAME)
              .then(cache => cache.put(event.request, clone));
          }
          return networkRes;
        })
        .catch(() => {
          // Offline fallback for page navigation
          if (event.request.mode === 'navigate') {
            return caches.match('./index.html');
          }
        });
    })
  );
});
