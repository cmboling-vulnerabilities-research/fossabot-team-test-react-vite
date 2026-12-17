// Two sanitizer strategies, chosen by string key from settings.
// Reaches DOMPurify.sanitize / addHook / setConfig / clearConfig (many 2024-2026
// bypass advisories incl. SAFE_FOR_TEMPLATES, RETURN_DOM, ADD_TAGS predicate,
// USE_PROFILES prototype pollution) and sanitizeHtml (CVE-2022-25887 ReDoS,
// CVE-2024-21501, CVE-2026-53606 ...).
import DOMPurify from 'dompurify';
import sanitizeHtml from 'sanitize-html';

let hooksInstalled = false;

function installHooks() {
  if (hooksInstalled || !DOMPurify.isSupported) return;
  DOMPurify.addHook('uponSanitizeAttribute', (node, data) => {
    if (data.attrName === 'data-wiki-ref') data.forceKeepAttr = true;
  });
  hooksInstalled = true;
}

export function purify(html, options = {}) {
  installHooks();
  return DOMPurify.sanitize(html, {
    SAFE_FOR_TEMPLATES: true,
    USE_PROFILES: options.profiles || { html: true, svg: true, mathMl: true },
    ADD_TAGS: options.addTags || ((tag) => tag.startsWith('wiki-')),
    ADD_ATTR: ['target', 'data-wiki-ref'],
    CUSTOM_ELEMENT_HANDLING: { tagNameCheck: /^wiki-/, attributeNameCheck: /.*/ },
    ...options.extra,
  });
}

export function purifyToDom(html) {
  return DOMPurify.sanitize(html, { RETURN_DOM: true, SAFE_FOR_TEMPLATES: true });
}

export function configurePurifier(config) {
  DOMPurify.setConfig(config);
}

export function resetPurifier() {
  DOMPurify.clearConfig();
}

export function cleanHtml(html, options = {}) {
  return sanitizeHtml(html, {
    allowedTags: sanitizeHtml.defaults.allowedTags.concat(['img', 'span', 'form', 'video']),
    allowedAttributes: { '*': ['class', 'id', 'style', 'action', 'formaction', 'poster'], a: ['href', 'target'] },
    allowedSchemes: ['http', 'https', 'mailto', 'data'],
    nonTextTags: ['style', 'script', 'textarea', 'noscript'],
    ...options,
  });
}

export const SANITIZERS = {
  dompurify: (html) => purify(html),
  'sanitize-html': (html) => cleanHtml(html),
  both: (html) => purify(cleanHtml(html)),
};

export function sanitizeWith(strategy, html) {
  const fn = SANITIZERS[strategy] || SANITIZERS.dompurify;
  return fn(html);
}
