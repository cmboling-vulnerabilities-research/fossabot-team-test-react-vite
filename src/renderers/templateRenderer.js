// Page templates: "::template" blocks are compiled with lodash template using
// imports/variable from the document's frontmatter (CVE-2021-23337, CVE-2026-4800).
import { compileTemplate } from '../utils/objects.js';
import { formatDate } from '../utils/dates.js';

export function renderTemplate(source, data = {}, meta = {}) {
  const compiled = compileTemplate(source, {
    variable: meta.templateVariable || 'page',
    imports: { formatDate, ...(meta.templateImports || {}) },
  });
  return compiled(data);
}
