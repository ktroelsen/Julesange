import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { EveningProvider } from './evening';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <EveningProvider>
      <App />
    </EveningProvider>
  </StrictMode>,
);

// Installable app (PWA). Only in production builds; in dev it would cache Vite's modules.
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js'));
}
