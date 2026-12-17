# fossabot-team-test-react-vite
[![FOSSA Status](https://app.fossa.com/api/projects/git%2Bgithub.com%2Fcmboling-vulnerabilities-research%2Ffossabot-team-test-react-vite.svg?type=shield)](https://app.fossa.com/projects/git%2Bgithub.com%2Fcmboling-vulnerabilities-research%2Ffossabot-team-test-react-vite?ref=badge_shield)


> **WARNING: INTENTIONALLY VULNERABLE.** This project pins npm packages with known
> security advisories on purpose. It exists only to test FOSSA's fossabot
> (dependency-upgrade PRs plus call-graph reachability). **Do not deploy it, do not
> expose its dev server, and do not copy code from it.**

## What it is

"TeamWiki" is a small React + Vite single-page app: a team knowledge base that
renders markdown pages with code highlighting, KaTeX math, page templates, embeds,
and importable JSON5/YAML settings. Every vulnerable runtime dependency is
imported **and its vulnerable API is called** on a path reachable from
`src/main.jsx`. Build-tooling dependencies are reached from `vite.config.js`,
`postcss.config.js`, `build/vite-plugin-wiki-assets.js` and `scripts/build-index.mjs`.

The call graph is deliberately indirect: about 6 layers (components -> hooks ->
context providers -> services/subscribers -> adapters -> renderers/utils), a
renderer registry with string-keyed dispatch, a plugin manager that overrides
renderers at runtime, a pub-sub event bus whose subscribers call vulnerable APIs,
mutually recursive block parsing/rendering (callouts nest), HOCs
(`withSanitizedHtml`, `withTraceComponent`), HOFs (`withCache`, `withRetry`,
`withTrace`), factories (`createAdapter('http' | 'storage')`), strategy maps
(sanitizers, markdown engines, code highlighters), and barrel `index.js`
re-exports. Several vulnerable functions are reached through more than one path.

## Running it

Requires Node `^20.19.0 || >=22.12.0` (Vite 8).

```sh
npm install        # installs the vulnerable packages, in a throwaway environment only
npm run dev        # Vite dev server (host: true, intentionally network-exposed)
npm run build      # production build (runs postcss + the custom Vite plugin)
npm run preview
npm run index      # scripts/build-index.mjs: braces + micromatch + @babel/traverse
```

The API base URL defaults to `https://example.com`. Nothing makes a network call
at import time. Requests only happen when a page with an `::embed` block is rendered
or a document is saved.

## Main call chains

```
src/main.jsx
 ├─ parseQuery(location.search) ─────────────── adapters/httpAdapter.js ── qs.parse
 ├─ setLocale(?lang) ────────────────────────── utils/dates.js ─────────── moment.locale
 └─ <App> (App.jsx)
     └─ SettingsProvider (context/SettingsContext.jsx)
     │   └─ createAdapter('storage').read ──── adapters/storageAdapter.js ─ JSON5.parse
     │   └─ deepMerge ───────────────────────── utils/objects.js ────────── lodash merge
     └─ EventBusProvider (context/EventBusContext.jsx)
     │   ├─ registerCoreRenderers ──────────── renderers/blockRenderer.js ── registry.set(key, fn)
     │   ├─ activatePlugins(settings.plugins) ─ plugins/pluginManager.js
     │   │    ├─ 'inline-math'  -> registry['markdown'] -> katex.renderToString + marked/markdown-it
     │   │    ├─ 'embeds'       -> registry['embed']    -> bus.emit('embed:requested')
     │   │    └─ 'prism-shell'  -> registry['shell']    -> Prism.highlight
     │   └─ bus subscribers (subscribers/*)
     │        ├─ 'doc:saved'         -> markdownIt.render -> sanitizeHtml -> axios post (mergeConfig)
     │        ├─ 'embed:requested'   -> fetchEmbed -> axios instance.get(<absolute user URL>)
     │        ├─ 'settings:imported' -> JSON5.parse | yaml.load -> zipObjectDeep -> merge
     │        │                         -> DOMPurify.setConfig / clearConfig -> moment.locale
     │        └─ 'search'            -> qs.parse -> moment(userDate) -> lodash trim/toNumber
     └─ DocumentsProvider (context/DocumentsContext.jsx)
         └─ createDocumentService
              ├─ get  -> yaml.load(frontmatter) -> moment(updatedAt)
              └─ save -> nanoid(size) -> uuid v5 -> bus.emit('doc:saved')
     └─ RouterProvider(createBrowserRouter) ──── routes/index.jsx
         ├─ loader legacyRedirect -> matchPath(pattern) -> qs.parse -> redirect(?next=)
         ├─ /docs/:id  DocumentView (withTraceComponent)
         │    └─ useRenderedMarkdown (hooks) -> withTrace(renderPipeline)
         │         └─ parseDocument <-> parseCallout (mutual recursion)
         │         └─ renderDocumentBlocks -> renderChildren <-> renderBlock (mutual recursion)
         │              ├─ registry['markdown'] -> marked.parse | MarkdownIt.render
         │              ├─ registry['code']     -> hljs.highlight | Prism.highlight
         │              ├─ registry['math']     -> katex.renderToString(trust: true)
         │              ├─ registry['template'] -> lodash template(imports, variable)
         │              ├─ registry['html']     -> DOMPurify.sanitize | sanitizeHtml
         │              └─ registry['callout']  -> renderChildren (recursion)
         │         └─ sanitizeWith(strategy)   -> DOMPurify.sanitize | sanitizeHtml
         │    └─ <HtmlBlock> = withSanitizedHtml(RawHtml) -> DOMPurify.sanitize -> dangerouslySetInnerHTML
         ├─ /docs/:id/edit  Editor -> marked.parseInline -> <StrictHtmlBlock> (sanitize-html + DOMPurify)
         │                         -> useNavigate(frontmatter.returnTo)
         ├─ /search    SearchPage -> useSearch -> qs/moment -> hljs.highlightAuto -> <LegacyHtmlBlock>
         └─ /settings  SettingsPage -> axios.formToJSON -> customAlphabet / nanoid non-secure
                                    -> bus.emit('settings:imported') -> (see subscribers)

Build tooling
 vite.config.js ── defineConfig, server.host: true (vite dev server)
   └─ build/vite-plugin-wiki-assets.js ── braces.expand, micromatch.isMatch, postcss().process
 postcss.config.js ── postcss plugin run by Vite's CSS pipeline
 scripts/build-index.mjs ── braces.expand -> micromatch -> @babel/parser -> @babel/traverse
                            (path.evaluate / evaluateTruthy)
```

## Vulnerable dependencies

Full advisory list (GHSA, CVE, severity, ranges, fixes) is in
[VULNERABILITIES.md](VULNERABILITIES.md).

| Package | Pinned | Scope | Worst | Clears all at | Reached in |
|---|---|---|---|---|---|
| vite | 8.3.5 | dev | critical (CVE-2026-140097) | 8.3.7 | `vite.config.js` |
| @babel/traverse | 7.22.0 | dev | critical (CVE-2023-45133) | 7.23.2 | `scripts/build-index.mjs` |
| postcss | 8.4.27 | dev | high | 8.5.23 | `build/vite-plugin-wiki-assets.js`, `postcss.config.js` |
| braces | 3.0.2 | dev | high (CVE-2024-4068) | 3.0.3 | `scripts/build-index.mjs`, `build/vite-plugin-wiki-assets.js` |
| micromatch | 4.0.5 | dev | medium (CVE-2024-4067) | 4.0.8 | `scripts/build-index.mjs`, `build/vite-plugin-wiki-assets.js` |
| axios | 1.6.0 | runtime | high | 1.20.0 | `src/adapters/httpAdapter.js` |
| dompurify | 3.1.0 | runtime | high | 3.5.0 | `src/renderers/sanitizers.js` |
| sanitize-html | 2.7.0 | runtime | high | 2.18.0 | `src/renderers/sanitizers.js` |
| marked | 4.0.9 | runtime | high | 4.0.10 | `src/renderers/markdownRenderer.js` |
| markdown-it | 13.0.1 | runtime | high | 14.3.3 | `src/renderers/markdownRenderer.js` |
| lodash-es | 4.17.20 | runtime | high | 4.18.0 | `src/utils/objects.js` |
| moment | 2.29.1 | runtime | high | 2.29.4 | `src/utils/dates.js` |
| prismjs | 1.26.0 | runtime | high | 1.30.0 | `src/renderers/codeRenderer.js` |
| highlight.js | 10.4.0 | runtime | medium | 10.4.1 | `src/renderers/codeRenderer.js` |
| katex | 0.16.9 | runtime | medium | 0.18.2 | `src/renderers/mathRenderer.js` |
| json5 | 2.2.1 | runtime | high (CVE-2022-46175) | 2.2.2 | `src/adapters/storageAdapter.js`, `src/services/importService.js` |
| js-yaml | 4.1.0 | runtime | high | 4.3.2 | `src/services/importService.js` |
| qs | 6.11.0 | runtime | medium | 6.16.1 | `src/adapters/httpAdapter.js` |
| nanoid | 3.3.7 | runtime | high | 3.3.18 | `src/utils/ids.js` |
| uuid | 9.0.0 | runtime | medium | 11.1.1 | `src/utils/ids.js` |
| react-router | 7.5.0 | runtime | high | 7.18.5 | `src/routes/index.jsx`, components |


## License
[![FOSSA Status](https://app.fossa.com/api/projects/git%2Bgithub.com%2Fcmboling-vulnerabilities-research%2Ffossabot-team-test-react-vite.svg?type=large)](https://app.fossa.com/projects/git%2Bgithub.com%2Fcmboling-vulnerabilities-research%2Ffossabot-team-test-react-vite?ref=badge_large)