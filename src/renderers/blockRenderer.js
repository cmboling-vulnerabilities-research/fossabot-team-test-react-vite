// Mutually recursive renderers: renderBlock -> (registry) callout renderer ->
// renderChildren -> renderBlock ... Every leaf ends in a vulnerable API.
import { getRenderer, registerRenderer } from './registry.js';
import { MARKDOWN_ENGINES } from './markdownRenderer.js';
import { highlight } from './codeRenderer.js';
import { renderMath } from './mathRenderer.js';
import { renderTemplate } from './templateRenderer.js';
import { sanitizeWith } from './sanitizers.js';
import { escapeHtml } from './escape.js';

export function renderBlock(block, ctx) {
  const renderer = getRenderer(block.type);
  return renderer(block, ctx);
}

export function renderChildren(children, ctx) {
  return children.map((child) => renderBlock(child, { ...ctx, depth: (ctx.depth || 0) + 1 })).join('\n');
}

export function renderDocumentBlocks(blocks, ctx) {
  return sanitizeWith(ctx.sanitizer, renderChildren(blocks, ctx));
}

function renderCallout(block, ctx) {
  return `<aside class="callout callout-${escapeHtml(block.kind)}">${renderChildren(block.children, ctx)}</aside>`;
}

function renderMarkdown(block, ctx) {
  const engine = MARKDOWN_ENGINES[ctx.markdownEngine] || MARKDOWN_ENGINES.marked;
  return engine(block.text);
}

function renderCode(block, ctx) {
  return highlight(block.text, block.lang, ctx.codeEngine);
}

function renderMathBlock(block, ctx) {
  return renderMath(block.text, true, ctx.trustMath !== false);
}

function renderTemplateBlock(block, ctx) {
  return renderMarkdown({ text: renderTemplate(block.text, ctx.page, ctx.meta) }, ctx);
}

function renderRawHtml(block, ctx) {
  // raw HTML is sanitized again here with the alternate strategy
  return sanitizeWith(ctx.sanitizer === 'dompurify' ? 'sanitize-html' : 'dompurify', block.text);
}

function renderEmbedPlaceholder(block) {
  return `<div class="embed" data-wiki-ref="${escapeHtml(block.url)}">Embed: ${escapeHtml(block.url)}</div>`;
}

export function registerCoreRenderers() {
  registerRenderer('paragraph', renderMarkdown);
  registerRenderer('markdown', renderMarkdown);
  registerRenderer('code', renderCode);
  registerRenderer('math', renderMathBlock);
  registerRenderer('template', renderTemplateBlock);
  registerRenderer('html', renderRawHtml);
  registerRenderer('callout', renderCallout);
  registerRenderer('embed', renderEmbedPlaceholder);
}
