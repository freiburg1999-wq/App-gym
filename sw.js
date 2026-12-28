/* App Gym · service worker: hace que la app funcione sin conexión.
   Al publicar una versión nueva, sube el número de VERSION. Tus datos no se tocan:
   viven en IndexedDB, no en esta caché. */
const VERSION = 'v2.8.0';
const CACHE_APP = 'appgym-app-' + VERSION;
const CACHE_FUENTES = 'appgym-fuentes';
// Fotos de técnica: caché propia que NO se borra al actualizar (solo se descargan las que cambian)
const CACHE_FOTOS = 'appgym-fotos';

const ARCHIVOS = [
  './',
  'index.html',
  'manifest.webmanifest',
  'icon-192.png',
  'icon-512.png',
  'apple-touch-icon.png'
];

// Lista de fotos con su huella (la genera scripts/preparar_fotos.py)
const FOTOS = [
  'fotos/ab-wheel.jpg?v=68f3158e260e',
  'fotos/min/ab-wheel.jpg?v=68f3158e260e',
  'fotos/aperturas-polea.jpg?v=a7c77af8bc80',
  'fotos/min/aperturas-polea.jpg?v=a7c77af8bc80',
  'fotos/battle-rope.jpg?v=91f7a4d44302',
  'fotos/min/battle-rope.jpg?v=91f7a4d44302',
  'fotos/burpees.jpg?v=2c54dbaa0943',
  'fotos/min/burpees.jpg?v=2c54dbaa0943',
  'fotos/caminata-inclinada.jpg?v=950abe21cf45',
  'fotos/min/caminata-inclinada.jpg?v=950abe21cf45',
  'fotos/colgarse-activo.jpg?v=e9dc46c4396b',
  'fotos/min/colgarse-activo.jpg?v=e9dc46c4396b',
  'fotos/contractor-pecho.jpg?v=c64f46f5f365',
  'fotos/min/contractor-pecho.jpg?v=c64f46f5f365',
  'fotos/crunch-polea.jpg?v=141750d0e613',
  'fotos/min/crunch-polea.jpg?v=141750d0e613',
  'fotos/curl-banda.jpg?v=713faba40f31',
  'fotos/min/curl-banda.jpg?v=713faba40f31',
  'fotos/curl-barra-ez.jpg?v=bb8aa8612b65',
  'fotos/min/curl-barra-ez.jpg?v=bb8aa8612b65',
  'fotos/curl-femoral.jpg?v=587bbeca2ef6',
  'fotos/min/curl-femoral.jpg?v=587bbeca2ef6',
  'fotos/curl-femoral-tumbado.jpg?v=608aabb812b3',
  'fotos/min/curl-femoral-tumbado.jpg?v=608aabb812b3',
  'fotos/curl-inclinado.jpg?v=f32a7112a18d',
  'fotos/min/curl-inclinado.jpg?v=f32a7112a18d',
  'fotos/curl-mancuernas.jpg?v=dcc0d9e2a684',
  'fotos/min/curl-mancuernas.jpg?v=dcc0d9e2a684',
  'fotos/curl-martillo.jpg?v=796d0f8c2f22',
  'fotos/min/curl-martillo.jpg?v=796d0f8c2f22',
  'fotos/curl-predicador.jpg?v=28da9b5a27b6',
  'fotos/min/curl-predicador.jpg?v=28da9b5a27b6',
  'fotos/dead-bug.jpg?v=7b0410747a23',
  'fotos/min/dead-bug.jpg?v=7b0410747a23',
  'fotos/dominadas.jpg?v=66c1a6af917c',
  'fotos/min/dominadas.jpg?v=66c1a6af917c',
  'fotos/dominadas-asistidas.jpg?v=cce8cc8c5a4b',
  'fotos/min/dominadas-asistidas.jpg?v=cce8cc8c5a4b',
  'fotos/dominadas-neutras.jpg?v=cc3941303705',
  'fotos/min/dominadas-neutras.jpg?v=cc3941303705',
  'fotos/dominadas-supinas.jpg?v=e99947d5ff3a',
  'fotos/min/dominadas-supinas.jpg?v=e99947d5ff3a',
  'fotos/elevacion-piernas-colgado.jpg?v=685390aa8bee',
  'fotos/min/elevacion-piernas-colgado.jpg?v=685390aa8bee',
  'fotos/elevaciones-laterales.jpg?v=0d2f65347b3d',
  'fotos/min/elevaciones-laterales.jpg?v=0d2f65347b3d',
  'fotos/elevaciones-laterales-polea.jpg?v=53d0ca292de8',
  'fotos/min/elevaciones-laterales-polea.jpg?v=53d0ca292de8',
  'fotos/extension-cuadriceps.jpg?v=537869bc6864',
  'fotos/min/extension-cuadriceps.jpg?v=537869bc6864',
  'fotos/extension-triceps-cabeza.jpg?v=edf8e2a5425c',
  'fotos/min/extension-triceps-cabeza.jpg?v=edf8e2a5425c',
  'fotos/extension-triceps-polea.jpg?v=783bc31bcae9',
  'fotos/min/extension-triceps-polea.jpg?v=783bc31bcae9',
  'fotos/face-pull.jpg?v=16302a927eb0',
  'fotos/min/face-pull.jpg?v=16302a927eb0',
  'fotos/face-pull-banda.jpg?v=64da5abb777d',
  'fotos/min/face-pull-banda.jpg?v=64da5abb777d',
  'fotos/farmer-walk.jpg?v=bd1acd573064',
  'fotos/min/farmer-walk.jpg?v=bd1acd573064',
  'fotos/flexiones.jpg?v=b06512eae4e8',
  'fotos/min/flexiones.jpg?v=b06512eae4e8',
  'fotos/flexiones-declinadas.jpg?v=9239ea4931ee',
  'fotos/min/flexiones-declinadas.jpg?v=9239ea4931ee',
  'fotos/flexiones-diamante.jpg?v=98d4caf30f66',
  'fotos/min/flexiones-diamante.jpg?v=98d4caf30f66',
  'fotos/flexiones-inclinadas.jpg?v=8df6eefb43b6',
  'fotos/min/flexiones-inclinadas.jpg?v=8df6eefb43b6',
  'fotos/fondos-banco.jpg?v=0aa03e6337ce',
  'fotos/min/fondos-banco.jpg?v=0aa03e6337ce',
  'fotos/fondos-negativos.jpg?v=1a16a73756bd',
  'fotos/min/fondos-negativos.jpg?v=1a16a73756bd',
  'fotos/fondos-paralelas.jpg?v=5288c697acf6',
  'fotos/min/fondos-paralelas.jpg?v=5288c697acf6',
  'fotos/gemelos-pie.jpg?v=1831a0e71a3c',
  'fotos/min/gemelos-pie.jpg?v=1831a0e71a3c',
  'fotos/gemelos-sentado.jpg?v=9ddf5dcfc9cd',
  'fotos/min/gemelos-sentado.jpg?v=9ddf5dcfc9cd',
  'fotos/hiit-bici.jpg?v=3236d3610566',
  'fotos/min/hiit-bici.jpg?v=3236d3610566',
  'fotos/hip-thrust.jpg?v=d7fca2933f4a',
  'fotos/min/hip-thrust.jpg?v=d7fca2933f4a',
  'fotos/hollow-hold.jpg?v=c8190ebb833b',
  'fotos/min/hollow-hold.jpg?v=c8190ebb833b',
  'fotos/jalon-agarre-estrecho.jpg?v=02b0cb42721f',
  'fotos/min/jalon-agarre-estrecho.jpg?v=02b0cb42721f',
  'fotos/jalon-pecho.jpg?v=53bff230c17b',
  'fotos/min/jalon-pecho.jpg?v=53bff230c17b',
  'fotos/kettlebell-swing.jpg?v=aaca9d2a2ec1',
  'fotos/min/kettlebell-swing.jpg?v=aaca9d2a2ec1',
  'fotos/l-sit-rodillas.jpg?v=6106778c06e8',
  'fotos/min/l-sit-rodillas.jpg?v=6106778c06e8',
  'fotos/mountain-climbers.jpg?v=5c225f87ebcf',
  'fotos/min/mountain-climbers.jpg?v=5c225f87ebcf',
  'fotos/negativas-dominada.jpg?v=91184cc16bd1',
  'fotos/min/negativas-dominada.jpg?v=91184cc16bd1',
  'fotos/pajaro-maquina.jpg?v=d332cbd47366',
  'fotos/min/pajaro-maquina.jpg?v=d332cbd47366',
  'fotos/pallof-press.jpg?v=ec7e8ada85e1',
  'fotos/min/pallof-press.jpg?v=ec7e8ada85e1',
  'fotos/peso-muerto-rumano.jpg?v=92dc24ab322b',
  'fotos/min/peso-muerto-rumano.jpg?v=92dc24ab322b',
  'fotos/peso-muerto-rumano-mancuernas.jpg?v=70d736dd969c',
  'fotos/min/peso-muerto-rumano-mancuernas.jpg?v=70d736dd969c',
  'fotos/pike-push-up.jpg?v=74831c00b48a',
  'fotos/min/pike-push-up.jpg?v=74831c00b48a',
  'fotos/plancha.jpg?v=ac08d967b3cb',
  'fotos/min/plancha.jpg?v=ac08d967b3cb',
  'fotos/plancha-lateral.jpg?v=b8b62d72df95',
  'fotos/min/plancha-lateral.jpg?v=b8b62d72df95',
  'fotos/prensa.jpg?v=dba6c1bef479',
  'fotos/min/prensa.jpg?v=dba6c1bef479',
  'fotos/press-arnold.jpg?v=0be91ce78ad9',
  'fotos/min/press-arnold.jpg?v=0be91ce78ad9',
  'fotos/press-banca-cerrado.jpg?v=d0ec17bd4a29',
  'fotos/min/press-banca-cerrado.jpg?v=d0ec17bd4a29',
  'fotos/press-banca-mancuernas.jpg?v=af4612410807',
  'fotos/min/press-banca-mancuernas.jpg?v=af4612410807',
  'fotos/press-banca-plano.jpg?v=e17ccfa119ec',
  'fotos/min/press-banca-plano.jpg?v=e17ccfa119ec',
  'fotos/press-frances.jpg?v=3280579ebbc7',
  'fotos/min/press-frances.jpg?v=3280579ebbc7',
  'fotos/press-inclinado-barra.jpg?v=ae541211f201',
  'fotos/min/press-inclinado-barra.jpg?v=ae541211f201',
  'fotos/press-inclinado-mancuernas.jpg?v=69351aa88624',
  'fotos/min/press-inclinado-mancuernas.jpg?v=69351aa88624',
  'fotos/press-mancuernas-hombro.jpg?v=c3abaee52619',
  'fotos/min/press-mancuernas-hombro.jpg?v=c3abaee52619',
  'fotos/press-militar.jpg?v=f0ac9b04bf2b',
  'fotos/min/press-militar.jpg?v=f0ac9b04bf2b',
  'fotos/press-pecho-maquina.jpg?v=474bda19789b',
  'fotos/min/press-pecho-maquina.jpg?v=474bda19789b',
  'fotos/puente-gluteo-unilateral.jpg?v=6d2f679d4dc6',
  'fotos/min/puente-gluteo-unilateral.jpg?v=6d2f679d4dc6',
  'fotos/pullover-polea.jpg?v=ed491a995f2a',
  'fotos/min/pullover-polea.jpg?v=ed491a995f2a',
  'fotos/remo-australiano.jpg?v=27dd0d4ef80c',
  'fotos/min/remo-australiano.jpg?v=27dd0d4ef80c',
  'fotos/remo-barra.jpg?v=d25dc4a65771',
  'fotos/min/remo-barra.jpg?v=d25dc4a65771',
  'fotos/remo-mancuerna.jpg?v=9675546a1bae',
  'fotos/min/remo-mancuerna.jpg?v=9675546a1bae',
  'fotos/remo-maquina.jpg?v=f3c1a17c003c',
  'fotos/min/remo-maquina.jpg?v=f3c1a17c003c',
  'fotos/remo-pecho-apoyado.jpg?v=fa5b4321402c',
  'fotos/min/remo-pecho-apoyado.jpg?v=fa5b4321402c',
  'fotos/remo-polea.jpg?v=8f23c6e5ef61',
  'fotos/min/remo-polea.jpg?v=8f23c6e5ef61',
  'fotos/remo-t.jpg?v=e1862cc71f2c',
  'fotos/min/remo-t.jpg?v=e1862cc71f2c',
  'fotos/saltos-cajon.jpg?v=974a67ebc4ed',
  'fotos/min/saltos-cajon.jpg?v=974a67ebc4ed',
  'fotos/sentadilla-bulgara.jpg?v=c21527187848',
  'fotos/min/sentadilla-bulgara.jpg?v=c21527187848',
  'fotos/sentadilla-frontal.jpg?v=b63faee1952e',
  'fotos/min/sentadilla-frontal.jpg?v=b63faee1952e',
  'fotos/sentadilla-goblet.jpg?v=c5f77c3b7f62',
  'fotos/min/sentadilla-goblet.jpg?v=c5f77c3b7f62',
  'fotos/sentadilla-hack.jpg?v=8f4a0e188b77',
  'fotos/min/sentadilla-hack.jpg?v=8f4a0e188b77',
  'fotos/sentadilla-pistol-asistida.jpg?v=a3b299e931ca',
  'fotos/min/sentadilla-pistol-asistida.jpg?v=a3b299e931ca',
  'fotos/sentadilla-salto.jpg?v=9e5252c4d005',
  'fotos/min/sentadilla-salto.jpg?v=9e5252c4d005',
  'fotos/sentadilla-trasera.jpg?v=efe19f542bf4',
  'fotos/min/sentadilla-trasera.jpg?v=efe19f542bf4',
  'fotos/sprints-cinta.jpg?v=3abd97ced348',
  'fotos/min/sprints-cinta.jpg?v=3abd97ced348',
  'fotos/step-up.jpg?v=043b60231779',
  'fotos/min/step-up.jpg?v=043b60231779',
  'fotos/v-sit.jpg?v=557eb6dbc4f6',
  'fotos/min/v-sit.jpg?v=557eb6dbc4f6',
  'fotos/zancadas.jpg?v=0bbbf1b378d8',
  'fotos/min/zancadas.jpg?v=0bbbf1b378d8'
];

