import Image from 'next/image';
import Link from 'next/link';
import { CASES } from './caseStudies';

export function Cases() {
  return (
    <section className="sec divider" id="proyectos">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <span className="eyebrow">CASOS REALES</span>
            <h2 className="display" style={{ marginTop: '0.75rem' }}>
              PÁGINAS QUE YA ESTÁN FUNCIONANDO
            </h2>
            <div className="rule" style={{ marginTop: '1rem' }} />
          </div>
          <p className="muted sub">
            Negocios reales que hoy reciben clientes con estas páginas. Puedes
            abrirlas y probarlas tú mismo.
          </p>
        </div>
        <div className="cases">
          {CASES.map((item) => (
            <article className="case-card reveal" key={item.slug}>
              <Image
                src={item.image}
                alt={item.imageAlt}
                width={1280}
                height={800}
                sizes="(min-width: 1000px) 30vw, (min-width: 640px) 50vw, 100vw"
              />
              <h3>
                <Link
                  className="card-link"
                  href={{ pathname: `/proyectos/${item.slug}` }}
                >
                  {item.name}
                </Link>
              </h3>
              <p className="muted">{item.summary}</p>
              <footer>
                <a href={item.url} target="_blank" rel="noopener noreferrer">
                  Ver la página en vivo
                  <span className="visually-hidden">: {item.name}</span>
                </a>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
