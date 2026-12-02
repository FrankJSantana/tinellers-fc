// js/avisos-push.js — avisos en el móvil (notificaciones push) con Firebase Cloud Messaging.
// Lo carga js/layout.js solo cuando alguien pulsa «Activar avisos».
// Cada móvil que acepta deja una ficha en push/{id} (id aleatorio guardado en el propio móvil).
// Los avisos los envía el script de Google (avisos-correo/Codigo.gs): cierre del fantasy, puntos
// y los avisos que el administrador escribe desde aquí mismo (colección envios).
import { firebaseConfig } from './firebase-config.js';

const V = '10.12.2';
// Clave pública de «Certificados push web» (Firebase → Configuración → Cloud Messaging). No es secreta.
const VAPID = 'BJgETvCEaKtNte2DbuUVvKuelqMeZT1gAG6Fm_2LhFpDLFBIbngyfDA2uHKQ7eHOMYx-52UCacr95ZHkE6PADk8';
const K_ID = 'tinellers_push_id', K_TOKEN = 'tinellers_push_token';
const ENLACES = [
    ['', 'Inicio'], ['fantasy.html', 'Fantasy'], ['partidos.html', 'Partidos'],
    ['noticias.html', 'Noticias'], ['clasificacion.html', 'Clasificación'], ['estadisticas.html', 'Estadísticas']
];

const leer = k => { try { return localStorage.getItem(k); } catch { return null; } };
const escribir = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch { /* sin almacenamiento */ } };
export const activos = () => 'Notification' in window && Notification.permission === 'granted' && !!leer(K_ID);

let fb = null;
async function firebase() {
    if (fb) return fb;
    const [App, A, S, M] = await Promise.all([
        import(`https://www.gstatic.com/firebasejs/${V}/firebase-app.js`),
        import(`https://www.gstatic.com/firebasejs/${V}/firebase-auth.js`),
        import(`https://www.gstatic.com/firebasejs/${V}/firebase-firestore.js`),
        import(`https://www.gstatic.com/firebasejs/${V}/firebase-messaging.js`)
    ]);
    const app = App.getApps().length ? App.getApp() : App.initializeApp(firebaseConfig);
    const auth = A.getAuth(app);
    await auth.authStateReady();
    fb = { app, A, S, M, auth, db: S.getFirestore(app) };
    return fb;
}

const plataforma = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
    ? 'ios' : /android/i.test(navigator.userAgent) ? 'android' : 'ordenador';

async function guardarFicha({ S, db, auth }, token) {
    let id = leer(K_ID);
    if (!id) { id = crypto.randomUUID(); escribir(K_ID, id); }
    await S.setDoc(S.doc(db, 'push', id), {
        token, uid: auth.currentUser?.uid || '', plataforma: plataforma(), actualizado: S.serverTimestamp()
    });
    escribir(K_TOKEN, token);
}

export async function activar() {
    const permiso = await Notification.requestPermission();
    if (permiso !== 'granted') throw Object.assign(new Error('permiso'), { code: permiso });
    const reg = await navigator.serviceWorker.register('sw.js');
    await navigator.serviceWorker.ready;
    const f = await firebase();
    if (!(await f.M.isSupported())) throw Object.assign(new Error('no-soportado'), { code: 'no-soportado' });
    const token = await f.M.getToken(f.M.getMessaging(f.app), { vapidKey: VAPID, serviceWorkerRegistration: reg });
    if (!token) throw new Error('sin token');
    await guardarFicha(f, token);
}

export async function desactivar() {
    const id = leer(K_ID);
    const f = await firebase();
    if (id) await f.S.deleteDoc(f.S.doc(f.db, 'push', id)).catch(() => {});
    try { await f.M.deleteToken(f.M.getMessaging(f.app)); } catch { /* ya no estaba */ }
    escribir(K_ID, null); escribir(K_TOKEN, null);
}

// Al iniciar sesión en el fantasy se apunta la cuenta en la ficha del móvil,
// así el aviso de «te quedan 3 horas» solo llega a quien aún no tiene equipo.
export async function vincular() {
    const token = leer(K_TOKEN);
    if (!token || !activos()) return;
    const f = await firebase();
    await guardarFicha(f, token).catch(() => {});
}

/* ---------- Ventana de avisos ---------- */
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

