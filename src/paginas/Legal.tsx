import { h, sinEscapar } from '../jsx';
import { config } from '../config';
import { TEXTOS } from '../textos';
import { Layout, Documento } from '../componentes/Layout';
import { textosLegales } from '../legal';

/** Páginas de privacidad y cookies. El contenido está en src/legal.ts */
export const Legal = ({ pagina }: { pagina: 'privacidad' | 'cookies' }) => {
  const { titulo, cuerpo } = textosLegales()[pagina];
  return (
    <Layout idioma="es" t={TEXTOS.es} titulo={`${titulo} | ${config.nombre}`} descripcion={titulo}>
      <main
        id="main"
        class="mx-auto max-w-3xl px-4 py-12 [&_h2]:mt-8 [&_h2]:text-xl [&_p]:mt-2 [&_a]:underline [&_table]:mt-4 [&_table]:w-full [&_td]:border [&_td]:p-2 [&_th]:border [&_th]:p-2 [&_th]:text-left"
      >
        <h1 class="text-3xl">{titulo}</h1>
        {sinEscapar(cuerpo)}
      </main>
    </Layout>
  );
};

/** Página de "no encontrado" (404) */
export const Error404 = () => (
  <Documento
    idioma="es"
    titulo={`Página no encontrada | ${config.nombre}`}
    descripcion="No encontramos esta página."
    claseBody="grid min-h-screen place-items-center bg-night p-6 text-center text-white"
  >
    <main>
      <img src={config.imagenes.isotipo} alt="" width="96" height="96" class="mx-auto mb-6 h-24 w-24" />
      <h1 class="text-6xl text-lime">404</h1>
      <p class="mt-4 text-xl">No encontramos esta página.</p>
      <p class="mt-2">
        <a class="underline" href={`tel:${config.telefonoEnlace}`}>{config.telefono}</a>
      </p>
      <a href="/" class="boton boton-lima mt-8">Volver al inicio</a>
    </main>
  </Documento>
);
