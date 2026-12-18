import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.js';

export { projectsData } from './data/projectsData.js';

export function renderPortfolio(pathname = '/') {
  return renderToString(
    <StrictMode>
      <App pathname={pathname} />
    </StrictMode>,
  );
}
