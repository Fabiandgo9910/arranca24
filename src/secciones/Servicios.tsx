import { h } from '../jsx';
import type { Textos } from '../textos';
import { Icono, ICONOS_SERVICIOS } from '../componentes/Iconos';
import { TitularA, LlamarAhora } from '../componentes/comunes';

/** Los 6 servicios en tarjetas (se vuelven verdes al pasar el ratón) */
export const Servicios = ({ t }: { t: Textos }) => (
  <section id="servicios" class="mx-auto max-w-[1200px] scroll-mt-20 px-5 pt-28">
    <h2 data-aparece class="max-w-3xl text-[clamp(1.9rem,3.8vw,3.1rem)] leading-[1.12]">
      <TitularA texto={t.serviciosTitulo} />
    </h2>

    <ul class="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {t.servicios.map((servicio, i) => (
        <li data-aparece class="cristal tarjeta p-7">
          <div class="flex items-center justify-between">
            <span class="numero font-display text-lg font-black text-lime"></span>
            <span class="caja-icono grid h-11 w-11 place-items-center rounded-full border border-lime text-lime">
              <Icono nombre={ICONOS_SERVICIOS[i]} class="h-5 w-5" />
            </span>
          </div>
          <h3 class="p-blanca mt-8 text-lg">{servicio.titulo}</h3>
          <p class="texto-suave mt-2 text-sm leading-relaxed">{servicio.texto}</p>
          <div class="mt-6">
            <LlamarAhora t={t} />
          </div>
        </li>
      ))}
    </ul>
  </section>
);
