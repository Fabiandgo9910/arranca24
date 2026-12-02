// GENERADOR PARA VERCEL: crea los archivos HTML en la carpeta public/
//   /          → public/index.html
//   /pt/       → public/pt/index.html
//   /cookies/  → public/cookies/index.html ... y public/404.html
// Se ejecuta con "npm run build" (después de compilar CSS y JS).
import fs from 'node:fs';
import path from 'node:path';
import { pagina } from './jsx';
import { Error404 } from './paginas/Legal';
import { paginas, sitemap, robots } from './rutas';

const PUBLIC = path.join(process.cwd(), 'public');

function guardar(archivo: string, html: string) {
  const destino = path.join(PUBLIC, archivo);
  fs.mkdirSync(path.dirname(destino), { recursive: true });
  fs.writeFileSync(destino, html);
  console.log('creado', path.join('public', archivo));
}

for (const [ruta, crear] of Object.entries(paginas)) guardar(path.join(ruta, 'index.html'), crear());
guardar('404.html', pagina(Error404()));
guardar('sitemap.xml', sitemap());
guardar('robots.txt', robots());
