// js/layout.js — cabecera y pie comunes a todas las páginas.
// Se cargan con un <script data-part="header"> y otro <script data-part="footer"> en el sitio donde va cada pieza.
// Para añadir o cambiar un enlace del menú o del pie, se hace aquí y se ve en toda la web.
(function () {
    const script = document.currentScript;
    if (!script) return;
    const part = script.dataset.part;

    // Página actual (sin parámetros ni #): '' o '/' es la portada
    const actual = location.pathname.split('/').pop() || 'index.html';
    const aria = href => (href === actual ? ' aria-current="page"' : '');

    const MENU = [
        ['partidos.html', 'Partidos'],
        ['clasificacion.html', 'Clasificación'],
        ['noticias.html', 'Noticias'],
        ['estadisticas.html', 'Estadísticas'],
        ['jugador.html', 'Jugadores'],
        ['quienes-somos.html', 'Club']
    ];
    const FANTASY = ['fantasy.html', 'Fantasy'];
    const enlace = ([href, texto], clase = '') =>
        `<a${clase ? ` class="${clase}"` : ''} href="${href}"${aria(href)}>${texto}</a>`;

    const CABECERA = `
<a class="sr-only skip" href="#main">Saltar al contenido</a>
<header class="site-head">
  <div class="wrap bar">
    <a class="brand" href="index.html" aria-label="Tinellers FC, inicio"><img src="img/escudo-tinellers-96.webp" alt="" width="96" height="106"><span>Tinellers FC</span></a>
    <nav class="nav" aria-label="Principal">
      ${MENU.map(m => enlace(m)).join('\n      ')}
      ${enlace(FANTASY, 'btn')}
      <div class="cuenta-nav" data-cuenta="nav"></div>
    </nav>
    <button class="menu-btn" id="menu-btn" type="button" aria-label="Abrir menú" aria-controls="mobile-menu" aria-expanded="false"><span></span></button>
  </div>
  <div class="mobile-menu" id="mobile-menu">
    <div class="cuenta-movil" data-cuenta="movil"></div>
    ${enlace(['index.html', 'Inicio'])}
    ${MENU.map(m => enlace(m)).join('\n    ')}
    ${enlace(FANTASY, 'btn')}
    <button class="app-install" type="button" hidden>Instalar la app</button>
    <button class="app-avisos" type="button" hidden>Activar avisos</button>
  </div>
</header>`;

    const PIE = `
<footer class="site-foot">
  <div class="wrap foot-cols">
    <div class="fcol" data-r><p class="fh">Club</p><a href="quienes-somos.html">Quiénes somos</a><a href="jugador.html">Jugadores</a><a href="noticias.html">Noticias</a></div>
    <div class="fcol" data-r><p class="fh">Competición</p><a href="partidos.html">Partidos</a><a href="clasificacion.html">Clasificación</a><a href="partidos.html#resultados">Resultados</a><a href="estadisticas.html">Estadísticas</a></div>
    <div class="fcol" data-r><p class="fh">Comunidad</p><a href="fantasy.html">Fantasy</a><button class="app-install app-install--link" type="button" hidden>Instalar la app</button><button class="app-avisos app-install--link" type="button" hidden>Activar avisos</button></div>
    <div class="fcol" data-r><p class="fh">Dónde jugamos</p><p>Ciudad Lineal, Madrid</p><p>Domingos a las 19:00</p><p>Liga municipal de fútbol 7</p></div>
  </div>
  <div class="wrap foot-mid"><div data-r><img class="" src="img/escudo-tinellers-320.webp" alt="Escudo de Tinellers FC" width="320" height="354"></div><h2 class="foot-motto" data-r>El escudo, la cerveza y el césped</h2></div>
  <div class="wrap foot-mark">
    <p class="mark" aria-hidden="true" data-r>Tinellers FC</p>
    <div class="legal"><p>© 2026 Tinellers FC. Web creada por Franklin Jiménez Santana.</p><a href="privacidad.html">Privacidad</a> · <a href="#top">Volver arriba</a></div>
  </div>
</footer>`;

    // Se inserta justo donde está el script, de forma síncrona: no hay saltos de diseño al cargar.
    script.insertAdjacentHTML('beforebegin', part === 'footer' ? PIE : CABECERA);

    /* ---------- App instalable (PWA) ---------- */
    // Solo una vez por página (la parte de la cabecera)
    if (part === 'footer') { window.__tinellersMostrarInstalar?.(); return; }
    if ('serviceWorker' in navigator) {
        addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
    }
    const instalada = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
    const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    let aviso = null;   // el evento de Android/Chrome para lanzar la instalación
    addEventListener('beforeinstallprompt', e => { e.preventDefault(); aviso = e; mostrarInstalar(); });
    addEventListener('appinstalled', () => { aviso = null; mostrarInstalar(); });

    function mostrarInstalar() {
        const ver = !instalada() && (aviso || ios);
        document.querySelectorAll('.app-install').forEach(b => { b.hidden = !ver; });
        mostrarAvisos();
    }

    /* ---------- Avisos en el móvil (js/avisos-push.js se carga al pulsar) ---------- */
    const pushOk = 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
    const avisosOn = () => { try { return pushOk && Notification.permission === 'granted' && !!localStorage.getItem('tinellers_push_id'); } catch { return false; } };
    function mostrarAvisos() {
        const ver = pushOk || ios;   // en iPhone sin instalar, el botón explica cómo instalar
        const on = avisosOn();
        document.querySelectorAll('.app-avisos').forEach(b => {
            b.hidden = !ver;
            b.classList.toggle('is-on', on);
            b.textContent = on ? 'Avisos activados' : 'Activar avisos';
        });
    }
    document.addEventListener('click', async e => {
        if (!e.target.closest('.app-avisos')) return;
        try {
            const m = await import('./avisos-push.js?v=20261202c');
            m.abrir({ ios, instalada: instalada(), alCambiar: mostrarAvisos });
        } catch (err) { console.warn('[avisos]', err); }
    });
    window.__tinellersMostrarInstalar = mostrarInstalar;

    function instruccionesIOS() {
        let d = document.getElementById('app-ios');
        if (!d) {
            document.body.insertAdjacentHTML('beforeend', `
<dialog class="app-ios" id="app-ios" aria-labelledby="app-ios-t">
  <img src="img/app/tinellers-192.png" alt="" width="72" height="72">
  <h2 id="app-ios-t">Instala Tinellers FC</h2>
  <ol>
    <li>Abre esta web en <b>Safari</b>.</li>
    <li>Pulsa <b>Compartir</b> <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M7 8l5-5 5 5M5 12v8h14v-8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg> en la barra de abajo.</li>
    <li>Elige <b>Añadir a pantalla de inicio</b> y pulsa <b>Añadir</b>.</li>
  </ol>
  <button type="button" class="btn" data-cerrar>Entendido</button>
</dialog>`);
            d = document.getElementById('app-ios');
            d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-cerrar]')) d.close(); });
        }
        d.showModal();
    }

    document.addEventListener('click', async e => {
        if (!e.target.closest('.app-install')) return;
        if (aviso) {
            aviso.prompt();
            await aviso.userChoice.catch(() => {});
            aviso = null; mostrarInstalar();
        } else if (ios) instruccionesIOS();
    });
    addEventListener('DOMContentLoaded', mostrarInstalar);

    /* ---------- Cuenta de Google en todas las páginas (js/cuenta.js) ---------- */
    addEventListener('load', () => { import('./cuenta.js?v=20261202c').catch(err => console.warn('[cuenta]', err)); });
})();
