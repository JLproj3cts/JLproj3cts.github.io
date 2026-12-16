import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
// Tipografías autoalojadas (SIL Open Font License 1.1): se sirven desde el propio dominio, sin servicios externos.
import '@fontsource-variable/bricolage-grotesque/standard.css';
import '@fontsource-variable/ibm-plex-sans/wght.css';
import './styles.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
