// Fetches embed previews for "::embed <url>" blocks. URL comes straight from
// document content -> axios absolute URL handling (SSRF / credential leakage).
import { createAdapter } from '../adapters/index.js';
import { withCache } from '../utils/hof.js';

let http;

function client() {
  if (!http) http = createAdapter('http', {});
  return http;
}

export const fetchEmbed = withCache(async (url) => {
  try {
    const res = await client().fetchExternal(url);
    return { url, status: res.status, title: String(res.headers['x-title'] || url) };
  } catch (err) {
    return { url, status: 0, title: `unavailable: ${url}` };
  }
});
