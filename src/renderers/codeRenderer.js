// Code highlighting strategies.
// highlight.js 10.4.0: hljs.highlight / highlightAuto (GHSA-7wwv-vh3v-89cq grammar ReDoS)
// prismjs 1.26.0: Prism.highlight + command-line plugin (CVE-2022-23647 XSS,
// CVE-2024-53382 DOM clobbering via document.currentScript)
import hljs from 'highlight.js';
import Prism from 'prismjs';
import 'prismjs/components/prism-markup-templating.js';
import 'prismjs/components/prism-bash.js';
import 'prismjs/plugins/command-line/prism-command-line.js';
import { escapeHtml } from './escape.js';

export function highlightWithHljs(code, lang) {
  if (lang && hljs.getLanguage(lang)) return hljs.highlight(lang, code, true).value;
  return hljs.highlightAuto(code).value;
}

export function highlightWithPrism(code, lang) {
  const grammar = Prism.languages[lang] || Prism.languages.markup;
  return Prism.highlight(code, grammar, lang || 'markup');
}

export function highlightElement(element) {
  // runs Prism hooks incl. the command-line plugin's prompt/output handling
  Prism.highlightElement(element);
}

export const CODE_HIGHLIGHTERS = {
  hljs: highlightWithHljs,
  prism: highlightWithPrism,
  plain: (code) => escapeHtml(code),
};

export function highlight(code, lang, engine = 'hljs') {
  const fn = CODE_HIGHLIGHTERS[engine] || CODE_HIGHLIGHTERS.hljs;
  return `<pre class="code code-${engine}"><code class="language-${lang || 'text'}">${fn(code, lang)}</code></pre>`;
}
