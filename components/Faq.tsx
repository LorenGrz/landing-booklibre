import { EMAIL_HREF, type CSSVars } from '../lib/site';

export const EMAIL_LABEL = 'Escribirle a Lorenzo';

// faq (sections-library.md): the page's split, every answer open.
const QUESTIONS = [
  {
    q: '¿Necesito una cuenta para ver el catálogo de libros?',
    a: 'No. El catálogo se recorre sin cuenta; el login hace falta solo para reservar o prestar.',
  },
  {
    q: '¿Puedo prestar mis propios libros?',
    a: 'Sí, con perfil de publicador. En Mis préstamos ves a quién le prestaste cada uno.',
  },
  {
    q: '¿Las reseñas de los libros las escriben otros lectores?',
    a: 'Sí. Cada libro suma calificaciones y comentarios de la comunidad, y se leen en su ficha.',
  },
  {
    q: '¿Quién hizo BookLibre?',
    a: 'Es un proyecto académico grupal de la UNSAM y forma parte del portfolio de Lorenzo Graizzaro.',
  },
  {
    q: '¿Dónde está el código de BookLibre?',
    a: 'En GitHub, en el repositorio LorenGrz/BookLibre.',
  },
];

export default function Faq() {
  return (
    <section className="section" id="faq" aria-labelledby="faq-h" style={{ '--hm': 2 } as CSSVars}>
      <div className="wrap">
        <div className="grid grid--top fill">
          <div className="span-5 stack-4">
            <h2 id="faq-h">Preguntas sobre BookLibre</h2>
            <p className="t-lead">Lo que no esté acá se lo podés preguntar a Lorenzo por email.</p>
            <p>
              <a className="link" href={EMAIL_HREF}>
                {EMAIL_LABEL}
              </a>
            </p>
          </div>
          <div className="faq span-6 start-7">
            {QUESTIONS.map((item) => (
              <div className="faq__item" key={item.q}>
                <h3>{item.q}</h3>
                <p>{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
