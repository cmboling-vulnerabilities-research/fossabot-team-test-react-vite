# Vulnerabilities (intentional)

Every pin below was verified on 2026-12-16 against the GitHub Advisory Database
(`gh api /advisories?ecosystem=npm&affects=<pkg>@<version>`). Duplicate and withdrawn
advisories are omitted. "Fixed" is the first patched version on the affected line.

## npm audit (`npm audit --package-lock-only`)

| critical | high | moderate | low | total |
|---|---|---|---|---|
| 2 | 16 | 5 | 0 | 23 |

Vulnerable packages reported: `@babel/traverse` (critical), `axios` (high), `braces` (high), `dompurify` (high), `highlight.js` (moderate), `js-yaml` (high), `json5` (high), `katex` (moderate), `linkify-it` (high, transitive), `lodash-es` (high), `markdown-it` (high), `marked` (high), `micromatch` (moderate), `moment` (high), `nanoid` (high), `postcss` (high), `prismjs` (high), `qs` (moderate), `react-router` (high), `sanitize-html` (high), `turbo-stream` (high, transitive), `uuid` (moderate), `vite` (critical).

## Summary

| Package | Pinned | Scope | Advisories | Worst | Upgrade to clear all | Vulnerable API reached | Caller |
|---|---|---|---|---|---|---|---|
| `vite` | 8.3.5 | dev | 1 | critical | 8.3.7 | dev server with `server.host: true` (`npm run dev`); `defineConfig` | `vite.config.js` |
| `postcss` | 8.4.27 | dev | 5 | high | 8.5.23 | `postcss([...]).process(css, { map })` with `from` unset; Vite CSS pipeline | `build/vite-plugin-wiki-assets.js, postcss.config.js` |
| `@babel/traverse` | 7.22.0 | dev | 1 | critical | 7.23.2 | `traverse(ast, visitors)`, `path.evaluate()`, `path.evaluateTruthy()` | `scripts/build-index.mjs` |
| `micromatch` | 4.0.5 | dev | 1 | medium | 4.0.8 | `micromatch(list, patterns)`, `micromatch.isMatch()` | `scripts/build-index.mjs, build/vite-plugin-wiki-assets.js` |
| `braces` | 3.0.2 | dev | 1 | high | 3.0.3 | `braces.expand(pattern)` | `scripts/build-index.mjs, build/vite-plugin-wiki-assets.js` |
| `axios` | 1.6.0 | runtime | 31 | high | 1.20.0 | `axios.create`, `instance.request/get/post` (merged config, absolute user URLs), `axios.formToJSON` | `src/adapters/httpAdapter.js` |
| `dompurify` | 3.1.0 | runtime | 25 | high | 3.5.0 (+ unpatched advisory) | `DOMPurify.sanitize` (SAFE_FOR_TEMPLATES, USE_PROFILES, ADD_TAGS fn, CUSTOM_ELEMENT_HANDLING, RETURN_DOM), `addHook`, `setConfig`, `clearConfig` | `src/renderers/sanitizers.js` |
| `sanitize-html` | 2.7.0 | runtime | 7 | high | 2.18.0 | `sanitizeHtml(html, opts)` incl. action/formaction/poster attrs, nonTextTags | `src/renderers/sanitizers.js` |
| `marked` | 4.0.9 | runtime | 2 | high | 4.0.10 | `marked.parse`, `marked.parseInline` | `src/renderers/markdownRenderer.js` |
| `markdown-it` | 13.0.1 | runtime | 5 | high | 14.3.3 (major bump) | `new MarkdownIt({html, linkify, typographer}).render/renderInline` | `src/renderers/markdownRenderer.js` |
| `lodash-es` | 4.17.20 | runtime | 4 | high | 4.18.0 | `template` (imports/variable), `merge`, `set`, `zipObjectDeep`, `unset`, `omit`, `pullAt`, `trim`, `toNumber` | `src/utils/objects.js` |
| `moment` | 2.29.1 | runtime | 2 | high | 2.29.4 | `moment(userString)` (RFC2822 parse), `moment.locale(userLocale)` | `src/utils/dates.js` |
| `highlight.js` | 10.4.0 | runtime | 1 | medium | 10.4.1 | `hljs.highlight(lang, code)`, `hljs.highlightAuto` | `src/renderers/codeRenderer.js` |
| `prismjs` | 1.26.0 | runtime | 2 | high | 1.30.0 | `Prism.highlight`, `Prism.highlightElement`, command-line plugin import | `src/renderers/codeRenderer.js` |
| `katex` | 0.16.9 | runtime | 6 | medium | 0.18.2 | `katex.renderToString(tex, { trust: true, maxExpand })` | `src/renderers/mathRenderer.js` |
| `json5` | 2.2.1 | runtime | 1 | high | 2.2.2 | `JSON5.parse` | `src/adapters/storageAdapter.js, src/services/importService.js` |
| `js-yaml` | 4.1.0 | runtime | 5 | high | 4.3.2 | `yaml.load` (frontmatter + settings, merge keys) | `src/services/importService.js` |
| `qs` | 6.11.0 | runtime | 4 | medium | 6.16.1 | `qs.parse(search, { comma: true })`, `qs.stringify({ arrayFormat: "comma" })` | `src/adapters/httpAdapter.js` |
| `nanoid` | 3.3.7 | runtime | 4 | high | 3.3.18 | `nanoid(size)`, `customAlphabet(alphabet, size)`, `nanoid/non-secure` | `src/utils/ids.js` |
| `uuid` | 9.0.0 | runtime | 1 | medium | 11.1.1 (major bump) | `v5(name, namespace, buf, offset)` | `src/utils/ids.js` |
| `react-router` | 7.5.0 | runtime | 18 | high | 7.18.5 | `createBrowserRouter`, `matchPath`, `redirect`, `useNavigate`, `<Link>` | `src/routes/index.jsx, src/components/*.jsx` |

## Details per package

### vite@8.3.5 (dev)

Reached via dev server with `server.host: true` (`npm run dev`); `defineConfig` in `vite.config.js`.

