import type { CSSProperties } from 'react';

// GitHub Pages serves the site under /landing-booklibre; a local build serves it at the root.
// Static export does not prefix plain <link>, <script> or <img> URLs, so every asset goes through asset().
export const basePath = process.env.GITHUB_ACTIONS ? '/landing-booklibre' : '';

export function asset(path: string): string {
  return `${basePath}/${path.replace(/^\//, '')}`;
}

export const SITE_URL = 'https://lorengrz.github.io/landing-booklibre/';
export const REPO_URL = 'https://github.com/LorenGrz/BookLibre';
export const EMAIL_HREF = 'mailto:lorenzograizzaro55@gmail.com';

// The page's one main action, word for word in the nav, the hero and the close.
export const MAIN_ACTION = 'Ver el código';

// Custom properties (--h, --p-h, --ax ...) the taste system reads from inline styles.
export type CSSVars = CSSProperties & Record<`--${string}`, string | number>;
