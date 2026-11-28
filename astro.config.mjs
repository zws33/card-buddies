// @ts-check
import { defineConfig } from 'astro/config';
import preact from '@astrojs/preact';
import tailwindcss from '@tailwindcss/vite';

// Project site: https://zws33.github.io/card-buddies/
export default defineConfig({
  site: 'https://zws33.github.io',
  base: '/card-buddies',
  trailingSlash: 'always',
  integrations: [preact()],
  vite: { plugins: [tailwindcss()] },
});
