import { h } from '../jsx';
import { config } from '../config';
import type { Textos } from '../textos';
import { Icono } from '../componentes/Iconos';
import { TitularA, enlaceWhatsApp } from '../componentes/comunes';

/** "Contacto": botones de llamada/WhatsApp y formulario (lo envía app.ts a /api/contacto) */
export const Contacto = ({ t }: { t: Textos }) => (
  <section id="contacto" class="mx-auto grid max-w-[1200px] scroll-mt-20 gap-12 px-5 py-32 lg:grid-cols-[1fr_1.1fr]">
    {/* Columna izquierda: título y botones */}
    <div data-aparece>
      <h2 class="text-[clamp(1.9rem,3.8vw,3.1rem)] leading-[1.12]">
        <TitularA texto={t.contactoTitulo} />
      </h2>
      <p class="texto-suave mt-4 max-w-md text-sm">{t.contactoTexto}</p>
      <ul class="mt-10 grid gap-4">
        <li>
          <a
            href={`tel:${config.telefonoEnlace}`}
            class="flex items-center gap-4 rounded-[1.25rem] bg-lime p-5 text-night shadow-[0_0_40px_-8px_rgba(135,255,80,.6)] transition-transform hover:-translate-y-1"
          >
            <span class="grid h-12 w-12 flex-none place-items-center rounded-full bg-night text-lime">
              <Icono nombre="telefono" class="h-5 w-5" />
            </span>
            <span>
              <span class="block font-display text-xl font-black">{t.llamar}</span>
              <span class="font-bold">{config.telefono}</span>
            </span>
          </a>
        </li>
        <li>
          <a href={enlaceWhatsApp(t)} target="_blank" rel="noopener" class="cristal tarjeta flex items-center gap-4 p-4">
            <span class="caja-icono grid h-11 w-11 flex-none place-items-center rounded-full border border-lime text-lime">
              <Icono nombre="chat" class="h-5 w-5" />
            </span>
            <span>
              <span class="p-blanca block font-display font-black">WhatsApp</span>
              <span class="texto-suave text-sm">{config.telefono}</span>
            </span>
          </a>
        </li>
      </ul>
    </div>

    {/* Columna derecha: formulario */}
    <form id="formulario" data-aparece class="cristal grid gap-5 p-7 md:p-9" novalidate>
      {/* Campo trampa para robots: una persona no lo ve, un robot lo rellena */}
      <input type="text" name="website" tabindex="-1" autocomplete="off" class="hidden" aria-hidden="true" />

      <label class="text-sm">
        {t.formulario.nombre}
        <input class="campo" name="nombre" required maxlength="100" autocomplete="name" />
      </label>

      <div class="grid gap-5 sm:grid-cols-2">
        <label class="text-sm">
          {t.formulario.telefono}
          <input class="campo" name="telefono" type="tel" required maxlength="30" autocomplete="tel" />
        </label>
        <label class="text-sm">
          {t.formulario.email}
          <input class="campo" name="email" type="email" maxlength="150" autocomplete="email" />
        </label>
      </div>

      <label class="text-sm">
        {t.formulario.servicio}
        <select class="campo" name="servicio">
          {t.servicios.map((servicio) => (
            <option>{servicio.titulo}</option>
          ))}
        </select>
      </label>

      <label class="text-sm">
        {t.formulario.mensaje}
        <textarea class="campo" name="mensaje" rows="3" maxlength="1500"></textarea>
      </label>

      <label class="flex items-start gap-3 text-sm">
        <input type="checkbox" name="acepto" required class="mt-1 h-5 w-5 accent-lime" />
        <span>
          {t.formulario.acepto} (
          <a class="underline" href="/privacidad/" target="_blank" rel="noopener">{t.enlacePrivacidad}</a>)
        </span>
      </label>

      <button class="boton boton-lima mt-5 w-full py-4" type="submit">{t.formulario.enviar}</button>

      {/* Aquí app.ts escribe el mensaje de "enviado" o de error */}
      <p
        id="estado-formulario"
        role="status"
        aria-live="polite"
        class="font-display font-black text-lime"
        data-ok={t.formulario.enviado}
        data-error={t.formulario.error}
      ></p>
    </form>
  </section>
);