// Instalación rápida: solo el núcleo de la app (las fotos van aparte). Se activa sola.
self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE_APP).then(function (c) {
      return Promise.all(ARCHIVOS.map(function (u) {
        return fetch(u, { cache: 'reload' }).then(function (r) {
          if (!r.ok) throw new Error('No se pudo descargar ' + u);
          return c.put(u, r);
        });
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

function rutaDe(u) { const x = new URL(u, self.location.href); return x.pathname + x.search; }

// Descarga en segundo plano las fotos que falten (sin bloquear la actualización)
function precargarFotos() {
  return caches.open(CACHE_FOTOS).then(function (c) {
    return c.keys().then(function (ks) {
      const tengo = new Set(ks.map(function (r) { return rutaDe(r.url); }));
      const quiero = new Set(FOTOS.map(rutaDe));
      // Borra versiones antiguas
      ks.forEach(function (r) { if (!quiero.has(rutaDe(r.url))) c.delete(r); });
      const faltan = FOTOS.filter(function (u) { return !tengo.has(rutaDe(u)); });
      let i = 0;
      function siguiente() {
        if (i >= faltan.length) return Promise.resolve();
        const lote = faltan.slice(i, i + 6); i += 6;
        return Promise.all(lote.map(function (u) {
          return fetch(u).then(function (r) { if (r.ok) return c.put(u, r); }).catch(function () {});
        })).then(siguiente);
      }
      return siguiente();
    });
  });
}

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (claves) {
      return Promise.all(claves.filter(function (k) {
        return k.startsWith('appgym-app-') && k !== CACHE_APP;
      }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
  precargarFotos();
});

self.addEventListener('message', function (e) {
  if (e.data === 'actualizar') self.skipWaiting();
  if (e.data === 'fotos') precargarFotos();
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

  // Fotos de técnica: caché propia, por versión (?v=)
  if (url.pathname.indexOf('/fotos/') !== -1) {
    e.respondWith(
      caches.open(CACHE_FOTOS).then(function (c) {
        return c.match(req).then(function (guardada) {
          return guardada || fetch(req).then(function (resp) {
            if (resp && resp.ok) c.put(req, resp.clone());
            return resp;
          });
        });
      })
    );
    return;
  }

  // Archivos de la app: primero la caché (funciona en el gimnasio sin cobertura)
  e.respondWith(
    caches.open(CACHE_APP).then(function (c) {
      return c.match(req, { ignoreSearch: true }).then(function (guardada) {
        return guardada || fetch(req).then(function (resp) {
          if (resp && resp.ok) c.put(req, resp.clone());
          return resp;
        }).catch(function () {
          if (req.mode === 'navigate') return c.match('index.html');
        });
      });
    })
  );
});
