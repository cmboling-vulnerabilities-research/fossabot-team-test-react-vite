// HOC: wraps a component so its `html` prop is passed through DOMPurify (or the
// configured strategy) before it reaches dangerouslySetInnerHTML.
import { purify, sanitizeWith } from '../renderers/sanitizers.js';

export function withSanitizedHtml(Component, strategy) {
  function Sanitized({ html, ...rest }) {
    const clean = strategy ? sanitizeWith(strategy, html) : purify(html);
    return <Component {...rest} html={clean} />;
  }
  Sanitized.displayName = `withSanitizedHtml(${Component.displayName || Component.name || 'Component'})`;
  return Sanitized;
}
