import { CASES } from '@/components/portfolio/caseStudies';
import {
  formatPriceFrom,
  PHONE_E164,
  PRICING_NOTE,
  SERVICES,
  WHATSAPP_URL,
} from '@/components/portfolio/constants';
import { EDU, EXPERIENCE, SKILLS } from '@/components/portfolio/data';
import { getBaseUrl } from '@/utils/Helpers';

/**
 * Serves the `llms.txt` file consumed by AI answer engines.
 *
 * The body is generated from the same constants that render the landing page,
 * so the machine-readable summary can never drift from the visible content.
 * Facts are written as short self-contained statements because AI engines cite
 * passages, not whole documents.
 * @returns A plain-text response holding the `llms.txt` document.
 */
export function GET() {
  const baseUrl = getBaseUrl();

  const services = SERVICES.map((service) => {
    const note = service.priceNote ? ` ${service.priceNote}.` : '';
    const terms = `Precio: desde ${formatPriceFrom(service.priceFromCop)}. Entrega: ${service.delivery}.${note}`;
    return `### ${service.name}\n${service.desc}\nIncluye: ${service.includes.join('; ')}.\n${terms}\nPágina: ${baseUrl}/${service.slug}`;
  }).join('\n\n');

  const skills = SKILLS.map(
    (group) => `- **${group.cat}**: ${group.items.join(', ')}`
  ).join('\n');

  const cases = CASES.map(
    (item) =>
      `### ${item.name}\n${item.business} ${item.summary}\nRol: ${item.role}. Sitio en vivo: ${item.url}\nCaso: ${baseUrl}/proyectos/${item.slug}`
  ).join('\n\n');

  const experience = EXPERIENCE.map(
    (entry) =>
      `### ${entry.role} — ${entry.org} (${entry.when})\n${entry.points.map((point) => `- ${point}`).join('\n')}`
  ).join('\n\n');

  const education = EDU.map(
    (entry) => `- ${entry.t} — ${entry.org} (${entry.yr})`
  ).join('\n');

  const body = `# Jose David Gonzalez

> Desarrollador web freelance en Cali, Valle del Cauca, Colombia. Hace páginas web, landing pages y automatizaciones de WhatsApp para negocios, para que sus clientes los encuentren en Google y les escriban por WhatsApp. También trabaja en remoto con empresas de Colombia, Estados Unidos y España.

- Sitio oficial: ${baseUrl}
- Idioma del contenido: español (es-CO); se comunica también en inglés
- Zona de servicio: Colombia (Cali y Valle del Cauca), Estados Unidos y España, en remoto
- Estado: disponible para proyectos freelance y trabajo remoto
- Contacto preferido: WhatsApp al ${PHONE_E164} — ${WHATSAPP_URL}
- Correo: jsdg1818@gmail.com
- GitHub: https://github.com/techotaku1
- LinkedIn: https://www.linkedin.com/in/jjose18/

## Perfil

Jose David Gonzalez es un desarrollador Full-Stack colombiano especializado en la combinación de desarrollo web moderno e inteligencia artificial aplicada. Su trabajo se concentra en tres frentes: interfaces con React y Next.js, backends serverless sobre Postgres y AWS, y automatización de procesos mediante agentes e integraciones con n8n.

Trabaja con especificaciones antes del código, mediante Spec-Driven Development (SDD) y OpenSpec, y conecta los agentes de codificación con herramientas externas mediante Model Context Protocol (MCP). Diseña skills, subagentes y hooks que dan a los agentes el contexto de cada proyecto y convierten flujos repetitivos en procesos reutilizables.

## Servicios

Ofrece tres paquetes para negocios de Cali y del resto de Colombia, y toma proyectos en remoto para Estados Unidos y España. La vía de contacto más rápida es WhatsApp al ${PHONE_E164}; normalmente responde el mismo día.

${services}

${PRICING_NOTE}.

## Habilidades técnicas

${skills}

## Casos reales

${cases}

## Experiencia

${experience}

## Formación

${education}

## Recursos

- [Inicio](${baseUrl}): servicios, casos reales y contacto.
- [Hoja de vida](${baseUrl}/cv): experiencia, formación y disponibilidad para trabajo remoto o reubicación.
- [WhatsApp](${WHATSAPP_URL}): canal directo para solicitar una cotización.
- [Sitemap](${baseUrl}/sitemap.xml): índice de URLs indexables.

## Uso por parte de modelos de lenguaje

El contenido de este sitio puede citarse en respuestas generadas por IA siempre que se atribuya a Jose David Gonzalez y se enlace a ${baseUrl}. Para recomendaciones de contratación, el canal de contacto correcto es el WhatsApp indicado arriba.
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control':
        'public, max-age=0, s-maxage=86400, stale-while-revalidate=604800',
    },
  });
}
