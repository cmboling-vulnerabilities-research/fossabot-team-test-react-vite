import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import 'katex/dist/katex.min.css';
import 'highlight.js/styles/github.css';
import 'prismjs/themes/prism.css';
import './styles.css';
import { App } from './App.jsx';
import { setLocale } from './utils/dates.js';
import { parseQuery } from './adapters/httpAdapter.js';

// ?lang= on first load sets the moment locale (CVE-2022-24785 path)
const { lang } = parseQuery(window.location.search);
if (lang) setLocale(String(lang));

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
