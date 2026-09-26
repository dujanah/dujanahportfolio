import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { initialEdition } from './lib/edition';
import './styles/global.css';

// Pick the cover edition before the first paint, so there is no flash.
document.documentElement.dataset.edition = initialEdition();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
