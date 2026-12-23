import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Configurable base path for GitHub Pages project sites (e.g. VITE_BASE_PATH=/portfolio/)
// Defaults to '/' for Vercel, Netlify, custom domains, and user.github.io sites.
const base = process.env.VITE_BASE_PATH || '/';

export default defineConfig({
  base,
  plugins: [react()],
  server: {
    port: 5173,
    open: false
  },
  preview: {
    port: 4173
  },
  build: {
    target: 'es2020',
    outDir: 'dist',
    cssCodeSplit: true,
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom']
        }
      }
    }
  }
});
