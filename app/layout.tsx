import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import { KitMotion } from '@/components/KitMotion';
import { BASE, SITE_URL } from '@/lib/base';
import './globals.css';

// The app's own type: Inter for everything.
const inter = Inter({ variable: '--font-inter', subsets: ['latin'] });

const title = 'BookLibre: préstamo de libros entre lectores';
const description =
  'Plataforma para prestar y reservar libros entre lectores: catálogo con filtros, reservas por fechas y registro de préstamos. Proyecto grupal de la UNSAM.';
const shareImage = `${SITE_URL}share.jpg`;

export const metadata: Metadata = {
  title,
  description,
  icons: { icon: `${BASE}/favicon.svg` },
  openGraph: {
    title,
    description,
    type: 'website',
    locale: 'es_AR',
    url: SITE_URL,
    images: [{ url: shareImage, width: 1200, height: 630, alt: 'El catálogo de BookLibre con sus filtros.' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: [shareImage] },
  other: { 'page-type': 'software', 'site-kind': 'software' },
};

export const viewport: Viewport = {
  themeColor: '#181210',
};

// The hero's words wait for motion.js instead of flashing (taste motion layer, hero entrance).
const ENTER =
  "document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700)";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="es"
      data-type="software"
      data-motion=""
      className={inter.variable}
      // the head script and motion.js add classes to <html> before React hydrates
      suppressHydrationWarning
    >
      <head>
        <link rel="stylesheet" href={`${BASE}/assets/motion/motion.css`} />
        <script dangerouslySetInnerHTML={{ __html: ENTER }} />
      </head>
      <body className="bg-background font-body text-on-surface antialiased">
        {children}
        <KitMotion />
      </body>
    </html>
  );
}