export async function abrir({ ios, instalada, alCambiar }) {
    let d = document.getElementById('app-avisos');
    if (!d) {
        document.body.insertAdjacentHTML('beforeend', '<dialog class="app-ios app-avisos-dlg" id="app-avisos" aria-labelledby="app-avisos-t"></dialog>');
        d = document.getElementById('app-avisos');
        d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-cerrar]')) d.close(); });
    }
    const pinta = html => { d.innerHTML = `<img src="img/app/tinellers-192.png" alt="" width="72" height="72"><h2 id="app-avisos-t">Avisos de Tinellers</h2>${html}`; };
    const estado = (txt, error = false) => { const p = d.querySelector('[data-estado]'); if (p) { p.textContent = txt; p.classList.toggle('err', error); } };

    // iPhone sin instalar: Apple solo deja recibir avisos desde la app de la pantalla de inicio
    if (!('PushManager' in window) || !('Notification' in window) || !('serviceWorker' in navigator)) {
        pinta(ios && !instalada
            ? `<p>En iPhone los avisos solo funcionan con la app instalada.</p>
               <ol><li>Abre esta web en <b>Safari</b>.</li><li>Pulsa <b>Compartir</b> y elige <b>Añadir a pantalla de inicio</b>.</li><li>Abre la app <b>Tinellers</b> desde tu pantalla de inicio y pulsa aquí otra vez.</li></ol>
               <button type="button" class="btn" data-cerrar>Entendido</button>`
            : `<p>Este navegador no permite avisos. Prueba con Chrome, o en iPhone con la app instalada (iOS 16.4 o posterior).</p>
               <button type="button" class="btn" data-cerrar>Cerrar</button>`);
        d.showModal();
        return;
    }

    const vista = () => {
        const on = activos();
        const bloqueados = Notification.permission === 'denied';
        pinta(`
  <p>${on ? '<b>✓ Avisos activados en este móvil.</b>' : 'Te avisamos cuando cierre el fantasy, cuando estén tus puntos, de la convocatoria y de las noticias del equipo. Nada más.'}</p>
  ${bloqueados && !on ? `<p class="err">Tienes los avisos bloqueados para esta web. Actívalos en ${ios ? '<b>Ajustes → Notificaciones → Tinellers</b>' : 'los ajustes del navegador (el candado junto a la dirección, o mantén pulsado el icono de la app → Información → <b>Notificaciones</b>)'} y vuelve aquí.</p>` : ''}
  <p class="app-avisos-estado" data-estado role="status"></p>
  <div class="app-avisos-acciones">
    ${on ? '<button type="button" class="btn btn--navy" data-off>Desactivar</button>' : '<button type="button" class="btn" data-on>Activar avisos</button>'}
    <button type="button" class="btn-txt" data-cerrar>Cerrar</button>
  </div>
  <div data-admin></div>`);
        d.querySelector('[data-on]')?.addEventListener('click', async e => {
            e.target.disabled = true; estado('Activando…');
            try { await activar(); vista(); estado('Listo. Te llegará un aviso cuando haya algo.'); }
            catch (err) {
                e.target.disabled = false;
                estado(err.code === 'denied' ? 'Has dicho que no. Si cambias de idea, actívalos en los ajustes del móvil.'
                    : err.code === 'default' ? 'No se han activado. Vuelve a pulsar y elige «Permitir».'
                    : 'No se han podido activar. Comprueba la conexión e inténtalo otra vez.', true);
                console.warn('[avisos]', err);
            }
            alCambiar?.();
        });
        d.querySelector('[data-off]')?.addEventListener('click', async e => {
            e.target.disabled = true; estado('Desactivando…');
            try { await desactivar(); vista(); estado('Avisos desactivados en este móvil.'); }
            catch { e.target.disabled = false; estado('No se ha podido. Inténtalo otra vez.', true); }
            alCambiar?.();
        });
        panelAdmin(d.querySelector('[data-admin]'));
    };
    vista();
    d.showModal();
}

// Solo los administradores (las reglas de Firestore solo les dejan leer «envios»):
// escribir un aviso para todos los móviles apuntados.
async function panelAdmin(caja) {
    let f;
    try {
        f = await firebase();
        if (!f.auth.currentUser) return;
        await f.S.getDocs(f.S.query(f.S.collection(f.db, 'envios'), f.S.limit(1)));
    } catch { return; }   // no es administrador
    if (!caja.isConnected) return;
    caja.innerHTML = `
  <form class="app-avisos-admin">
    <h3>Enviar un aviso a todos</h3>
    <label>Título<input name="titulo" maxlength="60" required placeholder="📋 Ya está la convocatoria"></label>
    <label>Mensaje<textarea name="cuerpo" maxlength="160" rows="3" required placeholder="Domingo 19:00 contra La Trese. Mira quién juega."></textarea></label>
    <label>Al tocarlo abre<select name="url">${ENLACES.map(([v, t]) => `<option value="${v}">${esc(t)}</option>`).join('')}</select></label>
    <button class="btn" type="submit">Enviar aviso</button>
    <p class="app-avisos-estado" data-admin-estado role="status"></p>
  </form>`;
    const form = caja.querySelector('form'), msg = caja.querySelector('[data-admin-estado]');
    form.addEventListener('submit', async e => {
        e.preventDefault();
        const datos = Object.fromEntries(new FormData(form));
        const boton = form.querySelector('button'); boton.disabled = true; msg.textContent = 'Enviando…'; msg.classList.remove('err');
        try {
            await f.S.addDoc(f.S.collection(f.db, 'envios'), {
                titulo: datos.titulo.trim(), cuerpo: datos.cuerpo.trim(), url: datos.url,
                por: f.auth.currentUser.uid, creado: f.S.serverTimestamp()
            });
            form.reset();
            msg.textContent = '✓ En la cola. Llega a todos los móviles en menos de 5 minutos.';
        } catch (err) {
            msg.textContent = 'No se ha podido enviar. Inténtalo otra vez.'; msg.classList.add('err');
            console.warn('[avisos]', err);
        }
        boton.disabled = false;
    });
}
