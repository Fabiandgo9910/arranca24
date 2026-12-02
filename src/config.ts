// ÚNICO archivo de datos del negocio: teléfono, WhatsApp, redes, logos y datos legales.
// Los textos de la web están en src/textos/

export const config = {
  nombre: 'ARRANCA 24',
  lema: 'Siempre listos Siempre contigo',
  dominio: 'https://arranca24.com', // sin barra final

  idiomaPorDefecto: 'es',
  idiomas: ['es', 'pt', 'fr', 'it', 'ca'], // cada código necesita su archivo en src/textos/

  telefono: '+34 600 000 000', // como se muestra en la web
  telefonoEnlace: '+34600000000', // para el enlace tel: (sin espacios)
  whatsapp: '34600000000', // con prefijo de país, sin + ni espacios

  // Deja '' las redes que no uses
  redes: {
    Instagram: '',
    Facebook: '',
    TikTok: '',
    LinkedIn: '',
    YouTube: '',
    X: '',
  } as Record<string, string>,

  ga4: 'G-XXXXXXXXXX', // ID de Google Analytics 4 (déjalo así si no usas analítica)

  empresa: {
    razonSocial: 'ARRANCA 24 S.L.',
    cif: 'B00000000',
    direccion: 'Calle Ejemplo 1, 28000 Madrid',
    emailPrivacidad: 'privacidad@arranca24.es',
  },

  // Imágenes (archivos dentro de la carpeta public/)
  imagenes: {
    logo: '/img/logo-horizontal.png',
    logoOscuro: '/img/logo-horizontal-dark.png',
    isotipo: '/img/isotipo.png',
    og: '/img/isotipo.png', // imagen que se ve al compartir el enlace
  },
};
