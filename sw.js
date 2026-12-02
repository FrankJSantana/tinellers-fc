// sw.js — hace que la web se pueda instalar como app y cargue rápido (también con poca cobertura).
// Páginas, scripts y estilos: primero la red (siempre lo último) y, si no hay conexión, la copia guardada.
// Imágenes y fuentes: la copia guardada al instante y se actualiza por detrás.
// Firebase y cualquier otro dominio no se tocan.
// Al cambiar algo importante de esta lógica, sube VERSION para borrar las copias viejas.
const VERSION = 'tinellers-v1';
const ESENCIALES = ['./', 'index.html', 'style.css', 'js/layout.js', 'img/escudo-tinellers-96.webp', 'img/escudo-tinellers-320.webp', 'manifest.webmanifest'];

self.addEventListener('install', e => {
    e.waitUntil(caches.open(VERSION).then(c => c.addAll(ESENCIALES)).catch(() => {}));
    self.skipWaiting();
});

self.addEventListener('activate', e => {
    e.waitUntil(caches.keys()
        .then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k))))
        .then(() => self.clients.claim()));
});

const guardar = (req, res) => {
    if (res && res.ok && res.type === 'basic') {
        const copia = res.clone();   // se clona ya, antes de que el navegador lea la respuesta
        caches.open(VERSION).then(c => c.put(req, copia));
    }
    return res;
};

self.addEventListener('fetch', e => {
    const req = e.request;
    if (req.method !== 'GET') return;
    const url = new URL(req.url);
    if (url.origin !== location.origin) return;

    const estatico = /\.(webp|png|jpe?g|svg|gif|woff2?)$/i.test(url.pathname);
    if (estatico) {
        e.respondWith(caches.match(req).then(enCache => {
            const red = fetch(req).then(r => guardar(req, r)).catch(() => enCache);
            return enCache || red;
        }));
        return;
    }
    e.respondWith(
        fetch(req).then(r => guardar(req, r))
            .catch(() => caches.match(req, { ignoreSearch: req.mode === 'navigate' })
                .then(r => r || (req.mode === 'navigate' ? caches.match('index.html') : undefined)))
    );
});

/* ---------- Avisos en el móvil (Firebase Cloud Messaging) ---------- */
// El script de Google manda { data: { titulo, cuerpo, url, tag } } y aquí se enseña el aviso.
self.addEventListener('push', e => {
    let p = {};
    try { p = e.data ? e.data.json() : {}; } catch { p = { data: { cuerpo: e.data && e.data.text() } }; }
    const d = p.data || {}, n = p.notification || {};
    e.waitUntil(self.registration.showNotification(d.titulo || n.title || 'Tinellers FC', {
        body: d.cuerpo || n.body || '',
        icon: 'img/app/tinellers-192.png',
        badge: 'img/app/badge-96.png',
        tag: d.tag || undefined,
        data: { url: d.url || './' }
    }));
});

self.addEventListener('notificationclick', e => {
    e.notification.close();
    const destino = new URL(e.notification.data?.url || './', self.registration.scope).href;
    e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(ventanas => {
        const abierta = ventanas.find(v => v.url.startsWith(self.registration.scope));
        if (abierta) return abierta.navigate(destino).then(v => (v || abierta).focus()).catch(() => abierta.focus());
        return self.clients.openWindow(destino);
    }));
});
