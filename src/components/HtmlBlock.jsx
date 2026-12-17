import { withSanitizedHtml } from '../hoc/index.js';

function RawHtml({ html, className }) {
  return <div className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}

// Same raw component, three sanitizer paths -> three distinct call chains.
export const HtmlBlock = withSanitizedHtml(RawHtml);
export const StrictHtmlBlock = withSanitizedHtml(RawHtml, 'both');
export const LegacyHtmlBlock = withSanitizedHtml(RawHtml, 'sanitize-html');
