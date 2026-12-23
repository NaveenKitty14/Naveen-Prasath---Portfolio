import React from 'react';
import { createRoot } from 'react-dom/client';
import './styles/theme.css';
import './styles/admin.css';
import { AdminProvider } from './context/AdminContext';
import App from './App';

window.addEventListener('load', () => {
  if ('serviceWorker' in navigator && import.meta.env.PROD) {
    navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`).catch(() => {});
  }
});

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AdminProvider>
      <App />
    </AdminProvider>
  </React.StrictMode>
);
