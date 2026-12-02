import { h, type Hijo } from '../jsx';
import { config } from '../config';
import type { Textos } from '../textos';
import { Cabecera } from './Cabecera';
import { Pie } from './Pie';
import { AvisoCookies } from './AvisoCookies';
import { SpriteAspas } from './Iconos';

// Pone el tema oscuro ANTES de pintar la página, para que no parpadee (lo guarda app.ts)
const SCRIPT_TEMA = `try{if(localStorage.getItem('tema')!=='claro')document.documentElement.classList.add('dark')}catch(e){document.documentElement.classList.add('dark')}`;

type PropsDocumento = {
  idioma: string;
  titulo: string;
  descripcion: string;
  claseBody?: string;
  children?: Hijo;
};

/** Documento HTML mínimo: <html> + <head> (SEO, iconos, estilos) + <body> */
export const Documento = ({ idioma, titulo, descripcion, claseBody, children }: PropsDocumento) => (
  <html lang={idioma}>
    <head>
      <meta charset="utf-8" />
      <meta name="viewport" content="width=device-width,initial-scale=1" />
      <title>{titulo}</title>
      <meta name="description" content={descripcion} />
      <meta name="theme-color" content="#011627" />

      {/* Al compartir el enlace (WhatsApp, redes) */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={titulo} />
      <meta property="og:description" content={descripcion} />
      <meta property="og:image" content={config.dominio + config.imagenes.og} />

      <link rel="icon" href="/favicon.ico" sizes="48x48" />
      <link rel="icon" type="image/png" href={config.imagenes.isotipo} />
      <link rel="apple-touch-icon" href="/img/apple-touch-icon.png" />
      <link rel="stylesheet" href="/css/app.css" />
      <script>{SCRIPT_TEMA}</script>
    </head>
    <body class={claseBody} data-ga4={config.ga4}>
      {children}
    </body>
  </html>
);

type PropsLayout = PropsDocumento & {
  t: Textos;
  animaciones?: boolean; // carga las animaciones GSAP (solo la portada)
};

/** Página estándar: enlace de salto + cabecera + contenido + pie + aviso de cookies + scripts */
export const Layout = ({ t, animaciones = false, children, ...documento }: PropsLayout) => (
  <Documento {...documento}>
    <a href="#main" class="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-lime focus:p-3">
      {t.saltarAlContenido}
    </a>
    <SpriteAspas />
    <Cabecera idioma={documento.idioma} t={t} />
    {children}
    <Pie t={t} />
    <AvisoCookies t={t} />
    {animaciones && <script src="/js/animaciones.js" defer></script>}
    <script src="/js/app.js" defer></script>
  </Documento>
);
