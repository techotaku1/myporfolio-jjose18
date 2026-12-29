import type { Metadata } from 'next';
import Link from 'next/link';
import { getBaseUrl } from '@/utils/Helpers';
import { findCase } from './caseStudies';
import type { ServiceSlug } from './constants';
import {
  getService,
  PRICING_NOTE,
  PROCESS_STEPS,
  serviceOffer,
  whatsappLink,
} from './constants';
import { Footer } from './Footer';
import { HexagonBackground } from './HexagonBackground';
import { PackageTerms } from './PackageTerms';
import { SubpageHeader } from './SubpageHeader';
import { WhatsAppButton } from './WhatsAppButton';

const BASE_URL = getBaseUrl();

/**
 * Builds the metadata of a service page from its package.
 * @param slug - The service page slug.
 * @returns Title, description, canonical URL and Open Graph data.
 */
export function serviceMetadata(slug: ServiceSlug): Metadata {
  const service = getService(slug);
  const url = `${BASE_URL}/${slug}`;
  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      locale: 'es_CO',
      url,
      title: `${service.metaTitle} | Jose David Gonzalez`,
      description: service.metaDescription,
    },
  };
}

/**
 * Service page: who the package is for, what it includes, how the work goes and real cases.
 * @param props - `slug` picks the package.
 * @returns The full page.
 */
export function ServiceLanding(props: { slug: ServiceSlug }) {
  const service = getService(props.slug);
  const quote = whatsappLink(service.message);
  const cases = service.relatedCases.flatMap((slug) => findCase(slug) ?? []);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.metaTitle,
    serviceType: service.name,
    description: service.metaDescription,
    url: `${BASE_URL}/${service.slug}`,
    provider: { '@id': `${BASE_URL}/#service` },
    areaServed: [
      { '@type': 'City', name: 'Cali' },
      { '@type': 'Country', name: 'Colombia' },
    ],
    offers: serviceOffer(service),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replaceAll('<', '\\u003c'),
        }}
      />
      <HexagonBackground />
      <div className="hbg-content">
        <SubpageHeader />
        <main className="subpage">
          <section className="wrap subpage-intro">
            <p className="subpage-kicker">{service.name}</p>
            <h1 className="display">{service.headline}</h1>
            <p className="lead muted">{service.intro}</p>
            <div className="hero-actions">
              <a
                href={quote}
                className="btn"
                target="_blank"
                rel="noopener noreferrer"
              >
                Cotizar por WhatsApp
              </a>
            </div>
          </section>
          <section className="wrap subpage-section">
            <h2>Para quién es</h2>
            <ul className="package-includes">
              {service.forWho.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </section>
          <section className="wrap subpage-section">
            <h2>Qué incluye</h2>
            <ul className="package-includes">
              {service.includes.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            <PackageTerms
              priceFromCop={service.priceFromCop}
              delivery={service.delivery}
              priceNote={service.priceNote}
            />
            <p className="muted packages-note">{PRICING_NOTE}.</p>
          </section>
          <section className="wrap subpage-section">
            <h2>Cómo trabajamos</h2>
            <ol className="process-steps">
              {PROCESS_STEPS.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </section>
          {cases.length > 0 ? (
            <section className="wrap subpage-section">
              <h2>Casos reales</h2>
              <ul className="related-cases">
                {cases.map((item) => (
                  <li key={item.slug}>
                    <Link href={{ pathname: `/proyectos/${item.slug}` }}>
                      {item.name}
                    </Link>
                    <span className="muted">{item.summary}</span>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
          <section className="wrap cta-band">
            <h2>¿Hablamos de tu negocio?</h2>
            <p className="muted">
              Escríbeme por WhatsApp con lo que necesitas. Normalmente respondo
              el mismo día.
            </p>
            <a
              href={quote}
              className="btn"
              target="_blank"
              rel="noopener noreferrer"
            >
              Cotizar por WhatsApp
            </a>
          </section>
        </main>
        <Footer />
      </div>
      <WhatsAppButton message={service.message} />
    </>
  );
}
