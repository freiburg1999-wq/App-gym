/* App Gym · service worker: hace que la app funcione sin conexión.
   Al publicar una versión nueva, sube el número de VERSION. Tus datos no se tocan:
   viven en IndexedDB, no en esta caché. */
const VERSION = 'v2.0.0';
const CACHE_APP = 'appgym-app-' + VERSION;
const CACHE_FUENTES = 'appgym-fuentes';

const ARCHIVOS = [
  './',
  'index.html',
  'manifest.webmanifest',
  'icon-192.png',
  'icon-512.png',
  'apple-touch-icon.png'
];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE_APP).then(function (c) { return c.addAll(ARCHIVOS); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (claves) {
      return Promise.all(claves.filter(function (k) {
        return k.startsWith('appgym-app-') && k !== CACHE_APP;
      }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('message', function (e) {
  if (e.data === 'actualizar') self.skipWaiting();
});

self.addEventListener('fetch', function (e) {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Fuentes de Google: se guardan la primera vez que hay conexión
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(
      caches.open(CACHE_FUENTES).then(function (c) {
        return c.match(req).then(function (guardada) {
          const red = fetch(req).then(function (resp) {
            if (resp && (resp.ok || resp.type === 'opaque')) c.put(req, resp.clone());
            return resp;
          }).catch(function () { return guardada; });
          return guardada || red;
        });
      })
    );
    return;
  }

  if (url.origin !== self.location.origin) return;

  // Archivos de la app: primero la caché (funciona en el gimnasio sin cobertura)
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then(function (guardada) {
      return guardada || fetch(req).then(function (resp) {
        if (resp && resp.ok) {
          const copia = resp.clone();
          caches.open(CACHE_APP).then(function (c) { c.put(req, copia); });
        }
        return resp;
      }).catch(function () {
        if (req.mode === 'navigate') return caches.match('index.html');
      });
    })
  );
});