| GHSA | CVE | Severity | Affected range(s) | Fixed | Published | Summary |
|---|---|---|---|---|---|---|
| GHSA-p4f5-76q4-ffq7 | CVE-2026-140097 | critical | `>= 8.3.0, < 8.3.7; >= 8.2.0, < 8.2.5; >= 8.0.0, < 8.1.7; >= 7.0.0, < 7.3.8; >= 4.0.0, < 6.4.6` | 8.3.7; 8.2.5; 8.1.7; 7.3.8; 6.4.6 | 2026-12-16 | Vite: Network-exposed development server permits remote code execution |

### postcss@8.4.27 (dev)

Reached via `postcss([...]).process(css, { map })` with `from` unset; Vite CSS pipeline in `build/vite-plugin-wiki-assets.js, postcss.config.js`.

| GHSA | CVE | Severity | Affected range(s) | Fixed | Published | Summary |
|---|---|---|---|---|---|---|
| GHSA-r28c-9q8g-f849 | CVE-2026-73646 | high | `<= 8.5.17` | 8.5.18 | 2026-07-24 | PostCSS: Path Traversal in Previous Source Map Auto-Loading (sourceMappingURL) leads to Arbitrary .map File Disclosure |
| GHSA-6g55-p6wh-862q | CVE-2026-45623 | high | `<= 8.5.11` | 8.5.12 | 2026-07-23 | PostCSS: Arbitrary file read and information disclosure via attacker-controlled sourceMappingURL in CSS comments |
| GHSA-fxqj-rqcc-2cmp | CVE-2026-69153 | medium | `<= 8.5.22` | 8.5.23 | 2026-08-03 | PostCSS: incomplete fix of GHSA-6g55-p6wh-862q — attacker-controlled sourceMappingURL reads arbitrary .map files when `from` is unset |
| GHSA-qx2v-qp2m-jg93 | CVE-2026-41305 | medium | `< 8.5.10` | 8.5.10 | 2026-04-24 | PostCSS has XSS via Unescaped </style> in its CSS Stringify Output |
| GHSA-7fh5-64p2-3v2j | CVE-2023-44270 | medium | `< 8.4.31` | 8.4.31 | 2023-09-30 | PostCSS line return parsing error |

### @babel/traverse@7.22.0 (dev)

Reached via `traverse(ast, visitors)`, `path.evaluate()`, `path.evaluateTruthy()` in `scripts/build-index.mjs`.

| GHSA | CVE | Severity | Affected range(s) | Fixed | Published | Summary |
|---|---|---|---|---|---|---|
| GHSA-67hx-6x53-jw92 | CVE-2023-45133 | critical | `< 7.23.2; >= 8.0.0-alpha.0, < 8.0.0-alpha.4` | 7.23.2; 8.0.0-alpha.4 | 2023-10-16 | Babel vulnerable to arbitrary code execution when compiling specifically crafted malicious code |

### micromatch@4.0.5 (dev)

Reached via `micromatch(list, patterns)`, `micromatch.isMatch()` in `scripts/build-index.mjs, build/vite-plugin-wiki-assets.js`.

| GHSA | CVE | Severity | Affected range(s) | Fixed | Published | Summary |
|---|---|---|---|---|---|---|
| GHSA-952p-6rrq-rcjv | CVE-2024-4067 | medium | `< 4.0.8` | 4.0.8 | 2024-05-14 | Regular Expression Denial of Service (ReDoS) in micromatch |

### braces@3.0.2 (dev)

Reached via `braces.expand(pattern)` in `scripts/build-index.mjs, build/vite-plugin-wiki-assets.js`.

| GHSA | CVE | Severity | Affected range(s) | Fixed | Published | Summary |
|---|---|---|---|---|---|---|
| GHSA-grv7-fg5c-xmjg | CVE-2024-4068 | high | `< 3.0.3` | 3.0.3 | 2024-05-14 | Uncontrolled resource consumption in braces |

### axios@1.6.0 (runtime)

Reached via `axios.create`, `instance.request/get/post` (merged config, absolute user URLs), `axios.formToJSON` in `src/adapters/httpAdapter.js`.

