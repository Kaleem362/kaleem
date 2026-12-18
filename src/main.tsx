import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { Analytics } from '@vercel/analytics/react';
import './styles/index.css';
import './styles/motion.css';
import App from './App.js';

const rootElement = document.getElementById('root');
if (rootElement) {
  const portfolio = (
    <StrictMode>
      <App pathname={window.location.pathname} />
      <Analytics />
    </StrictMode>
  );

  if (rootElement.hasAttribute('data-prerendered')) {
    hydrateRoot(rootElement, portfolio);
  } else {
    createRoot(rootElement).render(portfolio);
  }
}
