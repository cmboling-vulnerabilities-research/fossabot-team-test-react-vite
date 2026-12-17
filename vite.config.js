import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import wikiAssetsPlugin from './build/vite-plugin-wiki-assets.js';

// NOTE: server.host = true exposes the dev server on the network, which is
// exactly the configuration affected by GHSA-p4f5-76q4-ffq7 (CVE-2026-140097).
// This is an intentionally vulnerable test fixture. Do not do this for real.
export default defineConfig({
  plugins: [
    react(),
    wikiAssetsPlugin({
      prefix: 'tw',
      themeGlob: 'theme-{light,dark}-{a..c}',
      patterns: ['src/**/*.{js,jsx}', '!src/**/*.test.{js,jsx}'],
    }),
  ],
  server: { host: true, port: 5173 },
  preview: { host: true, port: 4173 },
  css: { postcss: './postcss.config.js' },
});
