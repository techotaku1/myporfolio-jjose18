type Node = Record<string, unknown> & { '@type': string };

/** The owner's WhatsApp number, written out so a wrong digit in the app fails a test. */
export const WHATSAPP = 'https://wa.me/573241149554';

/** Every page a client or a recruiter can land on from Google. */
export const PAGES = [
  '/',
  '/landing-pages',
  '/paginas-web-cali',
  '/automatizacion-whatsapp',
  '/proyectos/vitaly-skin-care',
  '/proyectos/gold-lion-painting',
  '/proyectos/artiefy',
  '/cv',
];

/**
 * Requests a path of the running site, without following redirects.
 * @param path Path starting with a slash.
 * @returns The raw response.
 */
export const request = async (path: string) =>
  await fetch(new URL(path, process.env.ACCEPTANCE_URL), {
    redirect: 'manual',
  });

const decode = (html: string) =>
  html
    .replaceAll('&quot;', '"')
    .replaceAll('&#x27;', "'")
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>')
    .replaceAll('&amp;', '&');

const fetchPage = async (path: string) => {
  const response = await request(path);
  const html = await response.text();
  const text = decode(
    html
      .replaceAll(
        /<script\b[\s\S]*?<\/script>|<style\b[\s\S]*?<\/style>/gu,
        ' '
      )
      // React separates neighbouring strings with an empty comment.
      .replaceAll('<!-- -->', '')
      .replaceAll(/<[^>]+>/gu, ' ')
  ).replaceAll(/\s+/gu, ' ');

  return {
    status: response.status,
    html,
    text,
    links: (html.match(/(?<=<a\b[^>]*\shref=")[^"]*/gu) ?? []).map((link) =>
      decode(link)
    ),
    structuredData: (
      html.match(
        /(?<=<script type="application\/ld\+json">)[\s\S]*?(?=<\/script>)/gu
      ) ?? []
    ).flatMap((json) => {
      const data: Node & { '@graph'?: Node[] } = JSON.parse(json);
      return data['@graph'] ?? [data];
    }),
  };
};

const pages = new Map<string, ReturnType<typeof fetchPage>>();

/**
 * Loads a page the way a crawler, or a visitor without JavaScript, gets it.
 * Each test file asks the server for a page once: every page is static.
 * @param path Path starting with a slash.
 * @returns The status, the HTML, its links, its visible text and its structured data.
 */
export const loadPage = async (path: string) => {
  const page = pages.get(path) ?? fetchPage(path);
  pages.set(path, page);
  return await page;
};

/**
 * Reads the content of a page's `<meta>` or `<link>` tag.
 * @param html The page's HTML.
 * @param name The `name`, `property` or `rel` of the tag.
 * @returns The tag's `content` or `href`, or an empty string when the page has none.
 */
export const readTag = (html: string, name: string) => {
  const value = new RegExp(
    `(?<=<(?:meta|link) (?:name|property|rel)="${name}" (?:content|href)=")[^"]*`,
    'u'
  );
  return decode(value.exec(html)?.[0] ?? '');
};
