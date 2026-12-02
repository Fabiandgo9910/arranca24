import { h, Fragment, type Hijo } from '../jsx';

// Dibujos de los iconos (SVG de 24×24). Uso: <Icono nombre="telefono" class="h-5 w-5" />
export const ICONOS: Record<string, Hijo> = {
  rayo: <path d="M13 2 4 14h7l-1 8 9-12h-7z" />,
  mundo: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
    </>
  ),
  abajo: <path d="m6 9 6 6 6-6" />,
  bateria: (
    <>
      <rect x="2" y="7" width="17" height="10" rx="2" />
      <path d="M22 11v2M7 12h4M9 10v4" />
    </>
  ),
  etiqueta: (
    <>
      <path d="M3 12V4h8l10 10-8 8z" />
      <circle cx="7.5" cy="8.5" r="1" />
    </>
  ),
  llave: (
    <>
      <circle cx="8" cy="15" r="4" />
      <path d="m11 12 9-9M16 7l3 3" />
    </>
  ),
  rueda: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="3" />
      <path d="M12 3v6M12 15v6M3 12h6M15 12h6" />
    </>
  ),
  coche: <path d="M3 16v-4l2-5h14l2 5v4zM5 16v3h3v-3M16 16v3h3v-3" />,
  pin: (
    <>
      <path d="M12 22s7-6 7-12a7 7 0 0 0-14 0c0 6 7 12 7 12z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  telefono: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />,
  flechaNE: <path d="M7 17 17 7M8 7h9v9" />,
  chat: <path d="M21 12a8 8 0 0 1-12 7l-5 1 1-4.5A8 8 0 1 1 21 12z" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  sol: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5" />
    </>
  ),
};

// Icono de cada uno de los 6 servicios, en orden
export const ICONOS_SERVICIOS = ['bateria', 'etiqueta', 'llave', 'rueda', 'coche', 'pin'];

export const Icono = ({ nombre, class: clase = 'h-6 w-6' }: { nombre: string; class?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    focusable="false"
    class={clase}
  >
    {ICONOS[nombre]}
  </svg>
);

// ---- Las 4 aspas del isotipo de la marca ----

// Se define una vez (invisible) en cada página y luego se reutiliza con <Aspas />
export const SpriteAspas = () => (
  <svg width="0" height="0" class="absolute" aria-hidden="true" focusable="false">
    <symbol id="aspas" viewBox="0 0 1182 1181">
      <g fill="currentColor">
        <polygon points="117,0 269,68 269,822 117,753" />
        <polygon points="427,118 1182,118 1112,270 358,270" />
        <polygon points="908,357 1060,427 1060,1181 908,1111" />
        <polygon points="68,909 822,909 753,1061 0,1061" />
      </g>
    </symbol>
  </svg>
);

export const Aspas = ({ class: clase }: { class: string }) => (
  <svg class={clase} aria-hidden="true" focusable="false">
    <use href="#aspas" />
  </svg>
);

// Cinta de baldosas verde/azul que se desplaza al final de la página
export const CintaBaldosas = () => {
  const baldosas = Array.from({ length: 30 }, (_, i) => (
    <span class={`baldosa ${i % 2 ? 'bg-night text-lime' : 'bg-lime text-night'}`}>
      <Aspas class="h-full w-full p-2.5" />
    </span>
  ));
  return (
    <div class="overflow-hidden bg-night" aria-hidden="true">
      <div class="cinta flex w-max">
        {baldosas}
        {baldosas}
      </div>
    </div>
  );
};
