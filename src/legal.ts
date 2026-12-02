// Textos legales (en español). Son una PLANTILLA: revísala con un profesional antes de publicar.
// El contenido es HTML normal. Los datos de la empresa se toman de src/config.ts
import { config } from './config';

export const textosLegales = (): Record<'privacidad' | 'cookies', { titulo: string; cuerpo: string }> => {
  const e = config.empresa;
  return {
    privacidad: {
      titulo: 'Política de privacidad y protección de datos',
      cuerpo: `
<h2>1. Responsable</h2><p>${e.razonSocial}, CIF ${e.cif}, ${e.direccion}. Contacto: <a href="mailto:${e.emailPrivacidad}">${e.emailPrivacidad}</a>.</p>
<h2>2. Datos que tratamos</h2><p>Los del formulario de contacto (nombre, teléfono, correo, servicio y mensaje) y, solo si aceptas las cookies, datos de uso de la web mediante Google Analytics.</p>
<h2>3. Finalidad y base jurídica</h2><p>Atender tu solicitud (art. 6.1.b RGPD, medidas precontractuales) y medir y mejorar la web (art. 6.1.a RGPD, tu consentimiento, que puedes retirar en cualquier momento).</p>
<h2>4. Destinatarios</h2><p>Proveedores que actúan como encargados de tratamiento: Supabase (base de datos), el proveedor de alojamiento de la web, Resend (envío de correo) y Google Analytics (analítica, solo con consentimiento). Pueden implicar transferencias internacionales amparadas por cláusulas contractuales tipo o el Marco de Privacidad de Datos UE-EE. UU.</p>
<h2>5. Conservación</h2><p>Solicitudes: hasta 24 meses desde el último contacto. Datos de analítica: hasta 14 meses.</p>
<h2>6. Derechos</h2><p>Puedes ejercer acceso, rectificación, supresión, oposición, limitación y portabilidad escribiendo a ${e.emailPrivacidad}. Si no estás conforme, puedes reclamar ante la Agencia Española de Protección de Datos (<a href="https://www.aepd.es" rel="noopener">aepd.es</a>).</p>
<h2>7. Seguridad</h2><p>Aplicamos cifrado en tránsito, acceso restringido a la base de datos y medidas antibots y antiabuso.</p>`,
    },
    cookies: {
      titulo: 'Política de cookies',
      cuerpo: `
<p>Una cookie es un pequeño archivo que se guarda en tu dispositivo. Solo usamos cookies de analítica si las aceptas en el aviso. Puedes cambiar tu decisión con «Configurar cookies» en el pie de página.</p>
<table><thead><tr><th>Nombre</th><th>Tipo</th><th>Finalidad</th><th>Duración</th></tr></thead><tbody>
<tr><td>cookies</td><td>Técnica</td><td>Guarda tu decisión sobre cookies</td><td>Hasta que la borres</td></tr>
<tr><td>tema</td><td>Técnica</td><td>Recuerda modo claro u oscuro</td><td>Hasta que la borres</td></tr>
<tr><td>_ga, _ga_*</td><td>Analítica (Google)</td><td>Distingue visitas y mide el uso</td><td>Hasta 14 meses</td></tr></tbody></table>
<p>Más información en la <a href="/privacidad/">política de privacidad</a>.</p>`,
    },
  };
};
