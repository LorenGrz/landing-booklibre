import { LogoMark } from './Logo';
import { Arrow } from './Nav';
import { MAIN_ACTION, REPO_URL, asset } from '../lib/site';

// The dealt hero: centred (layout-v4.md). The window is the app's real catalogue screen,
// rising out of the lit frame that holds the page's one effect (silk-folds).
export default function Hero() {
  return (
    <section className="hero hero--centred" data-enter="" aria-labelledby="hero-h">
      <div className="wrap">
        <div className="hero-text">
          <div className="hero__c">
            <span className="pill">
              <span>Proyecto académico grupal</span>
              <span className="muted">UNSAM</span>
            </span>
            <h1 id="hero-h">
              <LogoMark className="logo-mark logo-mark--h1" /> Préstamo de libros entre lectores
            </h1>
            <p className="hero__lead">
              Buscás libros por género, páginas o disponibilidad, los reservás y llevás registro de lo que prestás. Detrás
              corren 3 bases de datos: PostgreSQL, MongoDB y Redis.
            </p>
            <div className="btn-row">
              <a className="btn btn--primary" href={REPO_URL}>
                {MAIN_ACTION}
                <Arrow />
              </a>
              <a className="btn btn--secondary" href="#funciones">
                Ver las funciones
              </a>
            </div>
          </div>
          <div className="hero__window" data-fx="silk-folds" data-fx-seed="7">
            <div className="ly-piece shot">
              <img
                src={asset('screenshot-catalogo.png')}
                alt="Catálogo de BookLibre: filtros por género y los libros más populares"
                width={910}
                height={513}
                fetchPriority="high"
                data-source="client"
                data-subject="BookLibre catalogue screen"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