| GHSA | CVE | Severity | Affected range(s) | Fixed | Published | Summary |
|---|---|---|---|---|---|---|
| GHSA-hfxv-24rg-xrqf | CVE-2026-44496 | high | `>= 1.0.0, < 1.16.0; <= 0.31.1` | 1.16.0; 0.32.0 | 2026-06-04 | Axios: Regular Expression Denial of Service (ReDoS) via Cookie Name Injection |
| GHSA-p92q-9vqr-4j8v | CVE-2026-44487 | high | `>= 1.0.0, < 1.16.0; <= 0.31.1` | 1.16.0; 0.32.0 | 2026-06-04 | Axios: Proxy-Authorization Credential Leak to Origin Server Across HTTP-to-HTTPS Redirect in Axios Node.js HTTP Adapter |
| GHSA-j5f8-grm9-p9fc | CVE-2026-44486 | high | `>= 1.0.0, < 1.16.0; <= 0.31.1` | 1.16.0; 0.32.0 | 2026-06-04 | Axios: Proxy-Authorization header leaks to redirect target when proxy is re-evaluated to direct connection |
| GHSA-3g43-6gmg-66jw | CVE-2026-44495 | high | `>= 1.0.0, < 1.15.2; >= 0.19.0, < 0.31.1` | 1.15.2; 0.31.1 | 2026-05-29 | axios Vulnerable to Credential Theft and Response Hijacking via Prototype Pollution Gadget in Config Merge |
| GHSA-35jp-ww65-95wh | CVE-2026-44494 | high | `>= 1.0.0, < 1.16.0` | 1.16.0 | 2026-05-29 | axios Vulnerable to Full Man-in-the-Middle via Prototype Pollution Gadget in `config.proxy` |
| GHSA-pf86-5x62-jrwf | CVE-2026-42033 | high | `>= 1.0.0, < 1.15.1; <= 0.31.0` | 1.15.1; 0.31.1 | 2026-05-05 | Axios: Prototype Pollution Gadgets - Response Tampering, Data Exfiltration, and Request Hijacking |
| GHSA-6chq-wfr3-2hj9 | CVE-2026-42035 | high | `>= 1.0.0, < 1.15.1; <= 0.31.0` | 1.15.1; 0.31.1 | 2026-05-05 | Axios: Header Injection via Prototype Pollution |
| GHSA-pmwg-cvhr-8vh7 | CVE-2026-42043 | high | `>= 1.0.0, < 1.15.1; <= 0.31.0` | 1.15.1; 0.31.1 | 2026-05-05 | Axios: Incomplete Fix for CVE-2025-62718 — NO_PROXY Protection Bypassed via RFC 1122 Loopback Subnet (127.0.0.0/8) in Axios 1.15.0 |
| GHSA-q8qp-cvcw-x6jj | CVE-2026-42264 | high | `>= 1.0.0, < 1.15.2` | 1.15.2 | 2026-05-05 | Axios has prototype pollution read-side gadgets in HTTP adapter that allow credential injection and request hijacking |
| GHSA-43fc-jf86-j433 | CVE-2026-25639 | high | `>= 1.0.0, <= 1.13.4; <= 0.30.2` | 1.13.5; 0.30.3 | 2026-02-09 | Axios is Vulnerable to Denial of Service via __proto__ Key in mergeConfig |
| GHSA-4hjh-wcwx-xvwj | CVE-2025-58754 | high | `>= 1.0.0, < 1.12.0; >= 0.28.0, < 0.30.2` | 1.12.0; 0.30.2 | 2025-09-11 | Axios is vulnerable to DoS attack through lack of data size check |
| GHSA-jr5f-v2jv-69x6 | CVE-2025-27152 | high | `>= 1.0.0, < 1.8.2; < 0.30.0` | 1.8.2; 0.30.0 | 2025-03-07 | axios Requests Vulnerable To Possible SSRF and Credential Leakage via Absolute URL |
| GHSA-8hc4-vh64-cxmj | CVE-2024-39338 | high | `>= 1.3.2, <= 1.7.3` | 1.7.4 | 2024-08-12 | Server-Side Request Forgery in axios |
| GHSA-j8rh-479h-cp32 | CVE-2026-101904 | medium | `>= 1.0.0, < 1.20.0` | 1.20.0 | 2026-09-30 | Axios: Header Injection via Inherited headers After Minimal Interceptor |
| GHSA-9fr6-4gfg-395g | CVE-2026-101902 | medium | `>= 0.27.2, < 0.34.0; >= 1.0.0, < 1.20.0` | 0.34.0; 1.20.0 | 2026-09-30 | Axios: Prototype-Pollution Gadget in the Default Instance Allows Inherited Object.prototype.method to Override HTTP Method |
| GHSA-7q8q-rj6j-mhjq | CVE-2026-67319 | medium | `>= 0.8.0, < 0.33.0; >= 1.0.0, < 1.18.0` | 0.33.0; 1.18.0 | 2026-07-20 | Axios: Nested axios option objects can consume polluted prototype values |
| GHSA-mmx7-hfxf-jppx | CVE-2026-67316 | medium | `>= 1.0.0, < 1.18.0; < 0.33.0` | 1.18.0; 0.33.0 | 2026-07-20 | Axios: Prototype pollution gadgets can alter axios request construction |
| GHSA-42h9-826w-cgv3 | CVE-2026-67313 | medium | `>= 0.28.0, < 0.33.0; >= 1.0.0, < 1.18.0` | 0.33.0; 1.18.0 | 2026-07-20 | Axios: Excessive recursion in formDataToJSON can cause denial of service |
| GHSA-pmv8-rq9r-6j72 | CVE-2026-67312 | medium | `>= 0.28.0, < 0.33.0; >= 1.0.0, < 1.18.0` | 0.33.0; 1.18.0 | 2026-07-20 | Axios: Deep formToJSON Key Recursion Can Cause Denial of Service |
| GHSA-898c-q2cr-xwhg | CVE-2026-44490 | medium | `>= 1.0.0, < 1.16.0; <= 0.31.1` | 1.16.0; 0.32.0 | 2026-05-29 | axios has DoS & Header Injection via Prototype Pollution Read-Side Gadgets in axios merge functions |
| GHSA-445q-vr5w-6q77 | CVE-2026-42037 | medium | `>= 1.0.0, < 1.15.1` | 1.15.1 | 2026-05-05 | Axios: CRLF Injection in multipart/form-data body via unsanitized blob.type in formDataToStream |
| GHSA-m7pr-hjqh-92cm | CVE-2026-42038 | medium | `>= 1.0.0, < 1.15.1; <= 0.31.0` | 1.15.1; 0.31.1 | 2026-05-05 | Axios: no_proxy bypass via IP alias allows SSRF |
| GHSA-62hf-57xw-28j9 | CVE-2026-42039 | medium | `>= 1.0.0, < 1.15.1; <= 0.31.0` | 1.15.1; 0.31.1 | 2026-05-05 | Axios: unbounded recursion in toFormData causes DoS via deeply nested request data |
| GHSA-5c9x-8gcm-mpgx | CVE-2026-42034 | medium | `>= 1.0.0, < 1.15.1; <= 0.31.0` | 1.15.1; 0.31.1 | 2026-05-05 | Axios' HTTP adapter-streamed uploads bypass maxBodyLength when maxRedirects: 0 |
| GHSA-vf2m-468p-8v99 | CVE-2026-42036 | medium | `>= 1.0.0, < 1.15.1; <= 0.31.0` | 1.15.1; 0.31.1 | 2026-05-05 | Axios: HTTP adapter streamed responses bypass maxContentLength |
| GHSA-xx6v-rp6x-q39c | CVE-2026-42042 | medium | `>= 1.0.0, < 1.15.1; <= 0.31.0` | 1.15.1; 0.31.1 | 2026-05-05 | Axios: XSRF Token Cross-Origin Leakage via Prototype Pollution Gadget in `withXSRFToken` Boolean Coercion |
| GHSA-w9j2-pvgh-6h63 | CVE-2026-42041 | medium | `>= 1.0.0, < 1.15.1; <= 0.31.0` | 1.15.1; 0.31.1 | 2026-05-05 | Axios: Authentication Bypass via Prototype Pollution Gadget in `validateStatus` Merge Strategy |
| GHSA-3w6x-2g7m-8v23 | CVE-2026-42044 | medium | `>= 1.0.0, < 1.15.2` | 1.15.2 | 2026-05-05 | Axios: Invisible JSON Response Tampering via Prototype Pollution Gadget in `parseReviver` |
| GHSA-fvcv-3m26-pcqx | CVE-2026-40175 | medium | `>= 1.0.0, < 1.15.0; < 0.31.0` | 1.15.0; 0.31.0 | 2026-04-10 | Axios has Unrestricted Cloud Metadata Exfiltration via Header Injection Chain |
| GHSA-3p68-rc4w-qgx5 | CVE-2025-62718 | medium | `>= 1.0.0, < 1.15.0; < 0.31.0` | 1.15.0; 0.31.0 | 2026-04-09 | Axios has a NO_PROXY Hostname Normalization Bypass that Leads to SSRF |
| GHSA-xhjh-pmcv-23jw | CVE-2026-42040 | low | `>= 1.0.0, < 1.15.1; <= 0.31.0` | 1.15.1; 0.31.1 | 2026-05-05 | Axios: Null Byte Injection via Reverse-Encoding in AxiosURLSearchParams |

