/* App Gym · service worker: hace que la app funcione sin conexión.
   Al publicar una versión nueva, sube el número de VERSION. Tus datos no se tocan:
   viven en IndexedDB, no en esta caché. */
const VERSION = 'v2.7.0';
const CACHE_APP = 'appgym-app-' + VERSION;
const CACHE_FUENTES = 'appgym-fuentes';

const ARCHIVOS = [
  './',
  'index.html',
  'manifest.webmanifest',
  'icon-192.png',
  'icon-512.png',
  'apple-touch-icon.png',
  'fotos/ab-wheel.jpg',
  'fotos/min/ab-wheel.jpg',
  'fotos/aperturas-polea.jpg',
  'fotos/min/aperturas-polea.jpg',
  'fotos/battle-rope.jpg',
  'fotos/min/battle-rope.jpg',
  'fotos/burpees.jpg',
  'fotos/min/burpees.jpg',
  'fotos/caminata-inclinada.jpg',
  'fotos/min/caminata-inclinada.jpg',
  'fotos/colgarse-activo.jpg',
  'fotos/min/colgarse-activo.jpg',
  'fotos/contractor-pecho.jpg',
  'fotos/min/contractor-pecho.jpg',
  'fotos/crunch-polea.jpg',
  'fotos/min/crunch-polea.jpg',
  'fotos/curl-banda.jpg',
  'fotos/min/curl-banda.jpg',
  'fotos/curl-barra-ez.jpg',
  'fotos/min/curl-barra-ez.jpg',
  'fotos/curl-femoral.jpg',
  'fotos/min/curl-femoral.jpg',
  'fotos/curl-femoral-tumbado.jpg',
  'fotos/min/curl-femoral-tumbado.jpg',
  'fotos/curl-inclinado.jpg',
  'fotos/min/curl-inclinado.jpg',
  'fotos/curl-mancuernas.jpg',
  'fotos/min/curl-mancuernas.jpg',
  'fotos/curl-martillo.jpg',
  'fotos/min/curl-martillo.jpg',
  'fotos/curl-predicador.jpg',
  'fotos/min/curl-predicador.jpg',
  'fotos/dead-bug.jpg',
  'fotos/min/dead-bug.jpg',
  'fotos/dominadas.jpg',
  'fotos/min/dominadas.jpg',
  'fotos/dominadas-asistidas.jpg',
  'fotos/min/dominadas-asistidas.jpg',
  'fotos/dominadas-neutras.jpg',
  'fotos/min/dominadas-neutras.jpg',
  'fotos/dominadas-supinas.jpg',
  'fotos/min/dominadas-supinas.jpg',
  'fotos/elevacion-piernas-colgado.jpg',
  'fotos/min/elevacion-piernas-colgado.jpg',
  'fotos/elevaciones-laterales.jpg',
  'fotos/min/elevaciones-laterales.jpg',
  'fotos/elevaciones-laterales-polea.jpg',
  'fotos/min/elevaciones-laterales-polea.jpg',
  'fotos/extension-cuadriceps.jpg',
  'fotos/min/extension-cuadriceps.jpg',
  'fotos/extension-triceps-cabeza.jpg',
  'fotos/min/extension-triceps-cabeza.jpg',
  'fotos/extension-triceps-polea.jpg',
  'fotos/min/extension-triceps-polea.jpg',
  'fotos/face-pull.jpg',
  'fotos/min/face-pull.jpg',
  'fotos/face-pull-banda.jpg',
  'fotos/min/face-pull-banda.jpg',
  'fotos/farmer-walk.jpg',
  'fotos/min/farmer-walk.jpg',
  'fotos/flexiones.jpg',
  'fotos/min/flexiones.jpg',
  'fotos/flexiones-declinadas.jpg',
  'fotos/min/flexiones-declinadas.jpg',
  'fotos/flexiones-diamante.jpg',
  'fotos/min/flexiones-diamante.jpg',
  'fotos/flexiones-inclinadas.jpg',
  'fotos/min/flexiones-inclinadas.jpg',
  'fotos/fondos-banco.jpg',
  'fotos/min/fondos-banco.jpg',
  'fotos/fondos-negativos.jpg',
  'fotos/min/fondos-negativos.jpg',
  'fotos/fondos-paralelas.jpg',
  'fotos/min/fondos-paralelas.jpg',
  'fotos/gemelos-pie.jpg',
  'fotos/min/gemelos-pie.jpg',
  'fotos/gemelos-sentado.jpg',
  'fotos/min/gemelos-sentado.jpg',
  'fotos/hiit-bici.jpg',
  'fotos/min/hiit-bici.jpg',
  'fotos/hip-thrust.jpg',
  'fotos/min/hip-thrust.jpg',
  'fotos/hollow-hold.jpg',
  'fotos/min/hollow-hold.jpg',
  'fotos/jalon-agarre-estrecho.jpg',
  'fotos/min/jalon-agarre-estrecho.jpg',
  'fotos/jalon-pecho.jpg',
  'fotos/min/jalon-pecho.jpg',
  'fotos/kettlebell-swing.jpg',
  'fotos/min/kettlebell-swing.jpg',
  'fotos/l-sit-rodillas.jpg',
  'fotos/min/l-sit-rodillas.jpg',
  'fotos/mountain-climbers.jpg',
  'fotos/min/mountain-climbers.jpg',
  'fotos/negativas-dominada.jpg',
  'fotos/min/negativas-dominada.jpg',
  'fotos/pajaro-maquina.jpg',
  'fotos/min/pajaro-maquina.jpg',
  'fotos/pallof-press.jpg',
  'fotos/min/pallof-press.jpg',
  'fotos/peso-muerto-rumano.jpg',
  'fotos/min/peso-muerto-rumano.jpg',
  'fotos/peso-muerto-rumano-mancuernas.jpg',
  'fotos/min/peso-muerto-rumano-mancuernas.jpg',
  'fotos/pike-push-up.jpg',
  'fotos/min/pike-push-up.jpg',
  'fotos/plancha.jpg',
  'fotos/min/plancha.jpg',
  'fotos/plancha-lateral.jpg',
  'fotos/min/plancha-lateral.jpg',
  'fotos/prensa.jpg',
  'fotos/min/prensa.jpg',
  'fotos/press-arnold.jpg',
  'fotos/min/press-arnold.jpg',
  'fotos/press-banca-cerrado.jpg',
  'fotos/min/press-banca-cerrado.jpg',
  'fotos/press-banca-mancuernas.jpg',
  'fotos/min/press-banca-mancuernas.jpg',
  'fotos/press-banca-plano.jpg',
  'fotos/min/press-banca-plano.jpg',
  'fotos/press-frances.jpg',
  'fotos/min/press-frances.jpg',
  'fotos/press-inclinado-barra.jpg',
  'fotos/min/press-inclinado-barra.jpg',
  'fotos/press-inclinado-mancuernas.jpg',
  'fotos/min/press-inclinado-mancuernas.jpg',
  'fotos/press-mancuernas-hombro.jpg',
  'fotos/min/press-mancuernas-hombro.jpg',
  'fotos/press-militar.jpg',
  'fotos/min/press-militar.jpg',
  'fotos/press-pecho-maquina.jpg',
  'fotos/min/press-pecho-maquina.jpg',
  'fotos/puente-gluteo-unilateral.jpg',
  'fotos/min/puente-gluteo-unilateral.jpg',
  'fotos/pullover-polea.jpg',
  'fotos/min/pullover-polea.jpg',
  'fotos/remo-australiano.jpg',
  'fotos/min/remo-australiano.jpg',
  'fotos/remo-barra.jpg',
  'fotos/min/remo-barra.jpg',
  'fotos/remo-mancuerna.jpg',
  'fotos/min/remo-mancuerna.jpg',
  'fotos/remo-maquina.jpg',
  'fotos/min/remo-maquina.jpg',
  'fotos/remo-pecho-apoyado.jpg',
  'fotos/min/remo-pecho-apoyado.jpg',
  'fotos/remo-polea.jpg',
  'fotos/min/remo-polea.jpg',
  'fotos/remo-t.jpg',
  'fotos/min/remo-t.jpg',
  'fotos/saltos-cajon.jpg',
  'fotos/min/saltos-cajon.jpg',
  'fotos/sentadilla-bulgara.jpg',
  'fotos/min/sentadilla-bulgara.jpg',
  'fotos/sentadilla-frontal.jpg',
  'fotos/min/sentadilla-frontal.jpg',
  'fotos/sentadilla-goblet.jpg',
  'fotos/min/sentadilla-goblet.jpg',
  'fotos/sentadilla-hack.jpg',
  'fotos/min/sentadilla-hack.jpg',
  'fotos/sentadilla-pistol-asistida.jpg',
  'fotos/min/sentadilla-pistol-asistida.jpg',
  'fotos/sentadilla-salto.jpg',
  'fotos/min/sentadilla-salto.jpg',
  'fotos/sentadilla-trasera.jpg',
  'fotos/min/sentadilla-trasera.jpg',
  'fotos/sprints-cinta.jpg',
  'fotos/min/sprints-cinta.jpg',
  'fotos/step-up.jpg',
  'fotos/min/step-up.jpg',
  'fotos/v-sit.jpg',
  'fotos/min/v-sit.jpg',
  'fotos/zancadas.jpg',
  'fotos/min/zancadas.jpg'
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
