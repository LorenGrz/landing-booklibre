import type { ReactNode } from 'react';
import { asset, type CSSVars } from '../lib/site';

// features-2x2 on a dark page (sections-library.md): the card's box, a flush panel on the dealt card
// ground (fluted-glass, lit with the sky palette, held still), one real screenshot or diagram per panel.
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

// A real screen of the app in the card's panel: a window from the panel's top left, running off its right edge.
function Shot({ src, alt, width, height }: { src: string; alt: string; width: number; height: number }) {
  return (
    <div className="stage stage--fade-br">
      <div className="at-rise wide shot" style={{ '--w': '680px', '--ax': '32px', '--ay': '40px' } as CSSVars}>
        <img src={asset(src)} alt={alt} width={width} height={height} loading="lazy" />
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
              body="Por género, páginas y fechas disponibles. Ordena por título, autor o usuario."
              seed={11}
            >
              <Shot
                src="screenshot-filtros.png"
                alt="Filtros del catálogo de BookLibre: género, páginas, fechas disponibles y detalles"
                width={700}
                height={381}
              />
            </Card>
            <Card
              title="Registra reservas y préstamos"
              body="Mis préstamos separa lo que te prestaron y lo que prestaste."
              seed={23}
            >
              <Shot
                src="screenshot-prestamos.png"
                alt="Mis préstamos en BookLibre: los libros prestados, quién los prestó y el período"
                width={910}
                height={513}
              />
            </Card>
          </div>
        </div>
        <div className="grid">
          <Card
            title="Gestiona tus libros en el perfil"
            body="Con perfil de publicador agregás, editás y das de baja tus libros. El perfil pide sesión con JWT."
            seed={37}
          >
            <Shot
              src="screenshot-perfil.png"
              alt="Perfil de BookLibre: datos del usuario y la gestión de sus libros"
              width={910}
              height={513}
            />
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
