// @ts-check
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, fontProviders } from 'astro/config';

/**
 * Dónde se publica el sitio.
 * - GitHub Pages (demo):  SITE_URL=https://aostertag.github.io  BASE_PATH=/ingenia-landing  (valores por defecto)
 * - Producción (Cloudflare / Vercel con dominio propio): SITE_URL=https://www.preuingenia.cl  BASE_PATH=/
 */
const site = process.env.SITE_URL ?? 'https://aostertag.github.io';
const base = process.env.BASE_PATH ?? '/ingenia-landing';

export default defineConfig({
  site,
  base,
  output: 'static',
  trailingSlash: 'ignore',
  // Astro 7 usa compresión estilo JSX por defecto (elimina espacios entre elementos en línea).
  // Usamos la compresión consciente de HTML para no pegar palabras en los textos.
  compressHTML: true,
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
  // Fonts API (estable desde Astro 6): fuentes autoalojadas en el repo, con preload y fallbacks
  // con métricas ajustadas. Ambas son OFL (ver src/assets/fonts/LICENSE-*).
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Archivo',
      cssVariable: '--font-archivo',
      fallbacks: ['Helvetica Neue', 'Arial', 'sans-serif'],
      options: {
        variants: [
          {
            // Variable con ejes de peso (100–900) y ancho (62–125%).
            weight: '100 900',
            stretch: '62% 125%',
            style: 'normal',
            src: ['./src/assets/fonts/archivo-latin-standard.woff2'],
          },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Caveat Brush',
      cssVariable: '--font-caveat',
      fallbacks: ['cursive'],
      options: {
        variants: [
          {
            weight: '400',
            style: 'normal',
            src: ['./src/assets/fonts/caveat-brush-latin-400.woff2'],
          },
        ],
      },
    },
  ],
});
