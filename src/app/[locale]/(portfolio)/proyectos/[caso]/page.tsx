import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { CASES, findCase } from '@/components/portfolio/caseStudies';
import { whatsappLink } from '@/components/portfolio/constants';
import { Footer } from '@/components/portfolio/Footer';
import { HexagonBackground } from '@/components/portfolio/HexagonBackground';
import { SubpageHeader } from '@/components/portfolio/SubpageHeader';
import { WhatsAppButton } from '@/components/portfolio/WhatsAppButton';
import { getBaseUrl } from '@/utils/Helpers';

const BASE_URL = getBaseUrl();

type CasePageProps = { params: Promise<{ caso: string }> };

export function generateStaticParams() {
  return CASES.map((item) => ({ caso: item.slug }));
}

export async function generateMetadata(
  props: CasePageProps
): Promise<Metadata> {
  const { caso } = await props.params;
  const item = findCase(caso);
  if (!item) {
    return {};
  }
  const url = `${BASE_URL}/proyectos/${item.slug}`;
  return {
    title: `${item.name}: caso real`,
    description: item.summary,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      locale: 'es_CO',
      url,
      title: `${item.name}: caso real | Jose David Gonzalez`,
      description: item.summary,
      images: [
        {
          url: `${BASE_URL}${item.image}`,
          width: 1280,
          height: 800,
          alt: item.imageAlt,
        },
      ],
    },
  };
}

export default async function CasePage(props: CasePageProps) {
  const { caso } = await props.params;
  const item = findCase(caso);
  if (!item) {
    notFound();
  }
  const quote = whatsappLink(item.message);

  return (
    <>
      <HexagonBackground />
      <div className="hbg-content">
        <SubpageHeader />
        <main className="subpage">
          <section className="wrap subpage-intro">
            <p className="subpage-kicker">Caso real</p>
            <h1 className="display">{item.name}</h1>
            <p className="lead muted">{item.summary}</p>
            <div className="hero-actions">
              <a
                href={quote}
                className="btn"
                target="_blank"
                rel="noopener noreferrer"
              >
                Quiero algo así
              </a>
              <a
                href={item.url}
                className="btn btn-secondary"
                target="_blank"
                rel="noopener noreferrer"
              >
                Ver la página en vivo
              </a>
            </div>
          </section>
          <figure className="wrap case-shot">
            <Image
              src={item.image}
              alt={item.imageAlt}
              width={1280}
              height={800}
              sizes="(min-width: 1240px) 1140px, 100vw"
              preload
            />
            <figcaption className="muted">
              Captura de la página en vivo.
            </figcaption>
          </figure>
          <section className="wrap subpage-section">
            <h2>Qué se entregó</h2>
            <ul className="package-includes">
              {item.delivered.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            <p className="muted">
              Cliente: {item.business} Mi papel: {item.role}.
            </p>
          </section>
          <section className="wrap cta-band">
            <h2>¿Quieres una página así para tu negocio?</h2>
            <p className="muted">
              Cuéntame qué vendes y a quién le vendes. Te digo qué haría falta y
              cuánto cuesta.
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
      <WhatsAppButton message={item.message} />
    </>
  );
}
