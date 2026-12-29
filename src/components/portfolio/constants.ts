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
  general:
    'Hola Jose David, vi tu página y quiero cotizar una página web para mi negocio.',
  hero: 'Hola Jose David, quiero una página web que me traiga clientes por WhatsApp.',
  contact:
    'Hola Jose David, quiero contarte mi proyecto para que me des una cotización.',
} as const;

/** WhatsApp link with the general message, for the floating button and structured data. */
export const WHATSAPP_URL = whatsappLink(WHATSAPP_MESSAGES.general);

/** URL slug of each service page. */
export type ServiceSlug =
  | 'landing-pages'
  | 'paginas-web-cali'
  | 'automatizacion-whatsapp';

type Service = {
  slug: ServiceSlug;
  name: string;
  /** One sentence on who the package is for and what it solves. */
  desc: string;
  includes: readonly string[];
  /** Lowest price of the package, in Colombian pesos. Shown as "Desde" and sent as `minPrice`. */
  priceFromCop: number;
  /** Delivery time, counted from when the client sends texts and photos. */
  delivery: string;
  /** Cost kept out of the price, shown under it. Null when there is none. */
  priceNote: string | null;
  /** Prefilled WhatsApp text for this package. */
  message: string;
  /** H1 of the service page, written for the search the page answers. */
  headline: string;
  /** Opening paragraph of the service page. */
  intro: string;
  /** Kinds of business the package fits. */
  forWho: readonly string[];
  metaTitle: string;
  metaDescription: string;
  /** Slugs of real cases that show this package. */
  relatedCases: readonly string[];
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
    priceFromCop: 850_000,
    delivery: '7 a 10 días hábiles',
    priceNote: null,
    message:
      'Hola Jose David, quiero cotizar una landing page para mi negocio.',
    headline: 'Landing pages que llevan a tus clientes directo a WhatsApp',
    intro:
      'Una sola página, clara y rápida, para vender un servicio, lanzar una promoción o recibir pedidos. Quien la visita entiende lo que ofreces y te escribe por WhatsApp con un toque.',
    forWho: [
      'Negocios que pautan en Instagram, Facebook o Google y necesitan a dónde mandar la gente',
      'Profesionales que venden un solo servicio: estética, asesorías, clases, consultorías',
      'Lanzamientos y promociones con fecha límite',
    ],
    metaTitle: 'Landing pages con botón de WhatsApp',
    metaDescription:
      'Landing pages para negocios de Cali y Colombia: una página clara, rápida en el celular y con un botón que lleva a tus clientes directo a tu WhatsApp.',
    relatedCases: ['vitaly-skin-care'],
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
    priceFromCop: 1_700_000,
    delivery: '3 a 4 semanas',
    priceNote: null,
    message:
      'Hola Jose David, quiero cotizar una página web completa para mi negocio.',
    headline: 'Páginas web para negocios en Cali',
    intro:
      'La página completa de tu negocio: lo que ofreces, fotos, ubicación, horario y un botón de WhatsApp en cada servicio. Hecha para que te encuentren en Google cuando buscan lo que vendes en Cali.',
    forWho: [
      'Negocios con local en Cali: restaurantes, salones, consultorios, talleres, tiendas',
      'Empresas de servicios que quieren aparecer en Google por cada servicio y cada zona',
      'Negocios que hoy solo tienen Instagram y quieren una página propia',
    ],
    metaTitle: 'Páginas web para negocios en Cali',
    metaDescription:
      'Diseño de páginas web para negocios en Cali: servicios, fotos, ubicación y WhatsApp, pensadas para el celular y para aparecer en Google.',
    relatedCases: ['gold-lion-painting', 'vitaly-skin-care'],
  },
  {
    slug: 'automatizacion-whatsapp',
    name: 'Automatización de WhatsApp',
    desc: 'Deja de responder a mano lo mismo todos los días: respuestas, recordatorios y registros que se hacen solos.',
    includes: [
      'Revisión de cómo atiendes hoy a tus clientes',
      'Flujo automático hecho con n8n y conectado a tu WhatsApp',
      'Pruebas con casos reales de tu negocio',
      'Guía corta para que tú o tu equipo lo usen',
    ],
    priceFromCop: 1_200_000,
    delivery: '1 a 2 semanas',
    priceNote: 'Lo que Meta cobra por los mensajes de WhatsApp va aparte',
    message:
      'Hola Jose David, quiero automatizar la atención por WhatsApp de mi negocio.',
    headline: 'Automatización de WhatsApp para tu negocio',
    intro:
      'Si todos los días respondes las mismas preguntas, confirmas citas a mano o copias pedidos a una hoja de cálculo, eso se puede automatizar. Tú atiendes lo importante y lo repetitivo se hace solo.',
    forWho: [
      'Negocios que reciben muchas preguntas repetidas por WhatsApp',
      'Consultorios y salones que confirman o recuerdan citas a mano',
      'Tiendas que anotan pedidos uno por uno',
    ],
    metaTitle: 'Automatización de WhatsApp para negocios',
    metaDescription:
      'Automatiza la atención por WhatsApp de tu negocio: respuestas a preguntas frecuentes, recordatorios de citas y registro de pedidos, sin hacerlo a mano.',
    relatedCases: [],
  },
];

/** Caveat shown once under the packages: when delivery starts and how the final price is set. */
export const PRICING_NOTE =
  'Los tiempos cuentan desde que me envías textos y fotos. El precio final depende de lo que necesites; te lo confirmo por WhatsApp';

/**
 * Formats a price in Colombian pesos the way the site shows it.
 * @param cop - Amount in pesos, without decimals.
 * @returns The amount with dot thousands separators, e.g. `$850.000 COP`.
 */
export function formatPriceFrom(cop: number) {
  const digits = String(Math.trunc(cop)).replaceAll(/\B(?=(?:\d{3})+$)/gu, '.');
  return `$${digits} COP`;
}

/**
 * Builds the schema.org `Offer` of a package, carrying its lowest price.
 * @param service - The package.
 * @returns An `Offer` whose price specification holds `minPrice` in COP.
 */
export function serviceOffer(service: Pick<Service, 'priceFromCop'>) {
  return {
    '@type': 'Offer',
    priceCurrency: 'COP',
    priceSpecification: {
      '@type': 'PriceSpecification',
      minPrice: service.priceFromCop,
      priceCurrency: 'COP',
    },
  };
}

/** How a project goes, from the first message to the published page. */
export const PROCESS_STEPS = [
  'Me escribes por WhatsApp y me cuentas qué vendes y a quién.',
  'Te propongo qué llevaría la página, el precio y la fecha de entrega.',
  'La construyo y la revisas antes de publicarla.',
  'La publico y te explico cómo pedir cambios.',
] as const;

/**
 * Finds a service package by its page slug.
 * @param slug - The service page slug.
 * @returns The matching package.
 * @throws {Error} When no package has that slug.
 */
export function getService(slug: ServiceSlug) {
  const service = SERVICES.find((item) => item.slug === slug);
  if (!service) {
    throw new Error(`Unknown service: ${slug}`);
  }
  return service;
}
