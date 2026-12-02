// Forma que tiene el texto de cada idioma. Si añades un texto nuevo, añádelo aquí y en cada idioma.
export interface Textos {
  idioma: string; // nombre del idioma en su idioma ("Español")
  titulo: string; // título de la pestaña del navegador
  descripcion: string; // descripción para Google
  menu: [string, string, string]; // Servicios, Nosotros, Contacto
  lema: string[]; // las 3 frases grandes: ["Llamas", "Llegamos", "Arrancas"]
  llamar: string; // "Llamar ahora"
  pedirAsistencia: string; // mensaje inicial de WhatsApp

  porQueTitulo: string;
  porQue: [string, string][]; // 3 razones: [título, texto]

  serviciosTitulo: string;
  servicios: { titulo: string; texto: string }[]; // 6 servicios

  nosotrosTitulo: string;
  mision: string;
  misionTexto: string;
  vision: string;
  visionTexto: string;

  contactoTitulo: string;
  contactoTexto: string;
  formulario: {
    nombre: string;
    telefono: string;
    email: string;
    servicio: string;
    mensaje: string;
    acepto: string;
    enviar: string;
    enviado: string;
    error: string;
  };

  etiquetas: { disponibilidad: string; servicios: string; llamada: string };

  cookies: { aviso: string; aceptar: string; rechazar: string; configurar: string };
  enlacePrivacidad: string;
  enlaceCookies: string;
  derechos: string;
  saltarAlContenido: string;
  cambiarTema: string;
  cambiarIdioma: string;
}
