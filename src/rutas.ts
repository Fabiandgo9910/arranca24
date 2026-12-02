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
