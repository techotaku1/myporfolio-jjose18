/** Personal identity and the hero headline for the portfolio landing.
 * Single-language (Spanish) personal site, so this content lives as
 * typed constants rather than i18n message catalogs. */
export const PROFILE = {
  name: 'Jose David Gonzalez',
  email: 'jsdg1818@gmail.com',
  github: 'https://github.com/techotaku1',
  linkedin: 'https://www.linkedin.com/in/jjose18/',
  phone: '+57 324 114 9554',
  location: 'CALI · VALLE DEL CAUCA · CO',
} as const;

/** Public CV served from `public/`, plus the filename the browser saves it as. */
export const CV = {
  href: '/cv-jose-david-gonzalez.pdf',
  filename: 'Hoja de vida - Jose David Gonzalez.pdf',
} as const;

/** `PROFILE.phone` as bare digits, the form `wa.me` links take. */
const PHONE_DIGITS = PROFILE.phone.replaceAll(/\D/gu, '');

/** `PROFILE.phone` in E.164, the format WhatsApp links and structured data expect. */
export const PHONE_E164 = `+${PHONE_DIGITS}`;

/**
 * Builds a WhatsApp link that opens a chat with the owner and `message` already typed.
 * The number is derived from `PROFILE.phone` so the displayed contact and the
 * link can never drift apart.
 * @param message - Text prefilled in the chat box.
 * @returns The `wa.me` deep link.
 */
export function whatsappLink(message: string) {
  return `https://wa.me/${PHONE_DIGITS}?text=${encodeURIComponent(message)}`;
}

/**
 * Prefilled WhatsApp text per call to action. Each one differs, so every chat
 * that arrives shows which button the visitor pressed.
 */
export const WHATSAPP_MESSAGES = {
  general: 'Hola Jose David, vi tu página y quiero cotizar una página web para mi negocio.',
  hero: 'Hola Jose David, quiero una página web que me traiga clientes por WhatsApp.',
  contact: 'Hola Jose David, quiero contarte mi proyecto para que me des una cotización.',
} as const;

/** WhatsApp link with the general message, for the floating button and structured data. */
export const WHATSAPP_URL = whatsappLink(WHATSAPP_MESSAGES.general);

/** URL slug of each service page. */
type ServiceSlug = 'landing-pages' | 'paginas-web-cali' | 'automatizacion-whatsapp';

type Service = {
  slug: ServiceSlug;
  name: string;
  /** One sentence on who the package is for and what it solves. */
  desc: string;
  includes: readonly string[];
  /** "Desde" price shown on the package. Null until the owner sets it. */
  priceFrom: string | null;
  /** Delivery time shown on the package. Null until the owner sets it. */
  delivery: string | null;
  /** Prefilled WhatsApp text for this package. */
  message: string;
};

/** Service packages, used by the home page, the service pages and the structured data. */
export const SERVICES: readonly Service[] = [
  {
    slug: 'landing-pages',
    name: 'Landing page',
    desc: 'Una sola página para vender un servicio o una promoción, con un botón que lleva directo a tu WhatsApp.',
    includes: [
      'Diseño pensado primero para el celular',
      'Botón de WhatsApp con un mensaje listo para cotizar',
      'Textos que explican tu oferta en pocos segundos',
      'Título y descripción preparados para Google',
      'Publicada en internet y funcionando',
    ],
    priceFrom: null,
    delivery: null,
    message: 'Hola Jose David, quiero cotizar una landing page para mi negocio.',
  },
  {
    slug: 'paginas-web-cali',
    name: 'Web para negocio',
    desc: 'La página completa de tu negocio: servicios, fotos, ubicación y citas o pedidos por WhatsApp.',
    includes: [
      'Inicio, servicios, galería y contacto',
      'Botón de WhatsApp en cada servicio, con su propio mensaje',
      'Ubicación con mapa y horario de atención',
      'Datos de tu negocio preparados para Google',
      'Diseño que se ve bien en el celular y en el computador',
    ],
    priceFrom: null,
    delivery: null,
    message: 'Hola Jose David, quiero cotizar una página web completa para mi negocio.',
  },
  {
    slug: 'automatizacion-whatsapp',
    name: 'Automatización de WhatsApp',
    desc: 'Deja de responder a mano lo mismo todos los días: respuestas, recordatorios y registros que se hacen solos.',
    includes: [
      'Revisión de cómo atiendes hoy a tus clientes',
      'Flujo automático conectado a tu WhatsApp',
      'Pruebas con casos reales de tu negocio',
      'Guía corta para que tú o tu equipo lo usen',
    ],
    priceFrom: null,
    delivery: null,
    message: 'Hola Jose David, quiero automatizar la atención por WhatsApp de mi negocio.',
  },
];
