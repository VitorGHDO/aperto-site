// Configuração do site do Apertô (Astro + Tailwind + React nas partes interativas).
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // endereço no GitHub Pages: https://vitorghdo.github.io/aperto-site/
  site: 'https://vitorghdo.github.io',
  base: '/aperto-site',
  integrations: [react()],
  vite: { plugins: [tailwindcss()] },
});
