// SERVIDOR WEB (Node.js + TypeScript)
//   · Genera las páginas HTML a partir de los archivos .tsx
//   · Sirve los archivos de la carpeta public/ (imágenes, fuentes, css y js)
//   · Recibe el formulario en POST /api/contacto
// Arranque: "npm run dev" (desarrollo) o "npm start" (producción)

import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { config } from './config';
import { pagina } from './jsx';
import { Inicio } from './paginas/Inicio';
import { Legal, Error404 } from './paginas/Legal';
import { rutaIdioma } from './componentes/comunes';
import { procesarContacto } from './contacto';

// Lee el archivo .env (si existe). En producción las variables las da el hosting.
try {
  process.loadEnvFile();
} catch {}

const PUERTO = Number(process.env.PORT) || 3000;
const CARPETA_PUBLIC = path.join(process.cwd(), 'public');

// ---- Páginas: cada ruta devuelve su HTML ----
const paginas: Record<string, () => string> = {
  '/privacidad/': () => pagina(Legal({ pagina: 'privacidad' })),
  '/cookies/': () => pagina(Legal({ pagina: 'cookies' })),
};
for (const idioma of config.idiomas) {
  paginas[rutaIdioma(idioma)] = () => pagina(Inicio({ idioma })); // "/", "/pt/", "/fr/"...
}

// Tipos de archivo que sirve la carpeta public/
const TIPOS: Record<string, string> = {
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.ttf': 'font/ttf',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
};

function enviar(res: http.ServerResponse, estado: number, tipo: string, contenido: string) {
  res.writeHead(estado, { 'Content-Type': tipo, 'Cache-Control': 'no-cache' });
  res.end(contenido);
}

// Lee el cuerpo de una petición POST (máximo 20 KB)
function leerCuerpo(req: http.IncomingMessage): Promise<unknown> {
  return new Promise((resolver) => {
    let texto = '';
    req.on('data', (trozo) => {
      texto += trozo;
      if (texto.length > 20_000) req.destroy();
    });
    req.on('end', () => {
      try {
        resolver(JSON.parse(texto));
      } catch {
        resolver({});
      }
    });
    req.on('close', () => resolver({}));
  });
}

async function atender(req: http.IncomingMessage, res: http.ServerResponse) {
  // Cabeceras de seguridad básicas
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');

  let ruta = decodeURIComponent(new URL(req.url ?? '/', 'http://localhost').pathname);

  // 1) Formulario
  if (req.method === 'POST' && ruta === '/api/contacto') {
    const ip = String(req.headers['x-forwarded-for'] ?? req.socket.remoteAddress ?? '').split(',')[0].trim();
    const estado = await procesarContacto(await leerCuerpo(req), ip);
    return enviar(res, estado, 'application/json', JSON.stringify({ ok: estado === 200 }));
  }
  if (req.method !== 'GET') return enviar(res, 405, 'text/plain', 'Método no permitido');

  // 2) Páginas (/pt y /pt/ son lo mismo)
  if (!path.extname(ruta) && !ruta.endsWith('/')) ruta += '/';
  const crearPagina = paginas[ruta];
  if (crearPagina) return enviar(res, 200, 'text/html; charset=utf-8', crearPagina());

  // 3) Archivos de public/ (con protección para no salir de esa carpeta)
  const archivo = path.join(CARPETA_PUBLIC, ruta);
  if (archivo.startsWith(CARPETA_PUBLIC + path.sep) && fs.existsSync(archivo) && fs.statSync(archivo).isFile()) {
    // El navegador pregunta si el archivo cambió (ETag) y, si no, no lo vuelve a descargar
    const info = fs.statSync(archivo);
    const etag = `W/"${info.size}-${Math.round(info.mtimeMs)}"`;
    if (req.headers['if-none-match'] === etag) {
      res.writeHead(304, { ETag: etag });
      return res.end();
    }
    res.writeHead(200, {
      'Content-Type': TIPOS[path.extname(archivo)] ?? 'application/octet-stream',
      'Cache-Control': 'no-cache',
      ETag: etag,
    });
    return fs.createReadStream(archivo).pipe(res);
  }

  // 4) No existe
  enviar(res, 404, 'text/html; charset=utf-8', pagina(Error404()));
}

const servidor = http.createServer((req, res) => {
  // Si algo falla, respondemos error 500 en vez de apagar el servidor
  atender(req, res).catch((error) => {
    console.error('Error:', error);
    if (!res.headersSent) enviar(res, 500, 'text/plain; charset=utf-8', 'Error del servidor');
  });
});

servidor.listen(PUERTO, () => console.log(`Web lista en http://localhost:${PUERTO}`));
