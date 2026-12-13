import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';

const siteUrl = process.env.SITE_URL || 'https://richardkfranklin.example';

export default defineConfig({
  site: siteUrl,

  output: 'static',
  adapter: vercel(),

  integrations: [
    sitemap({
      filter: (page) => !page.includes('/api/'),
    }),
  ],

  image: {
    service: {
      entrypoint: 'astro/assets/services/sharp',
    },
  },

  compressHTML: true,
});