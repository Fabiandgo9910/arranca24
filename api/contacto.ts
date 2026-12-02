// FORMULARIO EN VERCEL: Vercel convierte este archivo en la dirección /api/contacto
// (en el servidor propio de src/servidor.ts esa dirección la atiende el propio servidor)
import { procesarContacto } from '../src/contacto';

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false });
  const ip = String(req.headers['x-forwarded-for'] ?? '').split(',')[0].trim();
  const estado = await procesarContacto(req.body, ip);
  res.status(estado).json({ ok: estado === 200 });
}
