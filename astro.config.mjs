import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  adapter: vercel(),
  site: import.meta.env.PUBLIC_SITE_URL ?? 'https://mateolopezmunoz.com',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()]
  }
});