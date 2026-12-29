import { afterEach, describe, expect, it, vi } from 'vitest';
import { PROFILE } from '@/components/portfolio/constants';
import { loadPage, PAGES, readTag, request, WHATSAPP } from './site';

/*
 * Mistakes here are invisible in a browser: the page looks fine while it drops
 * out of search results or loses its picture when someone shares it.
 *
 * The site takes its public address from the environment, so these tests compare
 * against the one the running server uses. The last test covers production's.
 */
const readOrigin = async () => {
  const { html } = await loadPage('/');
  return new URL(readTag(html, 'canonical')).origin;
};

describe.each(PAGES)('the metadata at %s', (path) => {
  it('names the page and its only address', async () => {
    const origin = await readOrigin();
    const { html } = await loadPage(path);

    expect(html).toMatch(/<title>[^<]{10,}<\/title>/u);
    expect(readTag(html, 'description').length).toBeGreaterThan(50);
    expect(readTag(html, 'canonical')).toBe(
      path === '/' ? origin : `${origin}${path}`
    );
    // All the copy is in Spanish. Announcing translations would be duplicate content.
    expect(html).not.toMatch(/hreflang/iu);
  });

  it('lets search engines in and keeps the Search Console token', async () => {
    const { html } = await loadPage(path);

    expect(html).not.toMatch(/noindex/iu);
    expect(readTag(html, 'google-site-verification')).toBe(
      'AGpNPOb2L1Z4p1pOdNGsInrVPMiVKBk020FAa0TxGV0'
    );
  });
});

describe('the home page', () => {
  it('has a social card that loads', async () => {
    const { html } = await loadPage('/');
    const card = new URL(readTag(html, 'og:image'));
    const response = await request(`${card.pathname}${card.search}`);

    expect(response.status).toBe(200);
    expect(response.headers.get('content-type')).toBe('image/png');
  });

  it('tells search engines how to reach the business', async () => {
    const { structuredData } = await loadPage('/');
    const business = structuredData.find(
      (node) => node['@type'] === 'ProfessionalService'
    );

    expect(business).toMatchObject({
      telephone: '+573241149554',
      email: PROFILE.email,
      address: { addressLocality: 'Cali', addressCountry: 'CO' },
      contactPoint: { url: expect.stringContaining(`${WHATSAPP}?text=`) },
    });
  });
});

describe('crawler files', () => {
  it('robots.txt lets search and AI crawlers read everything but the API', async () => {
    const origin = await readOrigin();
    const response = await request('/robots.txt');
    const robots = await response.text();

    for (const crawler of ['*', 'GPTBot', 'ClaudeBot', 'PerplexityBot']) {
      expect(robots).toContain(`User-Agent: ${crawler}\n`);
    }
    expect(new Set(robots.match(/^Disallow:.*$/gmu))).toStrictEqual(
      new Set(['Disallow: /api/'])
    );
    expect(robots).toContain(`Sitemap: ${origin}/sitemap.xml`);
  });

  it('the sitemap lists every page and only images that exist', async () => {
    const origin = await readOrigin();
    const response = await request('/sitemap.xml');
    const sitemap = await response.text();
    const pages = sitemap.match(/(?<=<loc>)[^<]+/gu) ?? [];
    const images = sitemap.match(/(?<=<image:loc>)[^<]+/gu) ?? [];

    expect(pages.toSorted()).toStrictEqual(
      PAGES.map((path) =>
        path === '/' ? origin : `${origin}${path}`
      ).toSorted()
    );
    expect(images.length).toBeGreaterThan(0);

    const statuses = await Promise.all(
      images.map(async (image) => {
        const file = await request(new URL(image).pathname);
        return file.status;
      })
    );
    expect(new Set(statuses)).toStrictEqual(new Set([200]));
  });

  it('llms.txt gives AI assistants the contact details and every page', async () => {
    const origin = await readOrigin();
    const response = await request('/llms.txt');
    const body = await response.text();

    expect(response.headers.get('content-type')).toBe(
      'text/plain; charset=utf-8'
    );
    expect(body).toContain(`${WHATSAPP}?text=`);
    expect(body).toContain(PROFILE.email);
    for (const path of PAGES) {
      expect(body).toContain(path === '/' ? origin : `${origin}${path}`);
    }
  });
});

describe('the public address', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.resetModules();
  });

  it('is the domain Search Console verified, unless the environment names another', async () => {
    vi.stubEnv('NODE_ENV', 'production');
    vi.stubEnv('DATABASE_URL', 'postgresql://unused:unused@localhost:1/unused');
    vi.stubEnv('NEXT_PUBLIC_APP_URL', undefined);
    vi.resetModules();
    const { getBaseUrl } = await import('@/utils/Helpers');

    expect(getBaseUrl()).toBe('https://josedavid-portfolio.vercel.app');
  });
});
