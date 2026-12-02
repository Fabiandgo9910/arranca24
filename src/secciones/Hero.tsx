import { h } from '../jsx';
import { config } from '../config';
import type { Textos } from '../textos';
import { Icono, Aspas } from '../componentes/Iconos';
import { enlaceWhatsApp } from '../componentes/comunes';

/** PORTADA: lema, botones de llamada y dibujo de la batería con chips flotantes */
export const Hero = ({ t }: { t: Textos }) => {
  const WA = enlaceWhatsApp(t);
  const colores = ['p-gris', 'p-acento', 'p-blanca'];
  // Colores de los 6 círculos con el isotipo
  const coloresCirculos = [
    'bg-lime text-night',
    'bg-night text-lime ring-lime/40',
    'bg-mint text-night',
    'bg-silver text-night',
    'bg-lime text-night',
    'bg-night text-lime ring-lime/40',
  ];
  return (
    <section
      id="inicio"
      class="relative mx-auto grid max-w-[1200px] items-center gap-10 px-5 pb-16 pt-10 lg:grid-cols-[1fr_1.05fr] lg:pt-16"
    >
      {/* Columna izquierda: textos y botones */}
      <div class="relative z-10">
        <p class="entra text-[11px] font-bold uppercase tracking-[.22em]">{config.lema.replace(/\.$/, '')}{' '}<span class="text-lime">!</span>
        </p>
        <h1 class="mt-5 text-[clamp(2.5rem,5.4vw,4.5rem)] leading-[1.06]">
          {t.lema.map((frase, i) => (
            <span class="block overflow-hidden pb-1">
              <span class={`linea-lema block ${colores[i % 3]}`}>{frase}</span>
            </span>
          ))}
        </h1>
        {/* <div class="entra mt-8 flex items-center gap-4 border-t pt-6 borde-fino">
          <div class="flex">
            {coloresCirculos.map((color, i) => (
              <span class={`${i ? '-ml-3' : ''} grid h-11 w-11 place-items-center rounded-full ring-2 ring-[var(--bg)] ${color}`}>
                <Aspas class="h-5 w-5" />
              </span>
            ))}
          </div>
          <div>
            <p class="font-display text-xl font-black">24/7 <span class="text-lime">+</span></p>
            <p class="texto-suave text-xs">{t.etiquetas.disponibilidad}</p>
          </div>
        </div> */}
        {/* <a
          href={`tel:${config.telefonoEnlace}`}
          class="entra group mt-8 flex items-start gap-5"
        >
          <span class="boton-flecha">
            <i><Icono nombre="flechaNE" class="h-5 w-5" /></i>
          </span>
          <span class="texto-suave max-w-xs pt-1 text-sm leading-relaxed">{t.descripcion}</span>
        </a> */}
        <div class="entra mt-8 flex flex-wrap gap-3">
          <a
            href={`tel:${config.telefonoEnlace}`}
            class="boton boton-lima"
          >
            <Icono nombre="telefono" class="h-5 w-5" />{t.llamar}
          </a>
          <a
            href={WA}
            target="_blank"
            rel="noopener"
            class="boton border borde-fino"
          >
            <Icono nombre="chat" class="h-4 w-4" />WhatsApp
          </a>
        </div>
      </div>
      {/* Columna derecha: batería dibujada en SVG + chips flotantes + órbitas */}
      <div class="relative mx-auto h-[27rem] w-full max-w-[34rem] max-sm:overflow-hidden sm:h-[35rem]">
        <span class="fantasma absolute -right-6 top-6 -z-10" aria-hidden="true">24/7</span>
        <div
          class="absolute bottom-[12%] left-1/2 h-8 w-3/5 -translate-x-1/2 rounded-full bg-lime/30 blur-2xl"
          aria-hidden="true"
        >
        </div>
        <div class="absolute left-1/2 top-1/2 w-[94%] -translate-x-1/2 -translate-y-[56%]">
          <div class="flota">
            <svg viewBox="0 0 440 360" class="bateria w-full" role="img" aria-label={t.servicios[0].titulo}>
              <defs>
                <linearGradient id="bf" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stop-color="#F1F4F6" />
                  <stop offset=".55" stop-color="#C7D1D8" />
                  <stop offset="1" stop-color="#8C9CA7" />
                </linearGradient>
                <linearGradient id="bs" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stop-color="#8393A0" />
                  <stop offset="1" stop-color="#4E5D68" />
                </linearGradient>
                <linearGradient id="bt" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stop-color="#A8E6CF" />
                  <stop offset=".5" stop-color="#87FF50" />
                  <stop offset="1" stop-color="#5fd62f" />
                </linearGradient>
                <clipPath id="lc">
                  <rect x="70" y="164" width="250" height="112" rx="12" />
                </clipPath>
                <linearGradient id="bm" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stop-color="#9fb0ba" />
                  <stop offset=".5" stop-color="#f1f5f7" />
                  <stop offset="1" stop-color="#8b9ba5" />
                </linearGradient>
              </defs>
              <polygon points="345,128 405,98 405,262 345,292" fill="url(#bs)" />
              <rect
                x="45"
                y="128"
                width="300"
                height="164"
                rx="8"
                fill="url(#bf)"
                stroke="rgba(255,255,255,.6)"
              />
              <path d="M45 128 105 98H405L345 128Z" fill="url(#bt)" />
              <polygon points="150,108 205,108 197,118 142,118" fill="rgba(1,22,39,.35)" />
              <polygon points="250,108 305,108 297,118 242,118" fill="rgba(1,22,39,.35)" />
              <path d="M45 136a8 8 0 0 1 8-8h284a8 8 0 0 1 8 8v14H45z" fill="#87FF50" />
              <path d="M45 150H345" stroke="rgba(1,22,39,.4)" />
              <g>
                <rect x="88" y="86" width="28" height="22" rx="3" fill="url(#bm)" />
                <ellipse cx="102" cy="86" rx="14" ry="5" fill="#f4f8fa" />
                <ellipse cx="102" cy="86" rx="6" ry="2.2" fill="#87FF50" />
                <rect x="318" y="86" width="28" height="22" rx="3" fill="url(#bm)" />
                <ellipse cx="332" cy="86" rx="14" ry="5" fill="#f4f8fa" />
                <ellipse cx="332" cy="86" rx="6" ry="2.2" fill="#011627" />
              </g>
              <path d="M45 150H345V196L45 240z" fill="#fff" opacity=".28" />
              <rect
                x="70"
                y="164"
                width="250"
                height="112"
                rx="12"
                fill="#020c15"
                stroke="rgba(135,255,80,.4)"
              />
              <g clip-path="url(#lc)">
                <use href="#aspas" x="84" y="178" width="46" height="46" color="#87FF50" />
                <text
                  x="140"
                  y="203"
                  textLength="166"
                  lengthAdjust="spacingAndGlyphs"
                  font-family="Nexa,system-ui,sans-serif"
                  font-weight="900"
                  font-size="23"
                  fill="#fff"
                >
                  ARRANCA 24
                </text>
                <text
                  x="140"
                  y="223"
                  textLength="166"
                  lengthAdjust="spacingAndGlyphs"
                  font-family="system-ui,sans-serif"
                  font-size="10.5"
                  fill="#E0E0E0"
                >
                  {config.lema}
                </text>
                <rect x="84" y="240" width="64" height="24" rx="6" fill="#87FF50" />
                <text
                  x="116"
                  y="257"
                  text-anchor="middle"
                  font-family="Nexa,system-ui,sans-serif"
                  font-weight="900"
                  font-size="14"
                  fill="#011627"
                >
                  24/7
                </text>
                <text
                  x="160"
                  y="257"
                  font-family="system-ui,sans-serif"
                  font-size="11"
                  fill="#A8E6CF"
                >
                  {t.servicios[0].titulo}
                </text>
              </g>
              <path d="M345 128V292" stroke="rgba(135,255,80,.55)" stroke-width="1.5" />
            </svg>
          </div>
        </div>
        {/* <div class="flota cristal absolute left-0 top-[9%] flex items-center gap-2 px-3 py-2 text-xs font-bold">
          <span class="grid h-7 w-7 place-items-center rounded-full bg-lime/15 text-lime"><Icono nombre="rayo" class="h-4 w-4" /></span>24/7</div>
        <div class="flota cristal absolute right-[2%] top-[11%] flex items-center gap-2 px-3 py-2 text-xs font-bold">
          <span class="grid h-7 w-7 place-items-center rounded-full bg-lime/15 text-lime"><Icono nombre="bateria" class="h-4 w-4" /></span>{t.servicios[0].titulo}</div>
        <div class="flota cristal absolute bottom-[6%] left-[2%] flex items-center gap-2 px-3 py-2 text-xs font-bold max-sm:hidden">
          <span class="grid h-7 w-7 place-items-center rounded-full bg-lime/15 text-lime"><Icono nombre="coche" class="h-4 w-4" /></span>{t.servicios[4].titulo}</div> */}
        {/* <a
          href={`tel:${config.telefonoEnlace}`}
          class="flota cristal absolute bottom-[4%] right-[3%] flex items-center gap-2 px-3 py-2 text-xs font-bold"
        >
          <span class="grid h-7 w-7 place-items-center rounded-full bg-lime text-night"><Icono nombre="telefono" class="h-4 w-4" /></span>{t.llamar}
        </a> */}
        <svg
          viewBox="0 0 560 540"
          class="orbita pointer-events-none absolute inset-0 z-20 h-full w-full"
          aria-hidden="true"
          fill="none"
          stroke="#87FF50"
          stroke-width="1.5"
        >
          <g stroke-width="7" opacity=".13">
            <ellipse cx="280" cy="262" rx="262" ry="92" transform="rotate(-22 280 262)" />
            <ellipse cx="280" cy="262" rx="262" ry="92" transform="rotate(32 280 262)" />
          </g>
          <ellipse cx="280" cy="262" rx="262" ry="92" transform="rotate(-22 280 262)" />
          <ellipse cx="280" cy="262" rx="262" ry="92" transform="rotate(32 280 262)" opacity=".6" />
          <circle cx="526" cy="170" r="5" fill="#87FF50" />
          <circle cx="34" cy="354" r="5" fill="#87FF50" />
          <circle cx="500" cy="396" r="5" fill="#011627" />
          <circle cx="60" cy="128" r="5" fill="#011627" />
        </svg>
      </div>
    </section>
  );
};
