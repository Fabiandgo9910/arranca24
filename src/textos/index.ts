import type { Textos } from './tipos';
import { es } from './es';
import { pt } from './pt';
import { fr } from './fr';
import { it } from './it';
import { ca } from './ca';

// Para añadir un idioma: crea src/textos/xx.ts, impórtalo aquí y añade su código a "idiomas" en src/config.ts
export const TEXTOS: Record<string, Textos> = { es, pt, fr, it, ca };
export type { Textos };
