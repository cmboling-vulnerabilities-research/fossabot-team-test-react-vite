// Imports pages and settings. Reaches js-yaml load (merge keys: CVE-2025-64718,
// CVE-2026-53550/59869/84375), json5.parse, lodash merge/zipObjectDeep.
import yaml from 'js-yaml';
import JSON5 from 'json5';
import { deepMerge, fromPairs } from '../utils/objects.js';

const FRONTMATTER = /^---\n([\s\S]*?)\n---\n?/;

export function parseFrontmatter(source) {
  const match = FRONTMATTER.exec(source || '');
  if (!match) return { data: {}, content: source || '' };
  return { data: yaml.load(match[1]) || {}, content: source.slice(match[0].length) };
}

export function parseSettingsText(text, format = 'json5') {
  if (format === 'yaml') return yaml.load(text);
  return JSON5.parse(text);
}

export function importSettings(current, text, format) {
  const incoming = parseSettingsText(text, format);
  // flat "a.b.c" keys are expanded with zipObjectDeep, then deep-merged
  const flatKeys = Object.keys(incoming.flat || {});
  const expanded = fromPairs(flatKeys, flatKeys.map((k) => incoming.flat[k]));
  return deepMerge({}, current, incoming, expanded);
}
