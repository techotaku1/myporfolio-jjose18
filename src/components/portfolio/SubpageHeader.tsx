import Link from 'next/link';

// The home lives at the dynamic `[locale]` segment, so typed routes only accept it as an object.
const HOME = { pathname: '/' };

/**
 * Header for pages other than the home: the logo and a way back to it.
 * @returns The page header.
 */
export function SubpageHeader() {
  return (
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
  );
}
