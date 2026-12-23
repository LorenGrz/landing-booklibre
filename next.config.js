/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // static site — deployed to GitHub Pages, no Node server
  images: { unoptimized: true }, // next/image optimization needs a server; static export has none
  trailingSlash: true,
  basePath: process.env.GITHUB_ACTIONS ? '/landing-booklibre' : '',
  // Inline GITHUB_ACTIONS into the client bundle too, so KitMotion prefixes the motion layer's
  // script with '/landing-booklibre' in the browser, not only on the server.
  env: { GITHUB_ACTIONS: process.env.GITHUB_ACTIONS ?? '' },
};

module.exports = nextConfig;
