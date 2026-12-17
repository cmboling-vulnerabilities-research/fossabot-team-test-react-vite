// Search over docs. Reaches qs.parse (via adapter), moment parsing of
// user-typed date filters, lodash trim/toNumber.
import { parseQuery, stringifyQuery } from '../adapters/httpAdapter.js';
import { parseUserDate, normalizeNumber } from '../utils/index.js';

export function parseSearch(search) {
  const q = parseQuery(search);
  return {
    text: String(q.q || ''),
    since: q.since ? parseUserDate(q.since) : null,
    limit: q.limit ? normalizeNumber(q.limit) : 20,
    tags: Array.isArray(q.tags) ? q.tags : q.tags ? [q.tags] : [],
  };
}

export function buildSearch(params) {
  return `?${stringifyQuery(params)}`;
}

export function searchDocs(docs, query) {
  const needle = query.text.toLowerCase();
  return docs
    .filter((d) => !needle || d.title.toLowerCase().includes(needle) || d.body.toLowerCase().includes(needle))
    .filter((d) => !query.since || parseUserDate(d.updatedAt) >= query.since)
    .slice(0, query.limit || 20);
}
