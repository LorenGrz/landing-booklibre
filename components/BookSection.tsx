import { asset, type CSSVars } from '../lib/site';

// app-frame's place (sections-library.md): the product big, here the app's real book page,
// rising out of a lit frame across the .wrap.
export default function BookSection() {
  return (
    <section className="section" id="libro" aria-labelledby="libro-h">
      <div className="wrap">
        <div className="grid">
          <h2 id="libro-h" className="span-5">
            La ficha del libro y su reserva
          </h2>
          <p className="span-6 start-7 t-lead">
            Arriba, la sinopsis, el autor y los detalles: género, páginas, idioma, editorial y estado. A la derecha, la
            tapa, si está disponible y el panel para elegir fechas y reservar.
          </p>
        </div>
        <div className="frame frame--lit fill shot-frame">
          <div className="stage stage--fade-b">
            <div className="at-rise shot" style={{ '--w': '960px', '--ay': '48px' } as CSSVars}>
              <img
                src={asset('screenshot-detalle.png')}
                alt="Ficha de Ficciones, de Jorge Luis Borges: sinopsis, detalles, reseñas y el panel de reserva"
                width={910}
                height={513}
                loading="lazy"
                data-source="client"
                data-subject="BookLibre book page"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
