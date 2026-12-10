// WebRouter site: the homepage is a static file in public/index.html; Astro adds the blog at /blog.
// Keystatic (the blog editor at /keystatic) runs during `npm run dev` only. The production build
// stays fully static, so Vercel serves plain files plus the api/ functions.
import { defineConfig } from 'astro/config';
import markdoc from '@astrojs/markdoc';
import react from '@astrojs/react';
import keystatic from '@keystatic/astro';

const isDev = process.argv.includes('dev');

export default defineConfig({
  site: 'https://webrouter.net',
  outDir: 'dist',
  integrations: [markdoc(), ...(isDev ? [react(), keystatic()] : [])],
});
