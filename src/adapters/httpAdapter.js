// Reaches: axios.create, instance.request/get/post with caller-controlled URLs
// and merged config objects (CVE-2025-27152 absolute-URL SSRF, CVE-2024-39338,
// CVE-2026-25639 __proto__ in mergeConfig, many prototype-pollution gadgets),
// axios.formToJSON (CVE-2026-67312/67313), qs.stringify/qs.parse.
import axios from 'axios';
import qs from 'qs';
import { deepMerge } from '../utils/objects.js';
import { withRetry, withTrace } from '../utils/hof.js';

export const DEFAULT_BASE_URL = 'https://example.com';

export function createHttpAdapter(options = {}) {
  const instance = axios.create({
    baseURL: options.baseURL || DEFAULT_BASE_URL,
    timeout: 5000,
    withXSRFToken: options.withXSRFToken,
    paramsSerializer: (params) => qs.stringify(params, { arrayFormat: 'comma' }),
  });

  // Config is deep-merged from user settings before reaching axios.
  const request = withTrace('http.request', (config) =>
    instance.request(deepMerge({ headers: { 'X-Client': 'teamwiki' } }, options.defaults || {}, config)),
  );

  return {
    get: withRetry((url, params) => request({ method: 'get', url, params })),
    post: withRetry((url, data) => request({ method: 'post', url, data })),
    // url may be absolute: baseURL is ignored (CVE-2025-27152)
    fetchExternal: (url) => instance.get(url),
    request,
  };
}

export function formToObject(formElement) {
  return axios.formToJSON(new FormData(formElement));
}

export function parseQuery(search) {
  return qs.parse(search.replace(/^\?/, ''), { comma: true, depth: 10 });
}

export function stringifyQuery(params) {
  return qs.stringify(params, { arrayFormat: 'comma' });
}