### dompurify@3.1.0 (runtime)

Reached via `DOMPurify.sanitize` (SAFE_FOR_TEMPLATES, USE_PROFILES, ADD_TAGS fn, CUSTOM_ELEMENT_HANDLING, RETURN_DOM), `addHook`, `setConfig`, `clearConfig` in `src/renderers/sanitizers.js`.

| GHSA | CVE | Severity | Affected range(s) | Fixed | Published | Summary |
|---|---|---|---|---|---|---|
| GHSA-hrxw-jjj6-2g2j | CVE-2026-144292 | high | `< 3.5.0` | 3.5.0 | 2026-12-03 | DOMPurify SAFE_FOR_TEMPLATES bypass: nested <form> makes a template expression reassemble when sanitized output is reparsed |
| GHSA-gx9m-whjm-85jf | CVE-2024-47875 | high | `< 2.5.0; >= 3.0.0, < 3.1.3` | 2.5.0; 3.1.3 | 2024-10-11 | DOMpurify has a nesting-based mXSS |
| GHSA-mmhx-hmjr-r674 | CVE-2024-45801 | high | `< 2.5.4; >= 3.0.0, < 3.1.3` | 2.5.4; 3.1.3 | 2024-09-16 | DOMPurify allows tampering by prototype pollution |
| GHSA-qm7q-q8h9-jg8q | CVE-2026-140391 | medium | `< 3.4.18` | 3.4.18 | 2026-12-03 | DOMPurify: SAFE_FOR_TEMPLATES bypass: template expressions reassemble when sanitized output is reparsed (nested <form> and orphaned end tags) |
| GHSA-55q2-fjhq-7xh7 | - | medium | `<= 3.4.12` | 3.4.13 | 2026-08-07 | DOMPurify: IN_PLACE hook removal leaves a detached subtree executable, causing XSS |
| GHSA-cmwh-pvxp-8882 | CVE-2026-65898 | medium | `<= 3.4.10` | 3.4.11 | 2026-06-18 | DOMPurify: Permanent `ALLOWED_ATTR` pollution via `setConfig()` bypassing the hook clone-guard (incomplete fix of the 3.4.7 hook-pollution patch) |
| GHSA-rp9w-3fw7-7cwq | CVE-2026-49978 | medium | `<= 3.4.6` | 3.4.7 | 2026-06-15 | DOMPurify IN_PLACE Sanitization Bypass via Attached Shadow Root Inside <template>.content |
| GHSA-76mc-f452-cxcm | CVE-2026-65902 | medium | `< 3.4.7` | 3.4.7 | 2026-06-15 | DOMPurify: Hook mutation of `data.allowedTags` / `data.allowedAttributes` permanently pollutes `DEFAULT_ALLOWED_TAGS` / `DEFAULT_ALLOWED_ATTR` |
| GHSA-hpcv-96wg-7vj8 | CVE-2026-49458 | medium | `<= 3.4.5` | 3.4.6 | 2026-06-15 | DOMPurify: Cross-realm IN_PLACE sanitization leaves executable markup intact via realm-bound `instanceof` checks |
| GHSA-r47g-fvhr-h676 | CVE-2026-49459 | medium | `<= 3.4.5` | 3.4.6 | 2026-06-15 | DOMPurify: IN_PLACE mode preserves attributes of a clobbered root element, allowing XSS via attacker-controlled root DOM |
| GHSA-h7mw-gpvr-xq4m | CVE-2026-41240 | medium | `< 3.4.0` | 3.4.0 | 2026-04-22 | DOMPurify: FORBID_TAGS bypassed by function-based ADD_TAGS predicate (asymmetry with FORBID_ATTR fix) |
| GHSA-crv5-9vww-q3g8 | CVE-2026-41239 | medium | `>= 1.0.10, < 3.4.0` | 3.4.0 | 2026-04-22 | DOMPurify has a SAFE_FOR_TEMPLATES bypass in RETURN_DOM mode |
| GHSA-v9jr-rg53-9pgp | CVE-2026-41238 | medium | `>= 3.0.1, < 3.4.0` | 3.4.0 | 2026-04-22 | DOMPurify: Prototype Pollution to XSS Bypass via CUSTOM_ELEMENT_HANDLING Fallback |
| GHSA-39q2-94rc-95cp | CVE-2026-65903 | medium | `<= 3.3.3` | 3.4.0 | 2026-04-16 | DOMPurify's ADD_TAGS function form bypasses FORBID_TAGS due to short-circuit evaluation |
| GHSA-cjmm-f4jc-qw8r | CVE-2026-65912 | medium | `<= 3.3.1` | 3.3.2 | 2026-04-03 | DOMPurify ADD_ATTR predicate skips URI validation |
| GHSA-cj63-jhhr-wcxv | CVE-2026-65913 | medium | `<= 3.3.1` | 3.3.2 | 2026-04-03 | DOMPurify USE_PROFILES prototype pollution allows event handlers |
| GHSA-h8r8-wccr-v5f2 | CVE-2026-65914 | medium | `< 3.3.2` | 3.3.2 | 2026-03-27 | DOMPurify is vulnerable to mutation-XSS via Re-Contextualization  |
| GHSA-vhxf-7vqr-mrjg | CVE-2025-26791 | medium | `< 3.2.4` | 3.2.4 | 2025-02-14 | DOMPurify allows Cross-site Scripting (XSS) |
| GHSA-mrv2-3pqr-j5jr | - | low | `<= 3.4.16` | 3.4.17 | 2026-10-22 | DOMPurify IN_PLACE: hook that removes a parent or sibling leaves the detached subtree's event handlers armed (incomplete fix for GHSA-p98j-92pf-mc4p) |
| GHSA-c6gr-qvv4-5v3f | - | low | `<= 3.4.16` | 3.4.17 | 2026-10-22 | DOMPurify: SMIL attributeName=href guard is skipped when PARSER_MEDIA_TYPE is application/xhtml+xml |
| GHSA-6688-9rhm-gjv2 | - | low | `<= 3.4.15` | 3.4.16 | 2026-10-05 | DOMPurify: IN_PLACE returns a force-removed rawtext root whose text carries attacker markup — pure HTML reparse executes |
| GHSA-c2j3-45gr-mqc4 | CVE-2026-66010 | low | `<= 3.4.11` | 3.4.12 | 2026-07-21 | DOMPurify: `CUSTOM_ELEMENT_HANDLING` bypasses `afterSanitizeElements` for allowed custom elements. |
| GHSA-vxr8-fq34-vvx9 | CVE-2026-65899 | low | `< 3.4.9` | 3.4.9 | 2026-06-15 | DOMPurify: Trusted Types policy survives `clearConfig()` and can poison later `RETURN_TRUSTED_TYPE` output |
| GHSA-gvmj-g25r-r7wr | CVE-2026-65900 | low | `>= 3.0.0, <= 3.4.7` | 3.4.8 | 2026-06-15 | DOMPurify: SAFE_FOR_TEMPLATES bypass - template expressions survive sanitization inside <template> content when using DOM output modes |
| GHSA-x4vx-rjvf-j5p4 | CVE-2026-65901 | low | `<= 3.4.6` | none | 2026-06-15 | DOMPurify: `IN_PLACE` mode trusts attacker-controlled `nodeName` on live non-form nodes, allowing script retention and XSS via attacker-supplied DOM objects |

