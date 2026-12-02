import { h } from '../jsx';
import { config } from '../config';
import { TEXTOS, type Textos } from '../textos';
import { rutaIdioma } from './comunes';
import { Icono } from './Iconos';

/** Cabecera fija: logo, menú, selector de idioma, botón de tema y botón de llamada */
export const Cabecera = ({ idioma, t }: { idioma: string; t: Textos }) => {
  const inicio = rutaIdioma(idioma);
  const enlaces = [
    ['servicios', t.menu[0]],
    ['nosotros', t.menu[1]],
    ['contacto', t.menu[2]],
  ];

  return (
    <header class="cabecera">
      <div class="mx-auto flex max-w-[1200px] items-center justify-between gap-3 px-5 py-4">
        {/* Logo (hay dos: uno para el tema claro y otro para el oscuro) */}
        <a href={inicio} aria-label={config.nombre} class="shrink-0">
          <img src={config.imagenes.logo} alt={config.nombre} width="146" height="36" class="h-12 w-auto max-w-none dark:hidden" />
          <img src={config.imagenes.logoOscuro} alt={config.nombre} width="146" height="36" class="hidden h-12 w-auto max-w-none dark:block" />
        </a>

        {/* Menú de escritorio */}
        <nav aria-label="Principal" class="texto-suave hidden items-center gap-10 text-sm md:flex">
          {enlaces.map(([id, texto]) => (
            <a class="hover:text-lime" href={`${inicio}#${id}`}>{texto}</a>
          ))}
        </nav>

        <div class="flex items-center gap-2">
          {/* Selector de idioma */}
          <details class="group relative">
            <summary
              aria-label={t.cambiarIdioma}
              class="inline-flex h-10 cursor-pointer list-none items-center gap-2 rounded-full border borde-fino px-3 text-xs font-bold uppercase tracking-wider transition-colors hover:border-lime group-open:border-lime [&::-webkit-details-marker]:hidden"
            >
              <Icono nombre="mundo" class="h-4 w-4" />
              {idioma}
              <Icono nombre="abajo" class="h-3.5 w-3.5 transition-transform group-open:rotate-180" />
            </summary>
            <ul class="cristal absolute right-0 top-12 z-50 grid w-48 gap-1 bg-[var(--bg)] p-2 text-sm">
              {config.idiomas.map((codigo) => (
                <li>
                  <a
                    href={rutaIdioma(codigo)}
                    lang={codigo}
                    hreflang={codigo}
                    aria-current={codigo === idioma ? 'true' : undefined}
                    class={`flex items-center justify-between rounded-lg px-3 py-2.5 transition-colors hover:bg-lime hover:text-night ${codigo === idioma ? 'font-black' : ''}`}
                  >
                    <span class="flex items-center gap-2">
                      <i class={`h-1.5 w-1.5 ${codigo === idioma ? 'rounded-full bg-lime' : ''}`}></i>
                      {TEXTOS[codigo].idioma}
                    </span>
                    <span class="text-xs font-bold uppercase opacity-60">{codigo}</span>
                  </a>
                </li>
              ))}
            </ul>
          </details>

          {/* Botón claro/oscuro (lo activa app.ts) */}
          <button
            id="boton-tema"
            type="button"
            aria-label={t.cambiarTema}
            class="grid h-10 w-10 place-items-center rounded-full border borde-fino transition-colors hover:border-lime"
          >
            <Icono nombre="sol" class="h-4 w-4" />
          </button>

          {/* Llamar: botón con texto en pantallas grandes, solo icono en móvil */}
          <a href={`tel:${config.telefonoEnlace}`} class="boton boton-lima hidden h-10 px-5 py-0 text-sm sm:inline-flex">
            <Icono nombre="telefono" class="h-4 w-4" />
            {t.llamar}
          </a>
          <a
            href={`tel:${config.telefonoEnlace}`}
            aria-label={t.llamar}
            class="grid h-10 w-10 place-items-center rounded-full bg-lime text-night shadow-[0_0_22px_rgba(135,255,80,.5)] sm:hidden"
          >
            <Icono nombre="telefono" class="h-4 w-4" />
          </a>

          {/* Menú desplegable de móvil */}
          <details class="relative md:hidden">
            <summary
              aria-label="Menú"
              class="grid h-10 w-10 cursor-pointer list-none place-items-center rounded-full border borde-fino [&::-webkit-details-marker]:hidden"
            >
              <Icono nombre="menu" class="h-4 w-4" />
            </summary>
            <div class="cristal absolute right-0 top-12 grid w-56 gap-1 bg-[var(--bg)] p-3 text-sm">
              {enlaces.map(([id, texto]) => (
                <a class="rounded-lg p-3 hover:bg-lime hover:text-night" href={`${inicio}#${id}`}>{texto}</a>
              ))}
              <a class="mt-1 rounded-lg bg-lime p-3 text-center font-bold text-night" href={`tel:${config.telefonoEnlace}`}>
                {t.llamar}
              </a>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
};
