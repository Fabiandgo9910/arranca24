# ARRANCA 24 — Web con Node.js + TypeScript

Web de una página (portada, por qué elegirnos, servicios, nosotros y contacto) en 5 idiomas, con modo claro/oscuro, aviso de cookies, Google Analytics opcional y formulario que guarda las solicitudes en Supabase y avisa por correo.

**Lo importante:** el HTML se escribe en archivos `.tsx`, con la misma forma que el HTML de toda la vida. Un único servidor Node (`src/servidor.ts`) lo convierte en páginas.

---

## 1. Cómo funciona (en 30 segundos)

```
El navegador pide "/"  →  servidor.ts  →  ejecuta Inicio.tsx  →  devuelve HTML
                                      →  /css, /js, /img...  →  sirve archivos de public/
El formulario envía    →  POST /api/contacto  →  contacto.ts  →  Supabase (+ correo)
```

- Los **estilos** se escriben con clases de [Tailwind](https://tailwindcss.com) dentro del HTML (`class="flex gap-4 text-sm"`).
- Las **animaciones y botones** son TypeScript del navegador (`src/cliente/`), que se compila a `public/js/`.

## 2. Estructura de carpetas

```
.env.example              ← plantilla de claves secretas (se copia a .env)
supabase.sql              ← tabla de la base de datos
package.json              ← comandos y librerías
public/                   ← archivos que se sirven tal cual: img/, fonts/, favicon
  css/ y js/              ← se generan solos con "npm run build" (no se editan)
src/
  config.ts               ← datos del negocio: teléfono, WhatsApp, redes, logos, datos legales
  textos/                 ← todos los textos, un archivo por idioma (es.ts, pt.ts, fr.ts, it.ts, ca.ts)
  legal.ts                ← política de privacidad y de cookies
  estilos.css             ← colores de la marca y componentes propios
  servidor.ts             ← el servidor
  contacto.ts             ← lógica del formulario (validar, guardar, avisar)
  rutas.ts / generar.ts   ← lista de páginas, sitemap.xml, robots.txt y generador de HTML para Vercel
api/contacto.ts           ← el formulario como función de Vercel
  jsx.ts                  ← mini motor que convierte JSX en HTML (no hace falta tocarlo)
  paginas/
    Inicio.tsx            ← portada: aquí se ordenan las secciones
    Legal.tsx             ← privacidad, cookies y página 404
  secciones/              ← una sección por archivo
    Hero.tsx  Porque.tsx  Servicios.tsx  Nosotros.tsx  Contacto.tsx
  componentes/            ← piezas que se repiten
    Layout.tsx  Cabecera.tsx  Pie.tsx  AvisoCookies.tsx  Iconos.tsx  comunes.tsx
  cliente/                ← código que corre en el navegador
    app.ts                ← tema, cookies, Google Analytics, formulario
    animaciones.ts        ← animaciones (GSAP)
```

## 3. Cómo leer los archivos `.tsx` (HTML dentro de TypeScript)

Es HTML con tres diferencias:

```tsx
export const Servicios = ({ t }: { t: Textos }) => (
  <section id="servicios" class="mx-auto max-w-[1200px] px-5">
    <h2>{t.serviciosTitulo}</h2>                 {/* 1. Con { } metes texto o código */}
    <ul>
      {t.servicios.map((s) => (                  {/* 2. .map repite un trozo por cada elemento */}
        <li>{s.titulo}</li>
      ))}
    </ul>
    <Icono nombre="telefono" class="h-5 w-5" />  {/* 3. <Mayúscula /> es un componente propio */}
  </section>
);
```

1. `{ ... }` inserta una variable o texto. Los comentarios van como `{/* ... */}`.
2. `.map(...)` sirve para repetir elementos (la lista de servicios, los idiomas...).
3. Las etiquetas con mayúscula (`<Hero />`, `<Icono />`) son componentes: funciones que devuelven HTML, definidas en otro archivo. Se usa `class` (como en HTML normal).

## 4. Puesta en marcha paso a paso

**Requisitos:** [Node.js](https://nodejs.org) versión **20.12 o superior** (comprueba con `node -v`).

1. **Abre una terminal en la carpeta del proyecto** e instala las librerías:
   ```bash
   npm install
   ```
2. **Crea tu archivo de claves:** copia `.env.example` y renómbralo a `.env`. De momento déjalo como está (se rellena en el punto 5).
3. **Arranca en modo desarrollo:**
   ```bash
   npm run dev
   ```
4. Abre **http://localhost:3000**. Al guardar un archivo, el servidor se reinicia solo; recarga el navegador para ver el cambio.

> Si el formulario da error es normal: aún falta conectar Supabase (punto 5). En la terminal verás el motivo.

### Comandos

| Comando | Qué hace |
|---|---|
| `npm run dev` | Desarrollo: servidor + compilación automática de CSS y JS |
| `npm run build` | Genera CSS, JS y las páginas HTML en `public/` (lo usa Vercel) |
| `npm start` | Arranca el servidor Node en producción (antes hay que ejecutar `build`) |
| `npm run typecheck` | Revisa que no haya errores de TypeScript |

## 5. Supabase: guardar las solicitudes (gratis)

1. Entra en [supabase.com](https://supabase.com) → **New project** (guarda la contraseña que elijas).
2. Menú **SQL Editor** → **New query** → pega el contenido de `supabase.sql` → **Run**.
3. Menú **Project Settings → API** (o *Data API*): copia
   - **Project URL** → `SUPABASE_URL` en `.env`
   - **service_role key** → `SUPABASE_SERVICE_KEY` en `.env`
4. Reinicia `npm run dev`, rellena el formulario de la web y comprueba en **Table Editor → solicitudes** que aparece la fila.

⚠️ La *service_role key* es secreta: solo va en `.env` (que **no** se sube a GitHub) y en las variables del hosting. Nunca en el código.

## 6. Aviso por correo con Resend (opcional, gratis hasta 3.000/mes)

1. Crea una cuenta en [resend.com](https://resend.com) → **API Keys** → crea una → cópiala en `RESEND_API_KEY`.
2. Pon en `EMAIL_AVISOS` el correo donde quieres recibir los avisos.
3. Para pruebas puedes dejar `RESEND_FROM=ARRANCA 24 <onboarding@resend.dev>` (solo envía a tu correo registrado en Resend).
4. Para producción: en Resend → **Domains** añade tu dominio, copia los registros DNS que te indica y usa `RESEND_FROM=ARRANCA 24 <avisos@tudominio.es>`.

Si dejas `RESEND_API_KEY` vacío, simplemente no se envía correo (la solicitud se guarda igual en Supabase).

## 7. Google Analytics 4 (opcional)

1. [analytics.google.com](https://analytics.google.com) → Admin → **Crear propiedad** (zona horaria y moneda de España).
2. **Flujos de datos → Web** → pon la URL de tu dominio → copia el **ID de medición** (`G-XXXXXXXXXX`).
3. Pégalo en `src/config.ts` → `ga4`.
4. Para contar los contactos: Admin → **Eventos** → marca como *evento clave*: `generate_lead`, `phone_click`, `whatsapp_click`.

Analytics **no se carga** hasta que el visitante pulsa «Aceptar» en el aviso de cookies. Eventos enviados: `generate_lead` (formulario enviado), `phone_click` y `whatsapp_click`.

## 8. Personalizar

| Quiero cambiar… | Archivo |
|---|---|
| Teléfono, WhatsApp, redes, ID de Analytics, datos de la empresa | `src/config.ts` |
| Logos / favicon / imagen al compartir | Sustituye los archivos de `public/img/` (mismo nombre) |
| Un texto de la web | `src/textos/<idioma>.ts` |
| Añadir un idioma | Crea `src/textos/xx.ts` (copia `es.ts`), regístralo en `src/textos/index.ts` y añade `'xx'` a `idiomas` en `src/config.ts` |
| Orden de las secciones | `src/paginas/Inicio.tsx` |
| Diseño de una sección | `src/secciones/<Sección>.tsx` |
| Cabecera / pie / `<head>` | `Cabecera.tsx` / `Pie.tsx` / `Layout.tsx` (en `src/componentes/`) |
| Colores de marca y componentes | `src/estilos.css` |
| Animaciones | `src/cliente/animaciones.ts` |
| Política de privacidad / cookies | `src/legal.ts` |
| Qué pasa al enviar el formulario | `src/contacto.ts` |

## 9. Publicar en internet

El proyecto funciona de dos formas; elige **una**:

### Opción A — Vercel (recomendada)

Vercel no ejecuta servidores que se quedan encendidos, así que aquí `npm run build` **genera las páginas HTML** en `public/` y el formulario funciona como función de Vercel (`api/contacto.ts`). Ya está todo preparado (`vercel.json`).

1. **Sube el proyecto a GitHub** (el `.gitignore` ya excluye `.env` y `node_modules`):
   ```bash
   git init
   git add .
   git commit -m "Web ARRANCA 24"
   ```
   Crea un repositorio en github.com y haz `git push` como te indica.
2. En [vercel.com](https://vercel.com): **Add New → Project** → importa el repositorio.
3. Deja **Framework Preset: Other**. Los ajustes (`Build Command: npm run build`, `Output Directory: public`) ya vienen de `vercel.json`; si Vercel te los muestra, comprueba que coinciden.
4. En **Environment Variables** añade las del `.env`: `SUPABASE_URL`, `SUPABASE_SERVICE_KEY` y, si usas correo, `RESEND_API_KEY`, `RESEND_FROM`, `EMAIL_AVISOS`.
5. **Deploy**. Si ya lo habías desplegado antes, tras subir esta versión pulsa **Redeploy** (y si cambiaste variables, también).
6. **Dominio propio:** Project → **Settings → Domains** → añade tu dominio y crea los registros DNS que indique Vercel.

> Si ves «404 NOT_FOUND»: revisa en *Settings → General* que **Output Directory** sea `public` y que el *build* haya terminado sin errores (pestaña *Deployments → Build Logs*; debe aparecer «creado public/index.html»).

### Opción B — Servidor Node (Render, Railway, VPS…)

1. Sube a GitHub igual que arriba.
2. En [Render](https://render.com): **New → Web Service** → elige el repositorio.
3. **Build Command:** `npm install --include=dev && npm run build` · **Start Command:** `npm start`
4. Añade las mismas variables de entorno y pulsa **Create Web Service**.

> En el plan gratuito de Render el servicio se "duerme" tras un rato sin visitas y la primera carga puede tardar casi un minuto.

## 10. Antes de publicar

- [ ] Cambia teléfono, WhatsApp, CIF, dirección y correos de ejemplo en `src/config.ts`.
- [ ] Revisa `src/legal.ts` con un profesional.
- [ ] Pon tu `dominio` real en `src/config.ts` (se usa para la imagen al compartir, el `sitemap.xml` y el `robots.txt`).
- [ ] Tras publicar, envía `https://tudominio.es/sitemap.xml` en [Google Search Console](https://search.google.com/search-console) → *Sitemaps*.
- [ ] Prueba el formulario real y comprueba que llega a Supabase (y al correo).
- [ ] Prueba la web en el móvil.

## 11. Problemas frecuentes

| Problema | Solución |
|---|---|
| `npm run dev` da error de versión | Actualiza Node a 20.12 o superior |
| La web sale sin estilos | Ejecuta `npm run build` (o usa `npm run dev`) |
| El formulario dice «No se pudo enviar» | Mira la terminal: suele faltar `SUPABASE_URL` / `SUPABASE_SERVICE_KEY` en `.env` o no se ejecutó `supabase.sql` |
| Cambié `.env` y no hace efecto | Reinicia `npm run dev` |
| El puerto 3000 está ocupado | Arranca con otro puerto: `PORT=3001 npm run dev` (en Windows PowerShell: `$env:PORT=3001; npm run dev`) |
| No aparece Google Analytics | Hay que aceptar las cookies y haber puesto un ID real en `config.ts` |

## 12. Qué incluye y qué se dejó fuera

**Incluye:** diseño original idéntico (claro/oscuro), 5 idiomas, animaciones, aviso de cookies, Google Analytics con consentimiento, formulario con protección antirrobots (campo trampa, tiempo mínimo, límite de envíos y validación en el servidor), guardado en Supabase, aviso por correo, páginas legales y 404.

**Se dejó fuera para mantenerlo simple:** app instalable (PWA/service worker), sitemap/robots, Cloudflare Turnstile, registro de visitas propio con IP y UTM, datos estructurados para Google y las animaciones más finas de la portada (seguimiento del ratón).
