// js/cuenta.js — iniciar sesión con Google desde cualquier página (no solo en el fantasy).
// Lo carga js/layout.js cuando la página ya está lista. Usa la misma cuenta de Firebase que el fantasy:
// si entras aquí, en el fantasy ya estás dentro, y al revés.
// En la app instalada, si no has iniciado sesión, al abrirla sale una invitación (como mucho una vez cada 7 días).
import { firebaseConfig } from './firebase-config.js';

const V = '10.12.2';
const K_AHORA_NO = 'tinellers_cuenta_ahora_no';
const SIETE_DIAS = 7 * 24 * 36e5;
const G = '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>';

const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const leer = k => { try { return localStorage.getItem(k); } catch { return null; } };
const escribir = (k, v) => { try { localStorage.setItem(k, v); } catch { /* sin almacenamiento */ } };

const [App, A] = await Promise.all([
    import(`https://www.gstatic.com/firebasejs/${V}/firebase-app.js`),
    import(`https://www.gstatic.com/firebasejs/${V}/firebase-auth.js`)
]);
const app = App.getApps().length ? App.getApp() : App.initializeApp(firebaseConfig);
const auth = A.getAuth(app);

export async function entrar() {
    const proveedor = new A.GoogleAuthProvider();
    proveedor.setCustomParameters({ prompt: 'select_account' });
    try {
        await A.signInWithPopup(auth, proveedor);
    } catch (err) {
        // Si el móvil no deja abrir la ventana de Google, se hace en la misma pantalla
        if (['auth/popup-blocked', 'auth/operation-not-supported-in-this-environment', 'auth/web-storage-unsupported'].includes(err.code)) {
            await A.signInWithRedirect(auth, proveedor);
        } else if (err.code !== 'auth/popup-closed-by-user' && err.code !== 'auth/cancelled-popup-request') throw err;
    }
}
export const salir = () => A.signOut(auth);

/* ---------- Botones del menú ---------- */
function pintar(u) {
    document.querySelectorAll('[data-cuenta]').forEach(caja => {
        const movil = caja.dataset.cuenta === 'movil';
        if (!u) {
            caja.innerHTML = `<button type="button" class="cuenta-entrar${movil ? '' : ' cuenta-entrar--nav'}" data-entrar>${G}<span>Iniciar sesión</span></button>`;
            return;
        }
        const nombre = (u.displayName || 'Mi cuenta').split(' ')[0];
        const foto = u.photoURL ? `<img src="${esc(u.photoURL)}" alt="" width="36" height="36" referrerpolicy="no-referrer">` : `<span class="cuenta-ini">${esc(nombre[0])}</span>`;
        caja.innerHTML = movil
            ? `<div class="cuenta-yo">${foto}<span>Hola, <b>${esc(nombre)}</b></span><button type="button" data-salir>Cerrar sesión</button></div>`
            : `<button type="button" class="cuenta-avatar" data-salir-nav title="${esc(u.displayName || '')} · Cerrar sesión" aria-label="Cuenta de ${esc(nombre)}. Pulsa para cerrar sesión">${foto}</button>`;
    });
}

document.addEventListener('click', async e => {
    const t = e.target.closest('[data-entrar], [data-salir], [data-salir-nav]');
    if (!t) return;
    if (t.matches('[data-entrar]')) {
        t.disabled = true;
        try { await entrar(); cerrarHoja(); }
        catch (err) { console.warn('[cuenta]', err); avisoError(t); }
        t.disabled = false;
    } else if (t.matches('[data-salir]') || confirmarSalida()) {
        await salir().catch(() => {});
    }
});

let pregunta = null;
function confirmarSalida() {
    // en el ordenador, el avatar abre una pequeña confirmación en vez de cerrar sesión directamente
    if (!pregunta) {
        document.body.insertAdjacentHTML('beforeend', `
<dialog class="app-ios cuenta-hoja" id="cuenta-salir"><h2>¿Cerrar sesión?</h2><p>Puedes volver a entrar cuando quieras.</p>
<div class="app-avisos-acciones"><button type="button" class="btn btn--navy" data-salir>Cerrar sesión</button><button type="button" class="btn-txt" data-cerrar>Cancelar</button></div></dialog>`);
        pregunta = document.getElementById('cuenta-salir');
        pregunta.addEventListener('click', ev => { if (ev.target === pregunta || ev.target.closest('[data-cerrar], [data-salir]')) pregunta.close(); });
    }
    pregunta.showModal();
    return false;
}

function avisoError(boton) {
    const caja = boton.closest('dialog') || boton.parentElement;
    let p = caja.querySelector('.cuenta-error');
    if (!p) { p = document.createElement('p'); p.className = 'cuenta-error'; p.setAttribute('role', 'status'); caja.appendChild(p); }
    p.textContent = 'No se ha podido iniciar sesión. Comprueba la conexión e inténtalo otra vez.';
}

/* ---------- Invitación al abrir la app ---------- */
let hoja = null;
function cerrarHoja() { hoja?.open && hoja.close(); }
function invitar() {
    const instalada = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
    if (!instalada) return;
    if (Date.now() - Number(leer(K_AHORA_NO) || 0) < SIETE_DIAS) return;
    if (location.pathname.endsWith('fantasy.html')) return;   // el fantasy ya tiene su propio botón
    document.body.insertAdjacentHTML('beforeend', `
<dialog class="app-ios cuenta-hoja" id="cuenta-hoja" aria-labelledby="cuenta-hoja-t">
  <img src="img/app/tinellers-192.png" alt="" width="72" height="72">
  <h2 id="cuenta-hoja-t">¡Bienvenido a Tinellers!</h2>
  <p>Entra con tu cuenta de Google y tendrás tu equipo del fantasy a mano y los avisos que te tocan, como «te quedan 3 horas» si se te olvida hacer el equipo.</p>
  <div class="app-avisos-acciones">
    <button type="button" class="cuenta-entrar cuenta-entrar--grande" data-entrar>${G}<span>Entrar con Google</span></button>
    <button type="button" class="btn-txt" data-ahora-no>Ahora no</button>
  </div>
</dialog>`);
    hoja = document.getElementById('cuenta-hoja');
    hoja.addEventListener('click', ev => {
        if (ev.target === hoja || ev.target.closest('[data-ahora-no]')) { escribir(K_AHORA_NO, String(Date.now())); hoja.close(); }
    });
    hoja.addEventListener('cancel', () => escribir(K_AHORA_NO, String(Date.now())));
    hoja.showModal();
}

/* ---------- Arranque ---------- */
let primera = true;
A.getRedirectResult(auth).catch(err => console.warn('[cuenta]', err));
A.onAuthStateChanged(auth, u => {
    pintar(u);
    if (u) {
        cerrarHoja();
        // los avisos del móvil saben de quién son (para el de «te quedan 3 horas»)
        if (leer('tinellers_push_id')) import('./avisos-push.js?v=20261202c').then(m => m.vincular()).catch(() => {});
    } else if (primera && !sessionStorage.getItem('tinellers_invitado')) {
        try { sessionStorage.setItem('tinellers_invitado', '1'); } catch { /* sin almacenamiento */ }
        invitar();
    }
    primera = false;
});
