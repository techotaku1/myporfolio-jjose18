import Image from 'next/image';
import { PROFILE, WHATSAPP_MESSAGES, whatsappLink } from './constants';

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-bg" />
      <div className="wrap hero-grid">
        <div>
          <div className="hero-intro enter">
            <div className="avatar">
              <span className="avatar-ring" aria-hidden="true" />
              <Image
                src="/pic_profile_avatar.jpg"
                alt={PROFILE.name}
                width={120}
                height={120}
                loading="eager"
                className="avatar-img"
              />
            </div>
            <span className="hero-tagline">{PROFILE.name}</span>
          </div>
          <h1 className="display hero-title">
            Desarrollador web en Cali: páginas que te traen clientes por
            WhatsApp
          </h1>
          <p className="lead enter">
            Hago páginas web para negocios de Cali y del resto de Colombia. Tus
            clientes entienden lo que ofreces, te encuentran en Google y te
            escriben por WhatsApp con un solo toque.
          </p>
          <div className="hero-actions enter">
            <a
              href={whatsappLink(WHATSAPP_MESSAGES.hero)}
              className="btn"
              target="_blank"
              rel="noopener noreferrer"
            >
              Cotiza por WhatsApp
            </a>
            <a href="#servicios" className="btn btn-secondary">
              Ver servicios
            </a>
            <p className="hero-note muted">
              Normalmente respondo el mismo día.
            </p>
          </div>
        </div>

        {/* Keeps the `console` class so the hero entrance in usePortfolioMotion still animates it. */}
        <figure className="console hero-proof enter">
          <span className="corner tl" aria-hidden="true" />
          <span className="corner tr" aria-hidden="true" />
          <span className="corner bl" aria-hidden="true" />
          <span className="corner br" aria-hidden="true" />
          <Image
            src="/cases/vitaly-skin-care.jpeg"
            alt="Página de Vitaly Skin Care con el botón Agendar por WhatsApp"
            width={1280}
            height={800}
            sizes="(min-width: 940px) 40vw, 100vw"
            preload
          />
          <figcaption>
            Vitaly Skin Care, centro de estética facial: la página lleva a cada
            clienta a agendar su cita por WhatsApp.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
