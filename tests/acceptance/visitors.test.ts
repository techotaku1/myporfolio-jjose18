import { describe, expect, it } from 'vitest';
import { PROFILE } from '@/components/portfolio/constants';
import { loadPage, PAGES, request, WHATSAPP } from './site';

/*
 * What a client relies on. The WhatsApp number, the prices and the messages are
 * written out here instead of imported, so a wrong digit in the app fails a test.
 */
const SERVICES = [
  {
    path: '/landing-pages',
    price: '$850.000 COP',
    minPrice: 850_000,
    delivery: '7 a 10 días hábiles',
    message: 'cotizar una landing page',
  },
  {
    path: '/paginas-web-cali',
    price: '$1.700.000 COP',
    minPrice: 1_700_000,
    delivery: '3 a 4 semanas',
    message: 'cotizar una página web completa',
  },
  {
    path: '/automatizacion-whatsapp',
    price: '$1.200.000 COP',
    minPrice: 1_200_000,
    delivery: '1 a 2 semanas',
    message: 'automatizar la atención por WhatsApp',
  },
];

const CASES = [
  {
    path: '/proyectos/vitaly-skin-care',
    site: 'https://vitaly-skin-care.vercel.app',
  },
  {
    path: '/proyectos/gold-lion-painting',
    site: 'https://lionpaintingservicesfl.com',
  },
  { path: '/proyectos/artiefy', site: 'https://artiefy.com' },
];

const readChats = (links: string[]) =>
  links
    .filter((link) => /wa\.me|whatsapp\.com/iu.test(link))
    .map((link) => new URL(link));

describe.each(PAGES)('the page at %s', (path) => {
  it('renders in Spanish with one main heading', async () => {
    const page = await loadPage(path);

    expect(page.status).toBe(200);
    expect(page.html).toMatch(/<html[^>]* lang="es"/u);
    expect(page.html.match(/<h1\b/gu)).toHaveLength(1);
  });

  it('only opens chats with the owner, with a message already typed', async () => {
    const { links } = await loadPage(path);

    for (const chat of readChats(links)) {
      expect(`${chat.origin}${chat.pathname}`).toBe(WHATSAPP);
      expect(chat.searchParams.get('text')).toMatch(/^Hola Jose David, \S/u);
    }
  });

  it('has no broken link to another page or file of the site', async () => {
    const { links } = await loadPage(path);
    const targets = [
      ...new Set(
        links
          .filter((link) => link.startsWith('/'))
          .map((link) => link.split('#')[0])
      ),
    ];
    const answers = await Promise.all(
      targets.map(async (target) => {
        const response = await request(target ?? '');
        return { target, status: response.status };
      })
    );

    expect(answers).toStrictEqual(
      targets.map((target) => ({ target, status: 200 }))
    );
  });
});

describe('the home page', () => {
  it('says what the owner does and offers a chat', async () => {
    const { text, links } = await loadPage('/');

    expect(text).toContain('Desarrollador web en Cali');
    expect(readChats(links).length).toBeGreaterThanOrEqual(5);
  });

  it('shows every package with its price, its delivery time and its page', async () => {
    const { text, links } = await loadPage('/');

    for (const service of SERVICES) {
      expect(text).toContain(service.price);
      expect(text).toContain(service.delivery);
      expect(links).toContain(service.path);
    }
  });

  it('links to every case, the email address and the profiles', async () => {
    const { links } = await loadPage('/');

    expect(links).toStrictEqual(
      expect.arrayContaining([
        ...CASES.flatMap((item) => [item.path, item.site]),
        `mailto:${PROFILE.email}`,
        'https://github.com/techotaku1',
        'https://www.linkedin.com/in/jjose18/',
      ])
    );
  });
});

describe.each(SERVICES)(
  'the package at $path',
  ({ path, price, minPrice, delivery, message }) => {
    it('shows visitors and search engines the same price', async () => {
      const { text, structuredData } = await loadPage(path);
      const service = structuredData.find(
        (node) => node['@type'] === 'Service'
      );

      expect(text).toContain(`Desde ${price}`);
      expect(text).toContain(delivery);
      expect(service).toMatchObject({
        offers: { priceSpecification: { minPrice, priceCurrency: 'COP' } },
      });
    });

    it('opens every chat with the message of that package', async () => {
      const { links } = await loadPage(path);
      const chats = readChats(links);

      expect(chats.length).toBeGreaterThanOrEqual(3);
      for (const chat of chats) {
        expect(chat.searchParams.get('text')).toContain(message);
      }
    });
  }
);

describe.each(CASES)('the case at $path', ({ path, site }) => {
  it('links to the live site and offers a chat', async () => {
    const { links } = await loadPage(path);

    expect(links).toContain(site);
    expect(readChats(links).length).toBeGreaterThanOrEqual(3);
  });
});

describe('the CV', () => {
  it('downloads as a PDF', async () => {
    const { links } = await loadPage('/cv');
    const response = await request('/cv-jose-david-gonzalez.pdf');

    expect(links).toContain('/cv-jose-david-gonzalez.pdf');
    expect(response.status).toBe(200);
    expect(response.headers.get('content-type')).toBe('application/pdf');
  });
});

describe('addresses that are not pages', () => {
  it.each(['/no-existe', '/proyectos/no-existe', '/es'])(
    'answers 404 at %s',
    async (path) => {
      const response = await request(path);

      expect(response.status).toBe(404);
    }
  );

  // `en` is the routing locale the boilerplate left behind, not a translation.
  it('sends /en to the home, so it has one address', async () => {
    const response = await request('/en');

    expect(response.status).toBe(307);
    expect(
      new URL(response.headers.get('location') ?? '', response.url).pathname
    ).toBe('/');
  });
});
