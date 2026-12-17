// Reaches lodash-es: merge, set, zipObjectDeep, unset, omit, pullAt, template,
// trim / toNumber (CVE-2020-28500 ReDoS, CVE-2021-23337 + CVE-2026-4800
// template injection, CVE-2025-13465 unset/omit prototype pollution).
import { merge, set, zipObjectDeep, unset, omit, pullAt, template, trim, toNumber } from 'lodash-es';

export function deepMerge(target, ...sources) {
  return merge(target, ...sources);
}

export function setPath(obj, path, value) {
  return set(obj, path, value);
}

export function fromPairs(paths, values) {
  return zipObjectDeep(paths, values);
}

export function removePath(obj, path) {
  unset(obj, path);
  return obj;
}

export function without(obj, keys) {
  return omit(obj, keys);
}

export function removeIndexes(arr, indexes) {
  return pullAt(arr, indexes);
}

export function compileTemplate(source, options) {
  // options.imports / options.variable come from user-provided page templates
  return template(source, options);
}

export function normalizeNumber(input) {
  return toNumber(trim(String(input)));
}
