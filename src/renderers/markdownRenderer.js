// Two markdown engines chosen by string key.
// marked.parse (CVE-2022-21680 / CVE-2022-21681 ReDoS in block.def / inline.reflinkSearch)
// MarkdownIt#render with html/linkify/typographer (CVE-2026-2327, CVE-2026-48988,
// CVE-2026-111759, CVE-2026-111766, GHSA-253c-mchw-3w2r)
import { marked } from 'marked';
import MarkdownIt from 'markdown-it';
import { withCache } from '../utils/hof.js';

marked.setOptions({ gfm: true, breaks: false, headerIds: true });

const md = new MarkdownIt({ html: true, linkify: true, typographer: true });

export const renderWithMarked = withCache((source) => marked.parse(source));

export const renderWithMarkdownIt = withCache((source) => md.render(source));

export function renderInline(source, engine = 'marked') {
  return engine === 'markdown-it' ? md.renderInline(source) : marked.parseInline(source);
}

export const MARKDOWN_ENGINES = {
  marked: renderWithMarked,
  'markdown-it': renderWithMarkdownIt,
};
