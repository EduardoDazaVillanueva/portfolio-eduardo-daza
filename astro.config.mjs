import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { site } from './src/data/site.js';

export default defineConfig({
  // El dominio definitivo se define en src/data/site.js (siteUrl).
  // Si está vacío no se genera canonical ni URLs absolutas de Open Graph.
  site: site.siteUrl || undefined,
  vite: {
    plugins: [tailwindcss()],
  },
});
