import { h } from '../jsx';
import { config } from '../config';
import type { Textos } from '../textos';

/** Pie de página: marca, teléfono, redes y enlaces legales */
export const Pie = ({ t }: { t: Textos }) => {
  // Solo las redes que tienen enlace en config.ts
  const redes = Object.entries(config.redes).filter(([, url]) => url);

  return (
    <footer class="bg-night py-10 text-silver">
      <div class="mx-auto flex max-w-6xl flex-col gap-4 px-4 md:flex-row md:justify-between">
        <div>
          <p class="font-display text-lg font-black text-white">{config.nombre}</p>
          <p>{config.lema}</p>
          <p class="mt-2">
            <a href={`tel:${config.telefonoEnlace}`} class="hover:text-lime">{config.telefono}</a>
            {' · '}
            <a href={`https://wa.me/${config.whatsapp}`} target="_blank" rel="noopener" class="hover:text-lime">WhatsApp</a>
          </p>
        </div>
        <ul class="flex flex-wrap gap-4">
          {redes.map(([nombre, url]) => (
            <li>
              <a href={url} rel="noopener me" target="_blank" class="hover:text-lime">{nombre}</a>
            </li>
          ))}
        </ul>
        <ul class="flex flex-wrap gap-4">
          <li><a href="/privacidad/" class="hover:text-lime">{t.enlacePrivacidad}</a></li>
          <li><a href="/cookies/" class="hover:text-lime">{t.enlaceCookies}</a></li>
          <li><button type="button" id="cookies-configurar" class="hover:text-lime">{t.cookies.configurar}</button></li>
        </ul>
      </div>
      <p class="mt-6 text-center text-sm">
        © {new Date().getFullYear()} {config.empresa.razonSocial} · {t.derechos}
      </p>
    </footer>
  );
};
