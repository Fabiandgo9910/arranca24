// ÚNICO archivo de datos del negocio: teléfono, WhatsApp, redes, logos y datos legales.
// Los textos de la web están en src/textos/

export const config = {
  nombre: 'ARRANCA 24',
  lema: 'Siempre listos Siempre contigo',
  dominio: 'https://arranca24.com', // sin barra final

  idiomaPorDefecto: 'es',
  idiomas: ['es', 'pt', 'fr', 'it', 'ca'], // cada código necesita su archivo en src/textos/

  telefono: '+34 672672996', // como se muestra en la web
  telefonoEnlace: '+34672672996', // para el enlace tel: (sin espacios)
  whatsapp: '34672672996', // con prefijo de país, sin + ni espacios

  // Deja '' las redes que no uses
  redes: {
    Instagram: 'https://www.instagram.com/arranca24.sl/',
    Facebook: 'https://www.facebook.com/profile.php?id=61597074064807',
    TikTok: 'https://www.tiktok.com/@arranca24.sl?is_from_webapp=1&sender_device=pc',
    LinkedIn: 'https://www.linkedin.com/in/arranca-sl-arranca-238073454 ',
    YouTube: '',
    X: '',
  } as Record<string, string>,

  ga4: 'G-1KPHNZB6WX', // ID de Google Analytics 4 (déjalo así si no usas analítica)

  empresa: {
    razonSocial: 'Mdnl Cars S.L.',
    cif: 'B22551782',
    direccion: 'Camino de la Boca Alta 35, 28500, Arganda del Rey, Madrid',
    emailPrivacidad: 'arranca24.sl@gmail.com',
  },

  // Imágenes (archivos dentro de la carpeta public/)
  imagenes: {
    logo: '/img/logo-horizontal.png',
    logoOscuro: '/img/logo-horizontal-dark.png',
    isotipo: '/img/isotipo.png',
    og: '/img/isotipo.png', // imagen que se ve al compartir el enlace
  },
};
