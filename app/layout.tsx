import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import KitScripts from '../components/KitScripts';
import { SITE_URL, asset } from '../lib/site';

/*
  tasteskill 2.5.1 run (design-taste-frontend). Kind: software (an app). The deal, built exactly:
  hero centred, nav-centre, close close-word, footer footer-statement, rhythm space (the moment's
  section takes ground-surface, which iris-opens needs), buttons tonal, mark: the client's own logo
  (dealt stack, not used), lit ground sky, effect silk-folds in the hero window, card ground
  fluted-glass, moment iris-opens in #datos. Palette: the app's own colours through start.mjs brand;
  type: mona (Mona Sans + Geist Mono). The :root block below is start.mjs's output, unchanged.
*/

const CSS = [
  'assets/system.css',
  'assets/ui/cards.css',
  'assets/motion/motion.css',
  'assets/backgrounds/backgrounds.css',
  'assets/layout/layout.css',
  'assets/icons/icon.css',
  'assets/ui/base.css',
  'assets/ui/search/fragment.css',
  'assets/ui/notify/fragment.css',
  'assets/ui/toggles/fragment.css',
  'assets/diagrams/diagram.css',
];

const ROOT = `:root {
  --p-bg: #181210; --p-surface: #251e1c; --p-ink: #ede0dc; --p-muted: #d3c4af;
  --p-accent: #ba880f; --p-accent-ink: #181210; --p-action: #ba880f; --p-action-ink: #181210;
  --p-inv-bg: #ede0dc; --p-inv-surface: #dccfcc; --p-inv-ink: #181210; --p-inv-muted: #605754;
  --p-inv-accent: #181210; --p-inv-accent-ink: #ede0dc; --p-inv-action: #181210; --p-inv-action-ink: #ede0dc;
  --font-display: "Mona Sans", system-ui, sans-serif;
  --font-text: "Mona Sans", system-ui, sans-serif;
  --font-mono: "Geist Mono", ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;
  --display-weight: 500;
  --display-tracking: -0.03em;
  --display-tracking-xl: -0.04em;
  --display-stretch: 104%;
  --ly-scale: 0.96;
}`;

// The hero's entrance and the moments' guard, set before the first paint (motion.md, moments.md).
const ENTER = "document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700)";
const MOMENTS = "document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500)";

const TITLE = 'BookLibre: préstamo de libros entre lectores';
const DESCRIPTION =
  'Plataforma colaborativa para reservar y prestar libros, con catálogo filtrable y PostgreSQL, MongoDB y Redis detrás. Proyecto grupal de la UNSAM.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: SITE_URL },
  openGraph: {
    title: TITLE,
    description: 'Catálogo con filtros, reservas entre usuarios y tres bases de datos detrás.',
    type: 'website',
    url: SITE_URL,
    images: ['share.jpg'],
  },
  twitter: { card: 'summary_large_image' },
  icons: { icon: { url: asset('favicon.svg'), type: 'image/svg+xml' } },
  other: { 'site-kind': 'software', 'page-type': 'software' },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#181210',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es" data-type="software" data-radius="soft" data-ground="sky" data-buttons="tonal" data-motion="">
      <head>
        {/* The kit adds a pause button to every looping card and diagram; Loren asked for none. */}
        <style>{'.loop-pause{display:none!important}'}</style>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Mona+Sans:wdth,wght@75..125,400..600&family=Geist+Mono:wght@400..500&display=swap"
        />
        {CSS.map((href) => (
          <link key={href} rel="stylesheet" href={asset(href)} />
        ))}
        <style dangerouslySetInnerHTML={{ __html: ROOT }} />
        <link rel="stylesheet" href={asset('site.css')} />
        <script dangerouslySetInnerHTML={{ __html: ENTER }} />
        <script src={asset('assets/backgrounds/backgrounds.js')} />
        <script dangerouslySetInnerHTML={{ __html: MOMENTS }} />
        <link rel="modulepreload" href={asset('assets/moments/moments.js')} />
        <link rel="modulepreload" href={asset('assets/moments/lib.js')} />
        <link rel="modulepreload" href={asset('assets/moments/iris-opens/moment.js')} />
      </head>
      <body>
        {children}
        <KitScripts />
      </body>
    </html>
  );
}
