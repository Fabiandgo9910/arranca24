// CÓDIGO DEL NAVEGADOR (se compila a public/js/app.js)
//   1. Botón de tema claro/oscuro
//   2. Menús desplegables y cabecera con fondo al hacer scroll
//   3. Aviso de cookies + Google Analytics (solo si el visitante acepta)
//   4. Envío del formulario

declare global {
  interface Window {
    dataLayer: unknown[];
  }
}

const $ = <T extends HTMLElement>(selector: string) => document.querySelector<T>(selector)!;

// Guardar y leer datos en el navegador (con try por si el navegador lo bloquea)
const guardado = {
  leer: (clave: string) => {
    try {
      return localStorage.getItem(clave);
    } catch {
      return null;
    }
  },
  escribir: (clave: string, valor: string) => {
    try {
      localStorage.setItem(clave, valor);
    } catch {}
  },
};

// ============ 1. TEMA CLARO / OSCURO ============
$('#boton-tema').onclick = () => {
  const oscuro = document.documentElement.classList.toggle('dark');
  guardado.escribir('tema', oscuro ? 'oscuro' : 'claro');
};

// ============ 2. MENÚS Y CABECERA ============
const menus = () => document.querySelectorAll<HTMLDetailsElement>('.cabecera details[open]');

// Cierra los menús al hacer clic fuera o pulsar Escape
document.addEventListener('click', (e) => {
  menus().forEach((menu) => {
    if (!menu.contains(e.target as Node)) menu.open = false;
  });
});
addEventListener('keydown', (e) => {
  if (e.key === 'Escape') menus().forEach((menu) => (menu.open = false));
});

// La cabecera se queda con fondo difuminado al bajar
const cabecera = $('.cabecera');
const actualizarCabecera = () => cabecera.classList.toggle('con-fondo', scrollY > 8);
actualizarCabecera();
addEventListener('scroll', actualizarCabecera, { passive: true });

// ============ 3. COOKIES Y GOOGLE ANALYTICS ============
const ID_GA = document.body.dataset.ga4 ?? '';
const aviso = $('#aviso-cookies');
let analiticaActiva = false;

// Google exige que esta función use "arguments" (por eso no es una función flecha)
window.dataLayer = window.dataLayer || [];
function gtag(..._args: unknown[]) {
  window.dataLayer.push(arguments);
}

function activarAnalitica() {
  if (analiticaActiva || !ID_GA.startsWith('G-') || ID_GA === 'G-XXXXXXXXXX') return;
  analiticaActiva = true;
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${ID_GA}`;
  document.head.appendChild(script);
  gtag('js', new Date());
  gtag('config', ID_GA, { anonymize_ip: true });
}

// Envía un evento a Google Analytics (si el visitante aceptó las cookies)
const evento = (nombre: string, datos: Record<string, unknown> = {}) => {
  if (analiticaActiva) gtag('event', nombre, datos);
};

function decidirCookies(decision: 'si' | 'no') {
  guardado.escribir('cookies', decision);
  aviso.hidden = true;
  if (decision === 'si') activarAnalitica();
  else if (analiticaActiva) location.reload(); // deja de medir
}

$('#cookies-si').onclick = () => decidirCookies('si');
$('#cookies-no').onclick = () => decidirCookies('no');
$('#cookies-configurar').onclick = () => (aviso.hidden = false);

const decisionGuardada = guardado.leer('cookies');
if (!decisionGuardada) aviso.hidden = false; // primera visita: preguntamos
else if (decisionGuardada === 'si') activarAnalitica();

// Eventos útiles: clics en teléfono y WhatsApp
document.addEventListener('click', (e) => {
  const enlace = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="tel:"], a[href*="wa.me"]');
  if (enlace) evento(enlace.href.startsWith('tel:') ? 'phone_click' : 'whatsapp_click');
});

// ============ 4. FORMULARIO ============
const formulario = $<HTMLFormElement>('#formulario');
const estado = $('#estado-formulario');
let empezadoEn = Date.now(); // para detectar robots (los humanos tardan más de 2,5 s)
let empezado = false;

formulario.addEventListener('focusin', () => {
  if (!empezado) {
    empezado = true;
    empezadoEn = Date.now();
  }
});

formulario.addEventListener('submit', async (e) => {
  e.preventDefault();
  const campos = Object.fromEntries(new FormData(formulario));

  // Hace falta al menos teléfono o correo
  if (!formulario.checkValidity() || (!campos.telefono && !campos.email)) {
    formulario.reportValidity();
    return;
  }

  const boton = formulario.querySelector<HTMLButtonElement>('button[type=submit]')!;
  boton.disabled = true;
  estado.textContent = '…';

  try {
    const respuesta = await fetch('/api/contacto', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...campos,
        acepto: !!campos.acepto,
        idioma: document.documentElement.lang,
        tiempo: Date.now() - empezadoEn,
      }),
    });
    if (!respuesta.ok) throw new Error('error');
    estado.textContent = estado.dataset.ok!;
    formulario.reset();
    evento('generate_lead', { servicio: campos.servicio });
  } catch {
    estado.textContent = estado.dataset.error!;
  } finally {
    boton.disabled = false;
  }
});

export {};
