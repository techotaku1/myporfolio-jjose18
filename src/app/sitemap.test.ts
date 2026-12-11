import { describe, expect, it } from 'vitest';
import { CASES } from '@/components/portfolio/caseStudies';
import { SERVICES } from '@/components/portfolio/constants';
import { getBaseUrl } from '@/utils/Helpers';
import sitemap from './sitemap';

describe(sitemap, () => {
  const urls = sitemap().map((entry) => entry.url);
  const base = getBaseUrl();

  it('lists the home, the CV page, every service page and every case page', () => {
    expect(urls).toStrictEqual(
      expect.arrayContaining([
        base,
        `${base}/cv`,
        ...SERVICES.map((service) => `${base}/${service.slug}`),
        ...CASES.map((item) => `${base}/proyectos/${item.slug}`),
      ]),
    );
  });

  it('lists each URL once', () => {
    expect(new Set(urls).size).toBe(urls.length);
  });
});
