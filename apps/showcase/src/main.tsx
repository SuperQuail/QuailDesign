import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@super-quail/quail-design/styles.css';
import './showcase.css';
import { ShowcaseApp } from './App';

const container = document.getElementById('root');
if (!container) throw new Error('Root element not found');
createRoot(container).render(
  <StrictMode>
    <ShowcaseApp />
  </StrictMode>,
);