### sanitize-html@2.7.0 (runtime)

Reached via `sanitizeHtml(html, opts)` incl. action/formaction/poster attrs, nonTextTags in `src/renderers/sanitizers.js`.

| GHSA | CVE | Severity | Affected range(s) | Fixed | Published | Summary |
|---|---|---|---|---|---|---|
| GHSA-cgfm-xwp7-2cvr | CVE-2022-25887 | high | `< 2.7.1` | 2.7.1 | 2022-08-31 | Sanitize-html Vulnerable To REDoS Attacks |
| GHSA-cv27-6wvh-8x7j | CVE-2026-113661 | medium | `< 2.18.0` | 2.18.0 | 2026-10-20 | ApostropheCMS: Incomplete CVE-2026-53606: `meta http-equiv=refresh` `content` still ships `javascript:` / `data:` URLs |
| GHSA-x3q4-9hxx-gx8m | CVE-2026-113654 | medium | `< 2.18.0` | 2.18.0 | 2026-10-20 | ApostropheCMS sanitize-html: nonTextTags discard region ends early on an implied close, letting <noscript> content render |
| GHSA-jxwj-j7wr-gfrw | CVE-2026-63670 | medium | `<= 2.17.5` | 2.17.6 | 2026-09-03 | ApostropheCMS: Mutation-XSS / allowedTags bypass via literal `</textarea/>` solidus close |
| GHSA-g8qq-57p8-ggw5 | CVE-2026-84371 | medium | `>= 1.9.0, <= 2.17.6` | 2.17.7 | 2026-09-01 | ApostropheCMS: Stored XSS via SVG SMIL URI-list scheme-policy bypass |
| GHSA-vccv-cmxp-4j9h | CVE-2026-53606 | medium | `>= 1.18.0, <= 2.17.4` | 2.17.5 | 2026-07-31 | sanitize-html has incomplete URI scheme validation in that allows javascript: URIs through action, formaction, data, poster, and background attributes |
| GHSA-rm97-x556-q36h | CVE-2024-21501 | medium | `< 2.12.1` | 2.12.1 | 2024-02-24 | sanitize-html Information Exposure vulnerability |

### marked@4.0.9 (runtime)

Reached via `marked.parse`, `marked.parseInline` in `src/renderers/markdownRenderer.js`.

| GHSA | CVE | Severity | Affected range(s) | Fixed | Published | Summary |
|---|---|---|---|---|---|---|
| GHSA-5v2h-r2cx-5xgj | CVE-2022-21681 | high | `< 4.0.10` | 4.0.10 | 2022-01-14 | Inefficient Regular Expression Complexity in marked |
| GHSA-rrrm-qjm4-v8hf | CVE-2022-21680 | high | `< 4.0.10` | 4.0.10 | 2022-01-14 | Inefficient Regular Expression Complexity in marked |

### markdown-it@13.0.1 (runtime)

Reached via `new MarkdownIt({html, linkify, typographer}).render/renderInline` in `src/renderers/markdownRenderer.js`.

