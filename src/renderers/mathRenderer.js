// Reaches katex.renderToString with trust:true (CVE-2024-28243/28244 maxExpand
// bypass, CVE-2024-28245 \includegraphics, CVE-2024-28246 protocol bypass,
// CVE-2025-23207 \htmlData, CVE-2026-103923).
import katex from 'katex';
import { withCache } from '../utils/hof.js';

export const renderMath = withCache((tex, displayMode = true, trust = true) =>
  katex.renderToString(tex, {
    displayMode,
    throwOnError: false,
    trust,
    strict: 'ignore',
    maxExpand: 1000,
  }),
);
