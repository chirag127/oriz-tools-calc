// @ts-check
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://oriz.in',
  srcDir: './src',
  outDir: './out',
  output: 'static',
  integrations: [react()],
  trailingSlash: 'always',
  build: { format: 'directory', assets: 'tools/calc/_astro' },
  vite: { plugins: [tailwindcss()] },
});
