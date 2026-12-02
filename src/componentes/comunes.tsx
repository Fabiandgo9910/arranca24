import { h, Fragment } from '../jsx';
import { config } from '../config';
import type { Textos } from '../textos';
import { Icono } from './Iconos';

/** Ruta de la portada de un idioma: "/" para el idioma por defecto, "/pt/" para el resto */
export const rutaIdioma = (idioma: string) => (idioma === config.idiomaPorDefecto ? '/' : `/${idioma}/`);

/** Enlace de WhatsApp con el mensaje inicial */
export const enlaceWhatsApp = (t: Textos) => `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(t.pedirAsistencia)}`;

/** Enlace pequeño "Llamar ahora" (se repite en varias secciones) */
export const LlamarAhora = ({ t }: { t: Textos }) => (
  <a href={`tel:${config.telefonoEnlace}`} class="inline-flex items-center gap-2 text-sm font-bold">
    <Icono nombre="telefono" class="h-4 w-4" />
    {t.llamar}
  </a>
);

// ---- Titulares con palabras de colores ----

// Busca la palabra más larga entre las `n` primeras: esa será la que va en verde lima
const palabraClave = (palabras: string[], n: number) => {
  let k = 0;
  palabras.slice(0, n).forEach((p, i) => {
    if (p.length > palabras[k].length) k = i;
  });
  return k;
};

const colorear = (palabras: string[], clase: (i: number) => string) =>
  palabras.map((p, i) => (
    <>
      {i > 0 && ' '}
      <span class={clase(i)}>{p}</span>
    </>
  ));

/** Titular tipo A: normal · palabra clave en verde · resto en gris · última palabra normal */
export const TitularA = ({ texto }: { texto: string }) => {
  const palabras = texto.split(' ');
  const k = palabraClave(palabras, 4);
  return (
    <>
      {colorear(palabras, (i) =>
        i < k ? 'p-blanca' : i === k ? 'p-acento' : i === palabras.length - 1 && palabras.length > 3 ? 'p-blanca' : 'p-gris',
      )}
    </>
  );
};

/** Titular tipo B: gris · palabra clave en verde · dos palabras normales · resto en gris */
export const TitularB = ({ texto }: { texto: string }) => {
  const palabras = texto.split(' ');
  const k = palabraClave(palabras, 5);
  return <>{colorear(palabras, (i) => (i < k ? 'p-gris' : i === k ? 'p-acento' : i <= k + 2 ? 'p-blanca' : 'p-gris'))}</>;
};
