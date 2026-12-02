import type { Textos } from './tipos';

// Textos de la web en este idioma. Para cambiar un texto, edítalo aquí.
export const fr: Textos = {
  idioma: "Français",
  titulo: "ARRANCA 24 | Dépannage routier et batteries à domicile 24h",
  descripcion: "Assistance routière, batteries à domicile, crevaisons et problèmes de démarrage. Service 24/7.",
  menu: ["Services", "À propos", "Contact"],
  lema: ["Vous appelez", "On arrive", "Vous repartez"],
  llamar: "Appeler",
  pedirAsistencia: "Demander une assistance",

  porQueTitulo: "Trois raisons de nous choisir",
  porQue: [
    ["Rapidité", "Nous réduisons au maximum attentes et désagréments."],
    ["Sécurité", "Chaque intervention protège les personnes et le véhicule."],
    ["Proximité", "Accompagnement personnalisé et engagement à chaque intervention."],
  ],

  serviciosTitulo: "Nous réglons sur place, sans remorquage inutile",
  servicios: [
    { titulo: "Batteries à domicile", texto: "Remplacement de batterie où que vous soyez." },
    { titulo: "Installation et vente", texto: "Batteries posées et vendues avec garantie." },
    { titulo: "Problèmes de démarrage", texto: "Diagnostic et solution sur place." },
    { titulo: "Crevaisons", texto: "Aide immédiate pour reprendre la route." },
    { titulo: "Assistance routière", texto: "Autres pannes réparables sans garage." },
    { titulo: "Solutions de mobilité", texto: "Des options pour ne jamais manquer votre destination." },
  ],

  nosotrosTitulo: "Derrière chaque véhicule, il y a une personne et une destination",
  mision: "Mission",
  misionTexto: "Garantir tranquillité, sécurité et confiance pour que chaque client poursuive sa route, avec un accompagnement personnalisé.",
  vision: "Vision",
  visionTexto: "Devenir la marque de référence en assistance routière et batteries, reconnue pour sa rapidité, sa qualité et son humanité.",

  contactoTitulo: "Dites-nous ce qui se passe",
  contactoTexto: "Nous répondons au plus vite.",
  formulario: {
    nombre: "Nom",
    telefono: "Téléphone",
    email: "E-mail",
    servicio: "Service",
    mensaje: "Message",
    acepto: "J'accepte la politique de confidentialité",
    enviar: "Envoyer la demande",
    enviado: "Reçu. Nous vous contactons rapidement.",
    error: "Envoi impossible. Vérifiez les données ou appelez-nous.",
  },

  etiquetas: { disponibilidad: "Disponibilité", servicios: "Services", llamada: "Appel" },

  cookies: { aviso: "Nous utilisons des cookies analytiques pour améliorer le service. Acceptez-vous ?", aceptar: "Accepter", rechazar: "Refuser", configurar: "Paramétrer les cookies" },
  enlacePrivacidad: "Confidentialité",
  enlaceCookies: "Cookies",
  derechos: "Tous droits réservés.",
  saltarAlContenido: "Aller au contenu",
  cambiarTema: "Changer de thème",
  cambiarIdioma: "Langue",
};
