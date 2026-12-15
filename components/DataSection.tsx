// split-text-left (sections-library.md) on ground-surface, the section that holds the dealt moment
// (iris-opens): the text left, a lanes diagram of the three databases right.
const DATA_DIAGRAM = JSON.stringify({
  layout: 'lanes',
  alt: 'El frontend en React consulta la API en Spring Boot, que guarda usuarios y préstamos en PostgreSQL, el catálogo en MongoDB y el top de populares en Redis.',
  input: { label: 'React 19', icon: 'react', sub: 'Frontend' },
  core: { label: 'Spring Boot', icon: 'spring' },
  lanes: [
    { label: 'PostgreSQL', icon: 'postgres', sub: 'Usuarios y préstamos', done: true },
    { label: 'MongoDB', icon: 'mongodb', sub: 'Catálogo', done: true },
    { label: 'Redis', icon: 'redis', sub: 'Top de populares', done: true },
  ],
});

export default function DataSection() {
  return (
    <section
      className="section ground-surface"
      id="datos"
      aria-labelledby="datos-h"
      data-moment="iris-opens"
      data-moment-opts={JSON.stringify({ from: 'base' })}
    >
      <div className="wrap">
        <div className="grid fill">
          <div className="span-5 split-col">
            <h2 id="datos-h">Las tres bases de datos de BookLibre</h2>
            <p className="t-lead">
              PostgreSQL guarda usuarios y préstamos, MongoDB guarda el catálogo y Redis cachea el top de libros más
              populares.
            </p>
            <p>Acceso con Spring Data JPA, Spring Data MongoDB y Spring Data Redis.</p>
          </div>
          <div className="frame frame--split frame--lit span-6 start-7">
            <div className="dg" data-diagram={DATA_DIAGRAM} data-dg-still="" />
          </div>
        </div>
      </div>
    </section>
  );
}
