// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

import cloudflare from '@astrojs/cloudflare';

// https://astro.build/config
export default defineConfig({
  site: 'https://lambroskarkazis.com',
  integrations: [mdx(), sitemap()],
  // The site is fully static: resize images with sharp at build time (as before)
  // rather than Cloudflare Images, and don't provision a KV store for sessions.
  adapter: cloudflare({ imageService: 'compile' }),
  session: false,
});
