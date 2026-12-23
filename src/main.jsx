import React from 'react';
import { createRoot } from 'react-dom/client';
import './styles/style.css';
import App from './App';

// Recover automatically once if a stale tab tries to load an outdated hashed chunk after a deploy
window.addEventListener('vite:preloadError', (event) => {
  event.preventDefault();
  const key = 'np_preload_reload_done';
  if (!sessionStorage.getItem(key)) {
    sessionStorage.setItem(key, '1');
    window.location.reload();
  }
});

// Clear the one-shot reload guard after the app boots successfully & register PWA service worker
window.addEventListener('load', () => {
  sessionStorage.removeItem('np_preload_reload_done');
  sessionStorage.removeItem('np_chunk_reload_done');
  if ('serviceWorker' in navigator && import.meta.env.PROD) {
    navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`).catch(() => {});
  }
});

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
