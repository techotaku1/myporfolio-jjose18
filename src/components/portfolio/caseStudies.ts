/** A real client project shown on the home and on its own `/proyectos/[caso]` page. */
type Case = {
  slug: string;
  name: string;
  /** Who the client is and where it works. */
  business: string;
  /** Live site. */
  url: string;
  /** Screenshot under `public/`. */
  image: string;
  imageAlt: string;
  /** One sentence for the case card. */
  summary: string;
  /** What was delivered, described without invented metrics. */
  delivered: readonly string[];
  role: string;
  /** Prefilled WhatsApp text for visitors who want something similar. */
  message: string;
};

export const CASES: readonly Case[] = [
  {
    slug: 'vitaly-skin-care',
    name: 'Vitaly Skin Care',
    business: 'Centro de estética facial en Florida, Estados Unidos.',
    url: 'https://vitaly-skin-care.vercel.app',
    image: '/cases/vitaly-skin-care.jpeg',
    imageAlt:
      'Página de inicio de Vitaly Skin Care con el botón Agendar por WhatsApp',
    summary:
      'Página en español para un centro de estética: cada tratamiento lleva a agendar la cita por WhatsApp.',
    delivered: [
      'Página en español pensada primero para el celular',
      'Tratamientos, quién atiende y cómo funciona una cita',
      'Botón de WhatsApp fijo y en cada sección para agendar',
      'Publicada y funcionando en internet',
    ],
    role: 'Diseño y desarrollo completo',
    message:
      'Hola Jose David, vi la página de Vitaly Skin Care y quiero algo parecido para mi negocio.',
  },
  {
    slug: 'gold-lion-painting',
    name: 'Gold Lion Painting',
    business:
      'Empresa de pintura de casas en Sarasota y Manatee County, Florida.',
    url: 'https://lionpaintingservicesfl.com',
    image: '/cases/gold-lion-painting.jpeg',
    imageAlt:
      'Página de inicio de Gold Lion Painting con el botón para agendar una cotización',
    summary:
      'Sitio para una empresa de pintura, con una página por servicio y por ciudad para aparecer en Google en cada zona.',
    delivered: [
      'Una página por servicio: interiores, exteriores, gabinetes y más',
      'Una página por cada ciudad que atienden',
      'Blog con artículos para atraer visitas desde Google',
      'Botones para agendar una cotización gratis o llamar',
    ],
    role: 'Desarrollo del sitio',
    message:
      'Hola Jose David, vi el caso de Gold Lion Painting y quiero que mi negocio aparezca así en Google.',
  },
  {
    slug: 'artiefy',
    name: 'Artiefy',
    business:
      'Plataforma para convertir ideas en proyectos, con cursos y un guía con inteligencia artificial.',
    url: 'https://artiefy.com',
    image: '/cases/artiefy.jpeg',
    imageAlt: 'Página de inicio de Artiefy con el asistente Artie',
    summary:
      'Plataforma web con cuentas de usuario y un asistente con inteligencia artificial que guía cada proyecto.',
    delivered: [
      'Asistente con inteligencia artificial que guía a cada usuario paso a paso',
      'Secciones de proyectos, educación y planes',
      'Cuentas de usuario con inicio de sesión',
    ],
    role: 'Parte del equipo de desarrollo',
    message:
      'Hola Jose David, vi tu trabajo en Artiefy y quiero una plataforma web para mi proyecto.',
  },
];

/**
 * Finds a case by its page slug.
 * @param slug - The `/proyectos/[caso]` segment.
 * @returns The matching case, or undefined when none has that slug.
 */
export function findCase(slug: string) {
  return CASES.find((item) => item.slug === slug);
}
