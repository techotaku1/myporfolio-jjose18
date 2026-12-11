'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { AiSection } from './AiSection';
import { Availability } from './Availability';
import { CV, PROFILE } from './constants';
import { Experience } from './Experience';
import { Footer } from './Footer';
import { HexagonBackground } from './HexagonBackground';
import { usePortfolioMotion } from './usePortfolioMotion';

// The home lives at the dynamic `[locale]` segment, so typed routes only accept it as an object.
const HOME = { pathname: '/' };

export function CvLanding() {
  const root = useRef<HTMLDivElement>(null);
  usePortfolioMotion(root);

  return (
    <>
      <HexagonBackground />
      <div className="hbg-content" ref={root}>
        <header className="nav">
          <div className="wrap nav-inner">
            <Link href={HOME} className="logo">
              Jose
              <span>_</span>
              Gonzalez
            </Link>
            <Link className="btn btn-outline" href={HOME}>
              Volver al inicio
            </Link>
          </div>
        </header>
        <main>
          <section className="cv-intro" id="top">
            <div className="wrap">
              <h1 className="display">Hoja de vida</h1>
              <p className="lead muted">
                {PROFILE.name}, desarrollador full stack en Cali, Colombia. Trabajo con React,
                Next.js, TypeScript y Python, y automatizo procesos con inteligencia artificial.
                Disponible para trabajo remoto o para reubicarme en España o Estados Unidos.
              </p>
              <div className="hero-actions">
                <a href={CV.href} download={CV.filename} className="btn">
                  Descargar hoja de vida (PDF)
                </a>
                <a
                  href={PROFILE.linkedin}
                  className="btn btn-secondary"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                </a>
                <a
                  href={PROFILE.github}
                  className="btn btn-secondary"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>
              </div>
            </div>
          </section>
          <Experience />
          <AiSection />
          <Availability />
        </main>
        <Footer />
      </div>
    </>
  );
}
