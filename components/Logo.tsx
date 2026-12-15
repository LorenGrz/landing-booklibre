// BookLibre's mark: the app's own logo glyph (Material Symbols "auto_stories", filled, Apache-2.0),
// drawn inline so the page needs no icon font.
export function LogoMark({ className = 'logo-mark' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 -960 960 960" aria-hidden="true" focusable="false">
      <path d="M480-160q-48-38-104-59t-116-21q-42 0-82.5 11T100-198q-21 11-40.5-1T40-234v-482q0-11 5.5-21T62-752q46-24 96-36t102-12q58 0 113.5 15T480-740v484q51-32 107-48t113-16q36 0 70.5 6t69.5 18v-480q15 5 29.5 10.5T898-752q11 5 16.5 15t5.5 21v482q0 23-19.5 35t-40.5 1q-37-20-77.5-31T700-240q-60 0-116 21t-104 59Zm80-200v-380l200-200v400L560-360Z" />
    </svg>
  );
}

export function Logo() {
  return (
    <a className="nav__logo" href="#top">
      <LogoMark />
      BookLibre
    </a>
  );
}
