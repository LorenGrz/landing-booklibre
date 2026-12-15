import type { ReactNode } from 'react';
import type { CSSVars } from '../lib/site';

// features-2x2 on a dark page (sections-library.md): the card's box, a flush panel on the dealt card
// ground (fluted-glass, lit with the sky palette, held still), one fragment or diagram per panel.
const PANEL_PALETTE = JSON.stringify({ bg: '#c6d3df', surface: '#d6e0e9', ink: '#25303a', accent: '#3f6a92' });
const PANEL_PARAMS = JSON.stringify({ drift: 0, speed: 0 });

const API_DIAGRAM = JSON.stringify({
  layout: 'hub',
  alt: 'La API en Spring Boot sirve REST, documentado con Swagger UI, y GraphQL con Netflix DGS.',
  center: { label: 'Spring Boot', icon: 'spring' },
  spokes: [
    { label: 'REST', icon: 'ui:globe' },
    { label: 'Swagger UI', icon: 'swagger' },
    { label: 'GraphQL', icon: 'graphql' },
    { label: 'Netflix DGS', icon: 'netflix' },
  ],
});

function BookGlyph() {
  return (
    <svg className="ui-icon" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M2.5 3.5h4A1.5 1.5 0 0 1 8 5v8a1.5 1.5 0 0 0-1.5-1.5h-4z" />
      <path d="M13.5 3.5h-4A1.5 1.5 0 0 0 8 5v8a1.5 1.5 0 0 1 1.5-1.5h4z" />
    </svg>
  );
}

function Card({ title, body, seed, children }: { title: string; body: string; seed: number; children: ReactNode }) {
  return (
    <article className="card card--row span-6 m-nolift">
      <h3>{title}</h3>
      <p>{body}</p>
      <div
        className="panel panel--flush"
        data-fx="fluted-glass"
        data-fx-seed={seed}
        data-fx-palette={PANEL_PALETTE}
        data-fx-params={PANEL_PARAMS}
      >
        {children}
      </div>
    </article>
  );
}

