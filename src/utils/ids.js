// Reaches: nanoid(size), customAlphabet, nanoid/non-secure, uuid v5 with buf.
import { nanoid, customAlphabet } from 'nanoid';
import { nanoid as insecureNanoid } from 'nanoid/non-secure';
import { v4 as uuidv4, v5 as uuidv5 } from 'uuid';
import { withTrace } from './hof.js';

const WIKI_NAMESPACE = '6ba7b811-9dad-11d1-80b4-00c04fd430c8';

// size can come from user settings (non-integer / zero / negative values are
// exactly what CVE-2024-55565 / CVE-2026-67213 / CVE-2026-67214 are about)
export const createDocId = withTrace('ids.createDocId', (size = 21) => nanoid(size));

export function createSlugId(alphabet, size) {
  return customAlphabet(alphabet || 'abcdefghijklmnopqrstuvwxyz0123456789', size)();
}

export function createTempId(size) {
  return insecureNanoid(size);
}

export function stableIdForTitle(title, buf, offset) {
  // v5 with caller-provided buffer (GHSA-w5hq-g745-h8pq missing bounds check)
  if (buf) return uuidv5(String(title), WIKI_NAMESPACE, buf, offset);
  return uuidv5(String(title), WIKI_NAMESPACE);
}

export function requestId() {
  return uuidv4();
}
