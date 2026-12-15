import { asset, type CSSVars } from '../lib/site';

// integrations-grid, the big grid (sections-library.md): twelve tools, each by its real icon.
const TOOLS = [
  { icon: 'kotlin', name: 'Kotlin', meta: 'Backend', w: 40, h: 40, shape: '' },
  { icon: 'spring', name: 'Spring Boot 3.3', meta: 'Backend', w: 40, h: 40, shape: '' },
  { icon: 'jwt-icon', name: 'Spring Security', meta: 'Auth con JWT', w: 40, h: 40, shape: '' },
  { icon: 'graphql', name: 'GraphQL DGS', meta: 'API', w: 36, h: 40, shape: '' },
  { icon: 'postgres', name: 'PostgreSQL', meta: 'Base de datos', w: 39, h: 40, shape: '' },
  { icon: 'mongodb', name: 'MongoDB', meta: 'Base de datos', w: 19, h: 40, shape: 'ic-tall' },
  { icon: 'redis', name: 'Redis', meta: 'Caché', w: 40, h: 34, shape: '' },
  { icon: 'docker', name: 'Docker Compose', meta: 'Entorno', w: 40, h: 29, shape: 'ic-land' },
  { icon: 'react', name: 'React 19', meta: 'Frontend', w: 40, h: 36, shape: '' },
  { icon: 'typescript', name: 'TypeScript', meta: 'Frontend', w: 40, h: 40, shape: '' },
  { icon: 'vitejs', name: 'Vite', meta: 'Frontend', w: 40, h: 25, shape: 'ic-land' },
  { icon: 'tailwindcss', name: 'Tailwind CSS v4', meta: 'Frontend', w: 40, h: 24, shape: 'ic-land' },
] as const;

export default function Stack() {
  return (
    <section className="section" id="stack" aria-labelledby="stack-h" style={{ '--hm': 2 } as CSSVars}>
      <div className="wrap">
        <div className="grid">
          <h2 id="stack-h" className="span-5">
            El stack de BookLibre
          </h2>
          <p className="span-6 start-7 t-lead">
            Backend en Kotlin con Spring Boot 3.3, frontend en React 19 con TypeScript y Vite. Todo se levanta con
            Docker Compose.
          </p>
        </div>
        {/* the mosaic is the section's picture: one labelled image of the twelve real tool marks */}
        <div
          className="ic-grid ic-grid--mosaic stack-grid"
          role="img"
          aria-label={`Stack de BookLibre: ${TOOLS.map((tool) => tool.name).join(', ')}`}
        >
          {TOOLS.map((tool) => (
            <div className="ic-cell" key={tool.name}>
              <span className="ic-tile ic-tile--40">
                <img
                  className={`ic ic-40 ${tool.shape}`.trim()}
                  src={asset(`assets/icons/${tool.icon}.svg`)}
                  alt=""
                  width={tool.w}
                  height={tool.h}
                  data-icon={tool.icon}
                />
              </span>
              <div>
                <div className="ic-cell__name">{tool.name}</div>
                <div className="ic-cell__meta">{tool.meta}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