function SearchFragment() {
  return (
    <div className="stage stage--fade-b">
      <div
        className="at-rise fit to-edge"
        style={{ '--fit-max': '400px', '--ax': 'max(24px, 50% - 200px)', '--ay': '56px', '--ay-sm': '40px' } as CSSVars}
        data-ui-loop=""
      >
        <div className="ui ui-panel ui-search" data-ui="search">
          <div className="ui-search__field">
            <svg className="ui-icon" viewBox="0 0 16 16" aria-hidden="true">
              <circle cx="7" cy="7" r="4.5" />
              <path d="m10.5 10.5 3 3" />
            </svg>
            <span className="ui-search__q">
              <span data-search-q="">clásica</span>
              <i className="ui-search__caret" />
            </span>
          </div>
          <div className="ui-search__group">Literatura clásica</div>
          <ul className="ui-search__list" data-search-list="">
            <li className="ui-search__row is-sel">
              <span className="ui-search__ico">
                <BookGlyph />
              </span>
              <span className="ui-search__t">
                <b>Ulises</b>, James Joyce
              </span>
              <span className="ui-search__m">Inglés</span>
            </li>
            <li className="ui-search__row">
              <span className="ui-search__ico">
                <BookGlyph />
              </span>
              <span className="ui-search__t">
                <b>Cien años de soledad</b>, Gabriel García Márquez
              </span>
              <span className="ui-search__m">Español</span>
            </li>
            <li className="ui-search__row">
              <span className="ui-search__ico">
                <BookGlyph />
              </span>
              <span className="ui-search__t">
                <b>El Quijote ilustrado</b>, Miguel de Cervantes
              </span>
              <span className="ui-search__m">Español</span>
            </li>
          </ul>
          <div className="ui-search__foot">
            <span>
              <kbd>&uarr;</kbd>
              <kbd>&darr;</kbd> para moverte
            </span>
            <span>
              <kbd>Enter</kbd> para abrir
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function NotifyFragment() {
  return (
    <div className="stage stage--fade-b">
      <div
        className="at-rise fit"
        style={{ '--fit-max': '380px', '--ax': '32px', '--ay': 'calc(100% - 180px)', '--ay-sm': 'calc(100% - 180px)' } as CSSVars}
      >
        <div className="ui ui-notify" data-ui="notify">
          <ul className="ui-notify__list" data-notify-list="">
            <li className="ui-note">
              <span className="ui-note__ico">
                <BookGlyph />
              </span>
              <span className="ui-note__text">
                <span className="ui-note__title">Ficciones está disponible</span>
                <span className="ui-note__body">Jorge Luis Borges, literatura clásica</span>
              </span>
              <span className="ui-btn ui-btn--sm ui-note__btn">Reservar</span>
            </li>
            <li className="ui-note">
              <span className="ui-note__ico">
                <svg className="ui-icon" viewBox="0 0 16 16" aria-hidden="true">
                  <rect x="2.5" y="3.5" width="11" height="10" rx="1.5" />
                  <path d="M2.5 6.5h11M5.5 2v3M10.5 2v3" />
                </svg>
              </span>
              <span className="ui-note__text">
                <span className="ui-note__title">Tu reserva</span>
                <span className="ui-note__body">Elegí las fechas en la ficha del libro</span>
              </span>
            </li>
            <li className="ui-note">
              <span className="ui-note__ico">
                <svg className="ui-icon" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="m3.5 8.4 2.8 2.8 6.2-6.4" />
                </svg>
              </span>
              <span className="ui-note__text">
                <span className="ui-note__title">Mis préstamos</span>
                <span className="ui-note__body">Lo que pediste y lo que prestaste</span>
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

const GUARDED = [
  { label: 'Ver el catálogo', sub: 'Sin cuenta', on: false },
  { label: 'Ver el perfil', sub: 'Con token JWT', on: true },
  { label: 'Reservar un libro', sub: 'Con token JWT', on: true },
  { label: 'Prestar un libro', sub: 'Con token JWT', on: true },
];

function TogglesFragment() {
  return (
    <div className="stage stage--fade-b">
      <div className="at-right to-edge" style={{ '--ax': '32px', '--ay': '56px' } as CSSVars}>
        <div className="ui ui-panel ui-toggles" data-ui="toggles">
          <div className="ui-head">
            <svg className="ui-icon ui-toggles__ico" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M8 1.8 13 4v3.6c0 3-2.1 5.4-5 6.6-2.9-1.2-5-3.6-5-6.6V4z" />
              <path d="m5.8 8 1.6 1.6 3-3.2" />
            </svg>
            <div className="ui-title">Qué pide sesión</div>
            <span className="ui-spacer" />
            <div className="ui-meta" data-tg-count="">
              3 de 4 con JWT
            </div>
          </div>
          <ul className="ui-toggles__list">
            {GUARDED.map((row) => (
              <li className="ui-tg" key={row.label}>
                <span className="ui-tg__text">
                  <span className="ui-tg__label">{row.label}</span>
                  <span className="ui-tg__sub">{row.sub}</span>
                </span>
                <button
                  className={row.on ? 'ui-switch is-on' : 'ui-switch'}
                  type="button"
                  role="switch"
                  aria-checked={row.on}
                  aria-label={row.label}
                >
                  <i />
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default function Features() {
  return (
    <section className="section g2" id="funciones" aria-labelledby="funciones-h">
      <div className="wrap">
        <div className="group">
          <div className="section-head">
            <h2 id="funciones-h">
              Lo que hace BookLibre. <span className="muted">Del catálogo a la API, en cuatro partes.</span>
            </h2>
          </div>
          <div className="grid">
            <Card
              title="Filtra el catálogo"
              body="Por género, cantidad de páginas y disponibilidad. Ordena por título, autor o popularidad."
              seed={11}
            >
              <SearchFragment />
            </Card>
            <Card
              title="Registra reservas y préstamos"
              body="Pedís prestado lo que querés leer eligiendo las fechas en la ficha del libro."
              seed={23}
            >
              <NotifyFragment />
            </Card>
          </div>
        </div>
        <div className="grid">
          <Card
            title="Protege el perfil con JWT"
            body="Spring Security pide un token para el perfil y para cada operación de préstamo."
            seed={37}
          >
            <TogglesFragment />
          </Card>
          <Card
            title="Sirve REST y GraphQL"
            body="REST documentado con Swagger UI y un endpoint GraphQL con Netflix DGS en paralelo."
            seed={41}
          >
            <div className="dg" data-diagram={API_DIAGRAM} />
          </Card>
        </div>
      </div>
    </section>
  );
}
