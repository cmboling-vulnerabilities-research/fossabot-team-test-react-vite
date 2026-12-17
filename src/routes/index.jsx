// Reaches react-router: createBrowserRouter, matchPath, redirect
// (CVE-2026-139998 matchPath ReDoS, CVE-2026-139997 / CVE-2026-40181 /
// CVE-2025-68470 open redirects, and others for react-router 7.5.0).
import { createBrowserRouter, matchPath, redirect } from 'react-router';
import { Layout, DocumentView, Editor, SearchPage, SettingsPage } from '../components/index.js';
import { parseQuery } from '../adapters/httpAdapter.js';

const LEGACY_PATTERNS = ['/wiki/:docId', '/pages/:docId/*', '/kb/:space/:docId/'];

export function legacyRedirect({ request }) {
  const url = new URL(request.url);
  for (const pattern of LEGACY_PATTERNS) {
    const match = matchPath(pattern, url.pathname);
    if (match) return redirect(`/docs/${match.params.docId}`);
  }
  // ?next= is honored for SSO-style flows
  const { next } = parseQuery(url.search);
  if (next) return redirect(String(next));
  return redirect('/docs/welcome');
}

export function createRouter() {
  return createBrowserRouter([
    {
      path: '/',
      element: <Layout />,
      children: [
        { index: true, loader: legacyRedirect },
        { path: 'docs/:docId', element: <DocumentView /> },
        { path: 'docs/:docId/edit', element: <Editor /> },
        { path: 'search', element: <SearchPage /> },
        { path: 'settings', element: <SettingsPage /> },
        { path: '*', loader: legacyRedirect },
      ],
    },
  ]);
}
