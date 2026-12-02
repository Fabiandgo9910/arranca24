import { h } from '../jsx';
import { TEXTOS } from '../textos';
import { Layout } from '../componentes/Layout';
import { Icono, CintaBaldosas } from '../componentes/Iconos';
import { enlaceWhatsApp } from '../componentes/comunes';
import { config } from '../config';
import { Hero } from '../secciones/Hero';
import { Porque } from '../secciones/Porque';
import { Servicios } from '../secciones/Servicios';
import { Nosotros } from '../secciones/Nosotros';
import { Contacto } from '../secciones/Contacto';

/**
 * PÁGINA PRINCIPAL (una por idioma).
 * Para cambiar el orden de las secciones, cambia el orden dentro de <main>.
 */
export const Inicio = ({ idioma }: { idioma: string }) => {
  const t = TEXTOS[idioma];

  return (
    <Layout idioma={idioma} t={t} titulo={t.titulo} descripcion={t.descripcion} animaciones>
      <main id="main">
        <Hero t={t} />
        <Porque t={t} />
        <Servicios t={t} />
        <Nosotros t={t} />
        <Contacto t={t} />
      </main>

      {/* Botones flotantes solo en móvil: llamar y WhatsApp */}
      <a
        href={`tel:${config.telefonoEnlace}`}
        class="boton boton-lima fixed bottom-4 right-4 z-30 shadow-[0_0_30px_rgba(135,255,80,.5)] md:hidden"
      >
        <Icono nombre="telefono" class="h-5 w-5" />
        {t.llamar}
      </a>
      <a
        href={enlaceWhatsApp(t)}
        target="_blank"
        rel="noopener"
        aria-label="WhatsApp"
        class="fixed bottom-4 left-4 z-30 grid h-12 w-12 place-items-center rounded-full border border-lime bg-night text-lime md:hidden"
      >
        <Icono nombre="chat" class="h-5 w-5" />
      </a>

      <CintaBaldosas />
    </Layout>
  );
};
