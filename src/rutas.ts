// Lista de páginas de la web: cada ruta y la función que crea su HTML.
// La usan el servidor (servidor.ts) y el generador para Vercel (generar.ts).
import { config } from './config';
import { pagina } from './jsx';
import { Inicio } from './paginas/Inicio';
import { Legal } from './paginas/Legal';
import { rutaIdioma } from './componentes/comunes';

export const paginas: Record<string, () => string> = {
  '/privacidad/': () => pagina(Legal({ pagina: 'privacidad' })),
  '/cookies/': () => pagina(Legal({ pagina: 'cookies' })),
};
for (const idioma of config.idiomas) {
  paginas[rutaIdioma(idioma)] = () => pagina(Inicio({ idioma })); // "/", "/pt/", "/fr/"...
}

// ---- SEO: sitemap.xml y robots.txt (se generan con el dominio y los idiomas de config.ts) ----

/** Mapa del sitio: la portada de cada idioma, indicando a Google sus versiones en otros idiomas */
export const sitemap = () => {
  const url = (idioma: string) => config.dominio + rutaIdioma(idioma);
  const alternativas = config.idiomas
    .map((i) => `<xhtml:link rel="alternate" hreflang="${i}" href="${url(i)}"/>`)
    .join('');
  const portadas = config.idiomas.map((i) => `<url><loc>${url(i)}</loc>${alternativas}</url>`).join('');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${portadas}</urlset>\n`;
};

/** Le dice a los buscadores qué pueden visitar y dónde está el sitemap */
export const robots = () => `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${config.dominio}/sitemap.xml\n`;