| GHSA | CVE | Severity | Affected range(s) | Fixed | Published | Summary |
|---|---|---|---|---|---|---|
| GHSA-r7fv-28h4-cvq7 | CVE-2026-111759 | high | `>= 15.0.0, < 15.0.2; < 14.3.2` | 15.0.2; 14.3.2 | 2026-10-20 | markdown-it: Quadratic complexity in smartquotes with unmatched closing quotes |
| GHSA-253c-mchw-3w2r | - | medium | `= 15.0.0; < 14.3.1` | 15.0.1; 14.3.1 | 2026-09-29 | markdown-it linkify: true has two quadratic paths, so a few hundred KB of markdown blocks the event loop for tens of seconds |
| GHSA-6v5v-wf23-fmfq | CVE-2026-48988 | medium | `<= 14.1.1` | 14.2.0 | 2026-06-15 | markdown-it: Quadratic complexity DoS in smartquotes rule via replaceAt string operations |
| GHSA-38c4-r59v-3vqw | CVE-2026-2327 | medium | `>= 13.0.0, < 14.1.1` | 14.1.1 | 2026-02-12 | markdown-it is has a Regular Expression Denial of Service (ReDoS) |
| GHSA-vfgh-jcmw-g37q | CVE-2026-111766 | low | `< 14.3.3; >= 15.0.0, < 15.0.3` | 14.3.3; 15.0.3 | 2026-10-20 | markdown-it: Quadratic-time denial of service in inline HTML parsing with html enabled |

### lodash-es@4.17.20 (runtime)

Reached via `template` (imports/variable), `merge`, `set`, `zipObjectDeep`, `unset`, `omit`, `pullAt`, `trim`, `toNumber` in `src/utils/objects.js`.

| GHSA | CVE | Severity | Affected range(s) | Fixed | Published | Summary |
|---|---|---|---|---|---|---|
| GHSA-r5fr-rjxr-66jc | CVE-2026-4800 | high | `>= 4.0.0, <= 4.17.23` | 4.18.0 | 2026-04-01 | lodash vulnerable to Code Injection via `_.template` imports key names |
| GHSA-35jh-r3h4-6jhm | CVE-2021-23337 | high | `< 4.17.21` | 4.17.21 | 2021-05-06 | Command Injection in lodash |
| GHSA-xxjr-mmjv-4gpg | CVE-2025-13465 | medium | `>= 4.0.0, < 4.17.23` | 4.17.23 | 2026-01-21 | Lodash has Prototype Pollution Vulnerability in `_.unset`, `_.omit`, and `_.pullAt` functions |
| GHSA-29mw-wpgm-hmr9 | CVE-2020-28500 | medium | `>= 4.0.0, < 4.17.21` | 4.17.21 | 2022-01-06 | Regular Expression Denial of Service (ReDoS) in lodash |

### moment@2.29.1 (runtime)

Reached via `moment(userString)` (RFC2822 parse), `moment.locale(userLocale)` in `src/utils/dates.js`.

| GHSA | CVE | Severity | Affected range(s) | Fixed | Published | Summary |
|---|---|---|---|---|---|---|
| GHSA-wc69-rhjr-hc9g | CVE-2022-31129 | high | `>= 2.18.0, < 2.29.4` | 2.29.4 | 2022-07-06 | Moment.js vulnerable to Inefficient Regular Expression Complexity |
| GHSA-8hfj-j24r-96c4 | CVE-2022-24785 | high | `< 2.29.2` | 2.29.2 | 2022-04-04 | Path Traversal: 'dir/../../filename' in moment.locale |

### highlight.js@10.4.0 (runtime)

Reached via `hljs.highlight(lang, code)`, `hljs.highlightAuto` in `src/renderers/codeRenderer.js`.

| GHSA | CVE | Severity | Affected range(s) | Fixed | Published | Summary |
|---|---|---|---|---|---|---|
| GHSA-7wwv-vh3v-89cq | - | medium | `>= 9.0.0, < 10.4.1` | 10.4.1 | 2020-12-04 | ReDOS vulnerabities: multiple grammars |

### prismjs@1.26.0 (runtime)

Reached via `Prism.highlight`, `Prism.highlightElement`, command-line plugin import in `src/renderers/codeRenderer.js`.

| GHSA | CVE | Severity | Affected range(s) | Fixed | Published | Summary |
|---|---|---|---|---|---|---|
| GHSA-3949-f494-cm99 | CVE-2022-23647 | high | `>= 1.14.0, < 1.27.0` | 1.27.0 | 2022-02-22 | Cross-site Scripting in Prism |
| GHSA-x7hr-w5r2-h6wg | CVE-2024-53382 | medium | `< 1.30.0` | 1.30.0 | 2025-03-03 | PrismJS DOM Clobbering vulnerability |

### katex@0.16.9 (runtime)

Reached via `katex.renderToString(tex, { trust: true, maxExpand })` in `src/renderers/mathRenderer.js`.

| GHSA | CVE | Severity | Affected range(s) | Fixed | Published | Summary |
|---|---|---|---|---|---|---|
| GHSA-cg87-wmx4-v546 | CVE-2025-23207 | medium | `>= 0.12.0, <= 0.16.20` | 0.16.21 | 2025-01-17 | KaTeX \htmlData does not validate attribute names |
| GHSA-3wc5-fcw2-2329 | CVE-2024-28246 | medium | `>= 0.11.0, < 0.16.10` | 0.16.10 | 2024-03-25 | KaTeX missing normalization of the protocol in URLs allows bypassing forbidden protocols |
| GHSA-f98w-7cxr-ff2h | CVE-2024-28245 | medium | `>= 0.11.0, < 0.16.10` | 0.16.10 | 2024-03-25 | KaTeX's `\includegraphics` does not escape filename |
| GHSA-cvr6-37gx-v8wc | CVE-2024-28244 | medium | `>= 0.15.4, < 0.16.10` | 0.16.10 | 2024-03-25 | KaTeX's maxExpand bypassed by Unicode sub/superscripts |
| GHSA-64fm-8hw2-v72w | CVE-2024-28243 | medium | `>= 0.12.0, < 0.16.10` | 0.16.10 | 2024-03-25 | KaTeX's maxExpand bypassed by `\edef` |
| GHSA-238p-pmpm-9mq7 | CVE-2026-103923 | low | `>= 0.11.0, < 0.18.2` | 0.18.2 | 2026-10-05 | KaTeX: Existing prototype pollution can bypass trust restrictions |

