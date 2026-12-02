import { h } from '../jsx';
import type { Textos } from '../textos';

/** Aviso de cookies de la parte inferior (empieza oculto; lo muestra app.ts si hace falta) */
export const AvisoCookies = ({ t }: { t: Textos }) => (
  <div
    id="aviso-cookies"
    role="dialog"
    aria-live="polite"
    hidden
    class="fixed inset-x-0 bottom-0 z-50 border-t-4 border-lime bg-night p-4 text-white"
  >
    <div class="mx-auto flex max-w-6xl flex-col gap-3 md:flex-row md:items-center md:justify-between">
      <p>
        {t.cookies.aviso} <a href="/cookies/" class="underline">{t.enlaceCookies}</a>
      </p>
      <div class="flex gap-3">
        <button id="cookies-no" class="boton">{t.cookies.rechazar}</button>
        <button id="cookies-si" class="boton boton-lima">{t.cookies.aceptar}</button>
      </div>
    </div>
  </div>
);
