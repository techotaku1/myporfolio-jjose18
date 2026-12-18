import Link from 'next/link';
import { PRICING_NOTE, SERVICES, whatsappLink } from './constants';
import { PackageTerms } from './PackageTerms';

export function Services() {
  return (
    <section className="sec divider" id="servicios">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <span className="eyebrow">SERVICIOS</span>
            <h2 className="display" style={{ marginTop: '0.75rem' }}>
              PAQUETES PARA TU NEGOCIO
            </h2>
            <div className="rule" style={{ marginTop: '1rem' }} />
          </div>
          <p className="muted sub">
            Elige el que más se parece a lo que necesitas. Si no estás seguro, escríbeme y lo
            definimos juntos.
          </p>
        </div>
        <div className="packages">
          {SERVICES.map((service) => (
            <article className="package reveal" key={service.slug}>
              <h3>{service.name}</h3>
              <p className="muted">{service.desc}</p>
              <ul className="package-includes">
                {service.includes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <PackageTerms
                priceFromCop={service.priceFromCop}
                delivery={service.delivery}
                priceNote={service.priceNote}
              />
              <footer className="package-actions">
                <a
                  href={whatsappLink(service.message)}
                  className="btn"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Cotizar por WhatsApp
                  <span className="visually-hidden">: {service.name}</span>
                </a>
                <Link href={{ pathname: `/${service.slug}` }}>
                  Ver todo lo que incluye
                  <span className="visually-hidden">: {service.name}</span>
                </Link>
              </footer>
            </article>
          ))}
        </div>
        <p className="muted packages-note">{PRICING_NOTE}.</p>
      </div>
    </section>
  );
}