### json5@2.2.1 (runtime)

Reached via `JSON5.parse` in `src/adapters/storageAdapter.js, src/services/importService.js`.

| GHSA | CVE | Severity | Affected range(s) | Fixed | Published | Summary |
|---|---|---|---|---|---|---|
| GHSA-9c47-m6qq-7p4h | CVE-2022-46175 | high | `>= 2.0.0, < 2.2.2; < 1.0.2` | 2.2.2; 1.0.2 | 2022-12-29 | Prototype Pollution in JSON5 via Parse Method |

### js-yaml@4.1.0 (runtime)

Reached via `yaml.load` (frontmatter + settings, merge keys) in `src/services/importService.js`.

| GHSA | CVE | Severity | Affected range(s) | Fixed | Published | Summary |
|---|---|---|---|---|---|---|
| GHSA-2883-xcg3-v3hh | CVE-2026-84375 | high | `>= 4.0.0, < 4.3.2; >= 3.0.0, < 3.15.2` | 4.3.2; 3.15.2 | 2026-09-08 | js-yaml: maxTotalMergeKeys does not limit CPU use for empty merge sources |
| GHSA-5p4m-2wfm-xmqj | - | high | `>= 4.0.0, < 4.3.1; >= 3.0.0, < 3.15.1` | 4.3.1; 3.15.1 | 2026-08-06 | JS-YAML: Quadratic CPU consumption in !!omap resolution (3.x and 4.x) — CVE-2026-59870 fix not backported |
| GHSA-52cp-r559-cp3m | CVE-2026-59869 | high | `>= 3.0.0, < 3.15.0; >= 4.0.0, < 4.3.0` | 3.15.0; 4.3.0 | 2026-07-20 | js-yaml: YAML merge-key chains can force quadratic CPU consumption |
| GHSA-h67p-54hq-rp68 | CVE-2026-53550 | medium | `>= 4.0.0, <= 4.1.1; < 3.15.0` | 4.2.0; 3.15.0 | 2026-06-15 | JS-YAML: Quadratic-complexity DoS in merge key handling via repeated aliases |
| GHSA-mh29-5h37-fv8m | CVE-2025-64718 | medium | `>= 4.0.0, < 4.1.1; < 3.14.2` | 4.1.1; 3.14.2 | 2025-11-14 | js-yaml has prototype pollution in merge (<<) |

### qs@6.11.0 (runtime)

Reached via `qs.parse(search, { comma: true })`, `qs.stringify({ arrayFormat: "comma" })` in `src/adapters/httpAdapter.js`.

| GHSA | CVE | Severity | Affected range(s) | Fixed | Published | Summary |
|---|---|---|---|---|---|---|
| GHSA-6pq8-jhm2-2vcw | CVE-2026-110816 | medium | `>= 6.7.0, <= 6.16.0` | 6.16.1 | 2026-10-27 | qs : qs.stringify with arrayFormat 'comma' throws an uncaught TypeError on array elements carrying a non-callable own toString (DoS) |
| GHSA-4mjr-xmp4-gh2g | CVE-2026-82417 | medium | `>= 2.2.5, < 6.16.0` | 6.16.0 | 2026-09-02 | qs: Denial of Service via Attacker Controlled isBuffer |
| GHSA-6rw7-vpxm-498p | CVE-2025-15284 | medium | `< 6.14.1` | 6.14.1 | 2025-12-30 | qs's arrayLimit bypass in its bracket notation allows DoS via memory exhaustion |
| GHSA-w7fw-mjwx-w883 | CVE-2026-2391 | low | `>= 6.7.0, <= 6.14.1` | 6.14.2 | 2026-02-12 | qs's arrayLimit bypass in comma parsing allows denial of service |

### nanoid@3.3.7 (runtime)

Reached via `nanoid(size)`, `customAlphabet(alphabet, size)`, `nanoid/non-secure` in `src/utils/ids.js`.

| GHSA | CVE | Severity | Affected range(s) | Fixed | Published | Summary |
|---|---|---|---|---|---|---|
| GHSA-xwg4-73v4-xw9w | CVE-2026-73086 | high | `< 3.3.12; >= 4.0.0, < 5.1.11` | 3.3.12; 5.1.11 | 2026-09-01 | nanoid: Integer Overflow or Wraparound |
| GHSA-28wg-ghj8-5hjv | CVE-2026-67214 | high | `< 3.3.16; >= 4.0.0, < 5.1.16` | 3.3.16; 5.1.16 | 2026-07-29 | nanoid: non-secure generators can loop indefinitely with negative size |
| GHSA-2v37-7h3g-55p8 | CVE-2026-67213 | high | `>= 4.0.0, < 5.1.6; < 3.3.18` | 5.1.6; 3.3.18 | 2026-07-29 | nanoid: custom generators can loop indefinitely when size is zero |
| GHSA-mwcw-c2x4-8c55 | CVE-2024-55565 | medium | `>= 4.0.0, < 5.0.9; < 3.3.8` | 5.0.9; 3.3.8 | 2024-12-09 | Predictable results in nanoid generation when given non-integer values |

### uuid@9.0.0 (runtime)

Reached via `v5(name, namespace, buf, offset)` in `src/utils/ids.js`.

| GHSA | CVE | Severity | Affected range(s) | Fixed | Published | Summary |
|---|---|---|---|---|---|---|
| GHSA-w5hq-g745-h8pq | CVE-2026-41907 | medium | `>= 12.0.0, < 12.0.1; >= 13.0.0, < 13.0.1; < 11.1.1` | 12.0.1; 13.0.1; 11.1.1 | 2026-04-22 | uuid: Missing buffer bounds check in v3/v5/v6 when buf is provided |

### react-router@7.5.0 (runtime)

Reached via `createBrowserRouter`, `matchPath`, `redirect`, `useNavigate`, `<Link>` in `src/routes/index.jsx, src/components/*.jsx`.

