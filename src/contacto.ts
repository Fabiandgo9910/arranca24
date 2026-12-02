// LÓGICA DEL FORMULARIO: valida los datos, los guarda en Supabase y (opcional) avisa por correo con Resend.
// Las claves se leen del archivo .env (ver .env.example)

// ---- Límite de envíos: máximo 5 solicitudes cada 10 minutos por visitante ----
const envios = new Map<string, number[]>();
const MAX_ENVIOS = 5;
const VENTANA_MS = 10 * 60 * 1000;

function demasiadosEnvios(ip: string): boolean {
  const ahora = Date.now();
  const recientes = (envios.get(ip) ?? []).filter((t) => ahora - t < VENTANA_MS);
  if (recientes.length >= MAX_ENVIOS) return true;
  recientes.push(ahora);
  envios.set(ip, recientes);
  return false;
}

// Recorta un texto a un máximo de caracteres (y devuelve '' si no es texto)
const limpiar = (valor: unknown, max: number) => (typeof valor === 'string' ? valor.trim().slice(0, max) : '');

// Evita que un texto del visitante rompa el HTML del correo
const escaparHtml = (t: string) => t.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

/** Devuelve el código HTTP de la respuesta: 200 = todo bien */
export async function procesarContacto(cuerpo: unknown, ip: string): Promise<number> {
  const b = (cuerpo && typeof cuerpo === 'object' ? cuerpo : {}) as Record<string, unknown>;

  // 1) Protección antirrobots
  if (b.website) return 200; // campo trampa relleno: fingimos que todo va bien
  if (!(Number(b.tiempo) > 2500)) return 400; // enviado en menos de 2,5 s: es un robot
  if (demasiadosEnvios(ip)) return 429;

  // 2) Validación
  if (b.acepto !== true) return 400;
  const datos = {
    nombre: limpiar(b.nombre, 100),
    telefono: limpiar(b.telefono, 30),
    email: limpiar(b.email, 150),
    servicio: limpiar(b.servicio, 80),
    mensaje: limpiar(b.mensaje, 1500),
    idioma: limpiar(b.idioma, 5),
  };
  const emailOk = !datos.email || /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(datos.email);
  const telefonoOk = !datos.telefono || /^[+\d\s().-]{6,30}$/.test(datos.telefono);
  if (!datos.nombre || (!datos.telefono && !datos.email) || !emailOk || !telefonoOk) return 400;

  // 3) Guardar en Supabase
  const { SUPABASE_URL, SUPABASE_SERVICE_KEY } = process.env;
  if (!SUPABASE_URL || !SUPABASE_SERVICE_KEY) {
    console.error('Falta SUPABASE_URL o SUPABASE_SERVICE_KEY en el archivo .env: la solicitud no se ha guardado.');
    return 500;
  }
  try {
    const respuesta = await fetch(`${SUPABASE_URL}/rest/v1/solicitudes`, {
      method: 'POST',
      headers: {
        apikey: SUPABASE_SERVICE_KEY,
        Authorization: `Bearer ${SUPABASE_SERVICE_KEY}`,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal',
      },
      body: JSON.stringify(datos),
    });
    if (!respuesta.ok) throw new Error(`Supabase respondió ${respuesta.status}: ${await respuesta.text()}`);
  } catch (error) {
    console.error('No se pudo guardar la solicitud:', error);
    return 500;
  }

  // 4) Aviso por correo (opcional: si falla, la solicitud ya está guardada).
  //    Hay que esperar ("await") a que termine: en Vercel la función se detiene al responder.
  const { RESEND_API_KEY, RESEND_FROM, EMAIL_AVISOS } = process.env;
  if (RESEND_API_KEY && EMAIL_AVISOS) {
    try {
      const respuesta = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from: RESEND_FROM || 'ARRANCA 24 <onboarding@resend.dev>',
          to: EMAIL_AVISOS.split(',').map((e) => e.trim()), // puedes poner varios separados por comas
          reply_to: datos.email || undefined,
          subject: `Nueva solicitud: ${datos.servicio} – ${datos.nombre}`,
          html: `<h2>Nueva solicitud web</h2>
          <p><b>Nombre:</b> ${escaparHtml(datos.nombre)}<br>
          <b>Teléfono:</b> ${escaparHtml(datos.telefono)}<br>
          <b>Email:</b> ${escaparHtml(datos.email)}<br>
          <b>Servicio:</b> ${escaparHtml(datos.servicio)}<br>
          <b>Idioma:</b> ${escaparHtml(datos.idioma)}</p>
          <p>${escaparHtml(datos.mensaje)}</p>`,
        }),
      });
      if (!respuesta.ok) console.error(`Resend respondió ${respuesta.status}: ${await respuesta.text()}`);
    } catch (error) {
      console.error('No se pudo enviar el correo:', error);
    }
  } else {
    console.warn('Correo no enviado: faltan RESEND_API_KEY o EMAIL_AVISOS.');
  }

  return 200;
}