import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Configurable base path for GitHub Pages (e.g. VITE_BASE_PATH=/portfolio-admin/)
// Defaults to '/' for Vercel, Netlify, custom domains, and localhost.
const base = process.env.VITE_BASE_PATH || '/';

export default defineConfig({
  base,
  plugins: [react()],
  server: {
    port: 5174,
    strictPort: false
  },
  preview: {
    port: 4174
  },
  build: {
    target: 'es2020',
    outDir: 'dist',
    sourcemap: false
  }
});
