import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Server build used only by scripts/prerender.mjs.
 *
 * Separate from vite.config.js because this build has nothing to do with what
 * ships: it produces one Node module that renders each page to a string, into
 * .prerender/, which is gitignored and never deployed.
 *
 * publicDir is off so the build does not copy images, the sitemap and robots.txt
 * into .prerender on every run.
 */
export default defineConfig({
  plugins: [react()],
  publicDir: false,
  logLevel: 'warn',
  build: {
    ssr: 'src/prerender-entry.jsx',
    outDir: '.prerender',
    emptyOutDir: true,
    minify: false,
  },
});
