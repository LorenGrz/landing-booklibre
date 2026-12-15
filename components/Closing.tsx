import { EMAIL_LABEL } from './Faq';
import { Logo } from './Logo';
import { Arrow } from './Nav';
import { EMAIL_HREF, MAIN_ACTION, REPO_URL } from '../lib/site';

// footer.closing: the dealt close (close-word) and the dealt footer (footer-statement) in one last screen.
export default function Closing() {
  return (
    <footer className="footer closing footer--statement g2m" id="contact" aria-labelledby="close-h">
      <div className="wrap">
        <div className="closing__cta close--word">
          <div className="section-head--split">
            <div>
              <h2 id="close-h">Todo el código de BookLibre, en GitHub</h2>
            </div>
            <a className="btn btn--primary" href={REPO_URL}>
              {MAIN_ACTION}
              <Arrow />
            </a>
          </div>
          <p className="close__word" aria-hidden="true">
            BookLibre
          </p>
        </div>
        <div className="closing__links">
          <div className="grid">
            <div className="span-6 stack-4">
              <Logo />
              <p className="footer__lede">Préstamo de libros entre lectores.</p>
            </div>
            <div className="span-2 footer__col">
              <h3>App</h3>
              <ul>
                <li>
                  <a href="#libro">Ficha</a>
                </li>
                <li>
                  <a href="#funciones">Funciones</a>
                </li>
              </ul>
            </div>
            <div className="span-2 footer__col">
              <h3>Técnica</h3>
              <ul>
                <li>
                  <a href="#datos">Datos</a>
                </li>
                <li>
                  <a href="#stack">Stack</a>
                </li>
              </ul>
            </div>
            <div className="span-2 footer__col">
              <h3>Proyecto</h3>
              <ul>
                <li>
                  <a href="#preguntas">Preguntas</a>
                </li>
                <li>
                  <a href={EMAIL_HREF}>{EMAIL_LABEL}</a>
                </li>
              </ul>
            </div>
          </div>
          <div className="footer__legal">
            <span>&copy; 2026 BookLibre. Proyecto de portfolio de Lorenzo Graizzaro, proyecto académico grupal de la UNSAM.</span>
            <span>Los nombres y logos de productos son marcas de sus dueños.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
