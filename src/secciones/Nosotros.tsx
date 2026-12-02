import { h } from '../jsx';
import { config } from '../config';
import type { Textos } from '../textos';
import { Icono, Aspas, ICONOS } from '../componentes/Iconos';
import { TitularB, enlaceWhatsApp } from '../componentes/comunes';

/** Una "moneda" de la gráfica: un círculo con un icono dentro */
const Moneda = ({ x, y, icono }: { x: number; y: number; icono: string }) => (
  <g class="moneda" transform={`translate(${x} ${y})`}>
    <circle r="19" fill="#011627" stroke="#87FF50" stroke-width="2" />
    <g
      transform="translate(-10 -10) scale(.83)"
      fill="none"
      stroke="#87FF50"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      {ICONOS[icono]}
    </g>
  </g>
);

/** "Nosotros": gráfica decorativa a la izquierda, misión y visión a la derecha */
export const Nosotros = ({ t }: { t: Textos }) => (
  <section id="nosotros" class="mx-auto grid max-w-[1200px] scroll-mt-20 items-center gap-14 px-5 pt-32 lg:grid-cols-2">
    {/* Gráfica decorativa */}
    <div data-aparece class="relative order-2 mx-auto aspect-[5/6] w-full max-w-[30rem] lg:order-1">
      <svg viewBox="0 0 500 600" class="absolute inset-0 h-full w-full" aria-hidden="true">
        <path
          id="curva"
          d="M0 430C50 430 70 372 100 372C140 374 170 262 215 262C255 262 270 322 305 322C360 322 400 250 500 236"
          fill="none"
          stroke="#87FF50"
          stroke-width="2.5"
          stroke-linecap="round"
        />
        <Moneda x={100} y={372} icono="bateria" />
        <Moneda x={215} y={262} icono="llave" />
        <Moneda x={305} y={322} icono="rueda" />
      </svg>

      <div class="cristal absolute left-[6%] top-0 w-[62%] p-4 text-xs">
        <p class="border-l-2 border-lime pl-3 font-display text-lg font-black text-lime">24/7</p>
        <p class="texto-suave mt-2 leading-relaxed">{t.servicios[4].texto}</p>
      </div>
      <div class="cristal absolute left-[50%] top-[60%] w-[48%] p-4 text-xs">
        <p class="border-l-2 border-lime pl-3 font-display text-lg font-black text-lime">
          6 <span class="p-blanca text-sm">{t.etiquetas.servicios}</span>
        </p>
        <p class="texto-suave mt-2 leading-relaxed">{t.servicios[0].texto}</p>
      </div>
      <div class="cristal absolute bottom-0 left-0 w-[46%] p-4 text-xs">
        <p class="texto-suave">
          {t.lema[0].replace('.', '')} → {t.lema[2].replace('.', '')}
        </p>
        <p class="font-display text-xl font-black">1 {t.etiquetas.llamada}</p>
        <p class="text-lime">↗ 24/7</p>
        <svg viewBox="0 0 200 60" class="mt-2 w-full" aria-hidden="true">
          <path d="M0 50C30 48 40 30 70 34S110 52 140 30 180 12 200 8V60H0z" fill="rgba(135,255,80,.15)" />
          <path d="M0 50C30 48 40 30 70 34S110 52 140 30 180 12 200 8" fill="none" stroke="#87FF50" stroke-width="2" />
        </svg>
      </div>
    </div>

    {/* Textos */}
    <div class="order-1 lg:order-2">
      <h2 data-aparece class="text-[clamp(1.8rem,3.4vw,2.9rem)] leading-[1.12]">
        <TitularB texto={t.nosotrosTitulo} />
      </h2>
      <p data-aparece class="mt-6 flex gap-2 text-white">
        {[1, 2, 3, 4].map(() => (
          <Aspas class="h-3.5 w-3.5 text-night dark:text-white" />
        ))}
      </p>
      <p data-aparece class="texto-suave mt-5 max-w-lg text-sm leading-relaxed">
        <strong class="p-blanca font-bold">{t.mision}.</strong> {t.misionTexto}
      </p>
      <p data-aparece class="texto-suave mt-4 max-w-lg text-sm leading-relaxed">
        <strong class="p-blanca font-bold">{t.vision}.</strong> {t.visionTexto}
      </p>
      <div data-aparece class="mt-8 flex flex-wrap items-center gap-5">
        <a href={`tel:${config.telefonoEnlace}`} class="boton boton-lima">
          <Icono nombre="telefono" class="h-5 w-5" />
          {t.llamar}
        </a>
        <a href={enlaceWhatsApp(t)} target="_blank" rel="noopener" class="texto-suave text-sm underline-offset-4 hover:underline">
          WhatsApp
        </a>
      </div>
    </div>
  </section>
);
