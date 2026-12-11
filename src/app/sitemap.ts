import type { MetadataRoute } from 'next';
import { CASES } from '@/components/portfolio/caseStudies';
import { SERVICES } from '@/components/portfolio/constants';
import { CONTENT_LAST_MODIFIED } from '@/utils/AppConfig';
import { getBaseUrl } from '@/utils/Helpers';

/**
 * Builds the XML sitemap.
 *
 * The public portfolio is published in a single language, so no `alternates`
 * are emitted: advertising routing locales that serve the same Spanish copy
 * would signal duplicate content to search engines.
 * @returns The sitemap entries exposed at `/sitemap.xml`.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getBaseUrl();
  const lastModified = new Date(CONTENT_LAST_MODIFIED);

  return [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: 'monthly',
      priority: 1,
      images: [`${baseUrl}/pic_profile_avatar.jpg`],
    },
    ...SERVICES.map((service) => ({
      url: `${baseUrl}/${service.slug}`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    })),
    ...CASES.map((item) => ({
      url: `${baseUrl}/proyectos/${item.slug}`,
      lastModified,
      changeFrequency: 'yearly' as const,
      priority: 0.7,
      images: [`${baseUrl}${item.image}`],
    })),
    {
      url: `${baseUrl}/cv`,
      lastModified,
      changeFrequency: 'yearly',
      priority: 0.4,
    },
  ];
}
