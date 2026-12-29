'use client';

import { useRef } from 'react';
import { AiSection } from './AiSection';
import { Availability } from './Availability';
import { CV, PROFILE } from './constants';
import { Experience } from './Experience';
import { Footer } from './Footer';
import { HexagonBackground } from './HexagonBackground';
import { SubpageHeader } from './SubpageHeader';
import { usePortfolioMotion } from './usePortfolioMotion';

export function CvLanding() {
  const root = useRef<HTMLDivElement>(null);
  usePortfolioMotion(root);

  return (
    <>
      <HexagonBackground />
      <div className="hbg-content" ref={root}>
        <SubpageHeader />
        <main>
          <section className="cv-intro" id="top">
            <div className="wrap">
              <h1 className="display">Hoja de vida</h1>
              <p className="lead muted">
                {PROFILE.name}, desarrollador full stack en Cali, Colombia.
                Trabajo con React, Next.js, TypeScript y Python, y automatizo
                procesos con inteligencia artificial. Disponible para trabajo
                remoto o para reubicarme en España o Estados Unidos.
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
