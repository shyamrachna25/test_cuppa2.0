import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // '/' for local dev, Render, Netlify and Vercel. The GitHub Pages workflow sets
  // VITE_BASE=/test_cuppa2.0/ because Pages serves the site from that subfolder.
  base: process.env.VITE_BASE || '/',
  plugins: [react()],
  css: {
    modules: {
      localsConvention: 'camelCaseOnly',
    },
  },
  test: {
    environment: 'node',
    include: ['src/**/*.test.js'],
  },
});
