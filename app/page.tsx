import type { CSSProperties } from 'react';
import { Shot } from '@/components/Shot';
import { PORTFOLIO_URL, REPO_URL } from '@/lib/base';

// Every line is backed by the app (LorenGrz/BookLibre) and its real screenshots in public/.
const STEPS = [
  {
    title: 'Buscá un libro en el catálogo',
    body: 'Filtrás por género, páginas o fechas disponibles. El catálogo se recorre sin cuenta.',
  },
  {
    title: 'Elegí las fechas y reservalo',
    body: 'La ficha muestra la sinopsis, los detalles, si está disponible y el panel para reservar.',
  },
  {
    title: 'Seguí tus préstamos',
    body: 'Mis préstamos separa lo que te prestaron y lo que prestaste, con quién y el período.',
  },
];

const FEATURES: { title: string; body: string }[] = [
  {
    title: 'Filtra y ordena el catálogo',
    body: 'Por género, páginas y fechas disponibles; ordena por título, autor o usuario.',
  },
  {
    title: 'Registra reservas y préstamos',
    body: 'Cada reserva queda con sus fechas, y Mis préstamos muestra los dos lados.',
  },
  {
    title: 'Deja prestar tus propios libros',
    body: 'Con perfil de publicador agregás, editás y das de baja tus libros.',
  },
  {
    title: 'Suma reseñas de los lectores',
    body: 'Cada libro junta calificaciones y comentarios, y se leen en su ficha.',
  },
];

/** Screens per section at 1440x900 (--h) and on a phone (--hm). */
const screens = (h: number, hm = h) => ({ '--h': h, '--hm': hm }) as CSSProperties;

function CodeButton() {
  return (
    <a href={REPO_URL} className="btn btn--primary">
      Ver el código
    </a>
  );
}