| GHSA | CVE | Severity | Affected range(s) | Fixed | Published | Summary |
|---|---|---|---|---|---|---|
| GHSA-x8j4-g9rr-8j87 | CVE-2026-139998 | high | `>= 6.0.0, < 7.18.3; >= 8.0.0, < 8.3.1` | 7.18.3; 8.3.1 | 2026-12-01 | React Router: Polynomial-time ReDoS in matchPath and matchRoutes trailing-slash handling |
| GHSA-2rq8-3rm6-2w8f | CVE-2026-139995 | high | `>= 7.0.0, < 7.18.5; >= 8.0.0, < 8.5.1` | 7.18.5; 8.5.1 | 2026-12-01 | React Router: Unauthenticated denial of service via unbounded route-manifest path expansion during SSR document rendering |
| GHSA-qhgm-jj2j-75wj | CVE-2026-139996 | high | `>= 7.0.0, < 7.18.5; >= 8.0.0, < 8.5.1` | 7.18.5; 8.5.1 | 2026-12-01 | React Router: Prototype Pollution via Vendored turbo-stream Deserializer |
| GHSA-chx6-hx7r-mcp5 | CVE-2026-55685 | high | `>= 7.0.0, < 7.18.0` | 7.18.0 | 2026-07-24 | React Router: Unauthenticated Denial of Service via Inefficient Route Matching |
| GHSA-rxv8-25v2-qmq8 | CVE-2026-34077 | high | `>= 7.0.0, < 7.14.0` | 7.14.0 | 2026-06-04 | React Router vulnerable to Denial of Service via reflected user input in single-fetch |
| GHSA-8x6r-g9mw-2r78 | CVE-2026-42342 | high | `>= 7.0.0, < 7.15.0` | 7.15.0 | 2026-06-03 | React Router vulnerable to DoS via unbounded path expansion in __manifest endpoint |
| GHSA-49rj-9fvp-4h2h | CVE-2026-42211 | high | `>= 7.0.0, <= 7.14.1` | 7.14.2 | 2026-06-03 | React Router's vendored turbo-stream v2 allows arbitrary constructor invocation via TYPE_ERROR deserialization leading to Unauth RCE |
| GHSA-2w69-qvjg-hvjx | CVE-2026-22029 | high | `>= 7.0.0, <= 7.11.0` | 7.12.0 | 2026-01-08 | React Router vulnerable to XSS via Open Redirects |
| GHSA-8v8x-cx79-35w7 | CVE-2026-21884 | high | `>= 7.0.0, < 7.12.0` | 7.12.0 | 2026-01-08 | React Router SSR XSS in ScrollRestoration |
| GHSA-3cgp-3xvw-98x8 | CVE-2025-59057 | high | `>= 7.0.0, <= 7.8.2` | 7.9.0 | 2026-01-08 | React Router has XSS Vulnerability |
| GHSA-cpj6-fhp6-mr6j | CVE-2025-43865 | high | `>= 7.0.0-pre.0, <= 7.5.1` | 7.5.2 | 2025-04-24 | React Router allows pre-render data spoofing on React-Router framework mode |
| GHSA-f46r-rw29-r322 | CVE-2025-43864 | high | `>= 7.2.0, <= 7.5.1` | 7.5.2 | 2025-04-24 | React Router allows a DoS via cache poisoning by forcing SPA mode |
| GHSA-7m2v-44vx-v55w | CVE-2026-139997 | medium | `>= 6.4.0, < 7.18.3; >= 8.0.0, < 8.3.1` | 7.18.3; 8.3.1 | 2026-12-01 | React Router: Open redirect via tab character in redirect() paths — bypass of the CVE-2026-53669 / CVE-2026-40181 normalization |
| GHSA-wrjc-x8rr-h8h6 | CVE-2026-53669 | medium | `>= 6.0.0, < 7.18.0` | 7.18.0 | 2026-07-23 | React Router: Open redirect via backslash in <Link> and useNavigate (CVE-2025-68470 bypass) |
| GHSA-337j-9hxr-rhxg | CVE-2026-53666 | medium | `>= 6.4.0, < 7.18.0` | 7.18.0 | 2026-07-23 | React Router: Arbitrary Constructor Injection via deserializeErrors() in React Router SSR Hydration |
| GHSA-2j2x-hqr9-3h42 | CVE-2026-40181 | medium | `>= 7.0.0, < 7.14.1; >= 6.7.0, < 6.30.4` | 7.14.1; 6.30.4 | 2026-06-03 | React Router's same-origin redirect with path starting // causes open redirect via protocol-relative URL reinterpretation |
| GHSA-h5cw-625j-3rxh | CVE-2026-22030 | medium | `>= 7.0.0, <= 7.11.0` | 7.12.0 | 2026-01-08 | React Router has CSRF issue in Action/Server Action Request Processing |
| GHSA-9jcx-v3wj-wh4m | CVE-2025-68470 | medium | `>= 6.0.0, < 6.30.2; >= 7.0.0, < 7.9.6` | 6.30.2; 7.9.6 | 2026-01-08 | React Router has unexpected external redirect via untrusted paths |

## Not vulnerable / dropped

- `react@19.3.1`, `react-dom@19.3.1`, `@vitejs/plugin-react@6.3.1`, `@babel/parser@7.22.0`: no advisories (kept, needed to build).
- `react-router-dom@6.22.0` / `react-router-dom@7.5.0`: no advisories on the `-dom` package itself; `react-router@7.5.0` is used directly instead (v7 exports everything from `react-router`).
- `socket.io-client@4.5.0`, `engine.io-client@6.2.0`: no advisories, dropped.
- `@remix-run/router@1.15.0`: vulnerable, but only used by react-router v6; not added to avoid a second router.
- `dompurify@2.4.0`: vulnerable, but `3.1.0` chosen for the v3 API and more recent advisories.
- `mermaid@10.0.0`, `yaml@2.3.0`: vulnerable but not added, to keep the set near 20.

Transitive: `linkify-it` (via markdown-it) and `turbo-stream` (via react-router) are also flagged by npm audit.