function Logo({ size = 28 }: { size?: number }) {
  // The app's logo glyph: Material Symbols "auto_stories", filled (Apache-2.0), drawn inline.
  return (
    <svg width={size} height={size} viewBox="0 -960 960 960" aria-hidden="true" className="fill-primary">
      <path d="M480-160q-48-38-104-59t-116-21q-42 0-82.5 11T100-198q-21 11-40.5-1T40-234v-482q0-11 5.5-21T62-752q46-24 96-36t102-12q58 0 113.5 15T480-740v484q51-32 107-48t113-16q36 0 70.5 6t69.5 18v-480q15 5 29.5 10.5T898-752q11 5 16.5 15t5.5 21v482q0 23-19.5 35t-40.5 1q-37-20-77.5-31T700-240q-60 0-116 21t-104 59Zm80-200v-380l200-200v400L560-360Z" />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <header className="nav absolute inset-x-0 top-0 z-10">
        <div className="wrap flex items-center justify-between gap-4 py-5">
          <a href="#contenido" className="skip-link">
            Saltar al contenido
          </a>
          <span className="flex items-center gap-3 font-display text-xl font-bold">
            <Logo />
            BookLibre
          </span>
          <CodeButton />
        </div>
      </header>

      <main id="contenido">
        {/* Hero: the name, the pitch, the main action and the app itself. */}
        <section
          className="hero relative flex min-h-[100svh] flex-col pt-24 lg:pb-16 lg:pt-32"
          style={screens(1)}
          data-enter
          aria-labelledby="hero-h"
        >
          <div className="wrap flex min-h-0 flex-1 flex-col gap-10 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:items-center lg:gap-16">
            <div className="hero-text flex flex-col items-start gap-6">
              <h1 id="hero-h" className="font-display text-[clamp(2.4rem,5vw,4.25rem)] font-bold leading-[1.04]">
                Préstamo de libros <span className="text-primary-light">entre lectores</span>
              </h1>
              <p className="max-w-xl text-lg leading-relaxed text-on-surface/80">
                Buscás un libro por género, páginas o disponibilidad, lo reservás por fechas y llevás el registro de
                lo que prestás.
              </p>
              <CodeButton />
              <p className="text-sm text-on-surface/80">Proyecto académico grupal de la UNSAM.</p>
            </div>
            <Shot
              file="screenshot-catalogo.png"
              alt="Catálogo de BookLibre: filtros por género y los libros más populares."
              width={910}
              height={513}
              priority
            />
          </div>
        </section>

        {/* How a loan goes */}
        <section id="como-funciona" className="section bg-surface" style={screens(1, 2)}>
          <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:items-start lg:gap-16">
            <div>
              <h2 className="font-display text-[clamp(2rem,3.6vw,3rem)] font-bold leading-tight">
                Un préstamo en 3 pasos
              </h2>
              <p className="mt-4 max-w-xl text-lg text-on-surface/80">
                Para mirar no hace falta cuenta; para reservar o prestar, iniciás sesión.
              </p>
              <ol className="mt-10 flex flex-col gap-8">
                {STEPS.map((step, i) => (
                  <li key={step.title} className="grid grid-cols-[2rem_1fr] gap-x-5">
                    <h3 className="contents">
                      <span className="row-span-2 font-display text-3xl font-bold leading-none text-primary-light">
                        {i + 1}
                      </span>
                      <span className="text-lg font-semibold">{step.title}</span>
                    </h3>
                    <p className="col-start-2 mt-1 text-on-surface/80">{step.body}</p>
                  </li>
                ))}
              </ol>
            </div>
            <Shot
              file="screenshot-detalle.png"
              alt="Ficha de Ficciones, de Jorge Luis Borges: sinopsis, detalles, reseñas y el panel de reserva."
              width={910}
              height={513}
              className="lg:mt-2"
            />
          </div>
        </section>

        {/* Features */}
        <section id="funciones" className="section" style={screens(1, 2)}>
          <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:items-start lg:gap-16">
            <div>
              <h2 className="font-display text-[clamp(2rem,3.6vw,3rem)] font-bold leading-tight">
                Lo que trae BookLibre
              </h2>
              <p className="mt-4 max-w-xl text-lg text-on-surface/80">
                Un catálogo compartido: cada lector presta los libros que tiene y reserva los de los demás.
              </p>
              <ul className="mt-10 grid gap-3 sm:grid-cols-2 sm:gap-4">
                {FEATURES.map((f) => (
                  <li key={f.title} className="rounded-3xl border border-outline-variant bg-surface p-5 sm:p-6">
                    <h3 className="text-lg font-semibold leading-snug">{f.title}</h3>
                    <p className="mt-1.5 text-on-surface/80">{f.body}</p>
                  </li>
                ))}
              </ul>
            </div>
            <Shot
              file="screenshot-filtros.png"
              alt="Filtros del catálogo de BookLibre: género, páginas, fechas disponibles y detalles."
              width={700}
              height={381}
              className="lg:mt-2"
            />
          </div>
        </section>

        {/* Screenshots */}
        <section id="capturas" className="section bg-surface" style={screens(1)}>
          <div className="wrap">
            <h2 className="font-display text-[clamp(2rem,3.6vw,3rem)] font-bold leading-tight">Capturas de BookLibre</h2>
            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              <Shot
                file="screenshot-prestamos.png"
                alt="Mis préstamos en BookLibre: los libros prestados, quién los prestó y el período."
                width={910}
                height={513}
              />
              <Shot
                file="screenshot-perfil.png"
                alt="Perfil de BookLibre: datos del usuario y la gestión de sus libros."
                width={910}
                height={513}
              />
            </div>
          </div>
        </section>
      </main>

      {/* The close and the footer, one last screen */}
      <footer className="footer closing section" style={screens(1)} aria-labelledby="close-h">
        <div className="wrap flex flex-1 flex-col justify-between gap-16">
          <div className="closing__cta grid items-start gap-10 lg:grid-cols-[1fr_auto]">
            <div>
              <h2 id="close-h" className="max-w-3xl font-display text-[clamp(2rem,3.6vw,3rem)] font-bold leading-tight">
                Todo el código de BookLibre, en GitHub
              </h2>
              <p className="mt-4 max-w-xl text-lg text-on-surface/80">
                Backend en Kotlin con Spring Boot y frontend en React. Se levanta entero con Docker Compose.
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <CodeButton />
              </div>
            </div>
            <span className="hidden rounded-[3.25rem] bg-surface p-12 lg:block">
              <Logo size={144} />
            </span>
          </div>
          <div className="closing__links flex flex-col gap-4 border-t border-outline-variant pt-8 text-sm text-on-surface/80 sm:flex-row sm:items-center sm:justify-between">
            <p>Proyecto de portfolio de Lorenzo Graizzaro, proyecto académico grupal de la UNSAM.</p>
            <a href={PORTFOLIO_URL} className="btn btn--secondary self-start sm:self-auto">
              Ver el portfolio
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
