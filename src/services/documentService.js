// Document CRUD. Uses adapters chosen by the factory, ids, and dates.
import { createAdapter } from '../adapters/index.js';
import { createDocId, stableIdForTitle, parseUserDate } from '../utils/index.js';
import { parseFrontmatter } from './importService.js';

const SEED_DOCS = [
  {
    id: 'welcome',
    title: 'Welcome to TeamWiki',
    updatedAt: 'Tue, 01 Dec 2026 10:00:00 GMT',
    body: [
      '---',
      'tags: [onboarding, wiki]',
      'owner: docs-team',
      '---',
      '# Welcome',
      '',
      'This wiki renders **markdown**, `code`, math like $$e^{i\\pi}+1=0$$ and embeds.',
      '',
      '```js',
      'const answer = 42;',
      '```',
      '',
      '```shell',
      '$ npm run index',
      '```',
      '',
      ':::callout warning',
      'Nested callouts render **recursively**.',
      ':::callout tip',
      '$$\\frac{a}{b}',
      ':::',
      ':::',
      '',
      '::template Last reviewed <%= formatDate(page.updatedAt, "LL") %> by <%= page.title %>',
      '',
      '::html <span class="badge">beta</span>',
      '',
      '::embed https://example.com/status',
    ].join('\n'),
  },
];

export function createDocumentService({ baseURL, idSize } = {}) {
  const http = createAdapter('http', { baseURL });
  const store = createAdapter('storage');

  function all() {
    return store.read('docs', SEED_DOCS);
  }

  return {
    list: () => all(),
    get(id) {
      const doc = all().find((d) => d.id === id) || null;
      if (!doc) return null;
      const { data, content } = parseFrontmatter(doc.body);
      return { ...doc, meta: data, content, updatedAtIso: parseUserDate(doc.updatedAt) };
    },
    save(doc) {
      const id = doc.id || createDocId(idSize);
      const next = { ...doc, id, stableId: stableIdForTitle(doc.title), updatedAt: new Date().toUTCString() };
      store.write('docs', [...all().filter((d) => d.id !== id), next]);
      return next;
    },
    async sync(doc) {
      return http.post('/api/docs', doc);
    },
    async fetchRemote(id) {
      return http.get(`/api/docs/${encodeURIComponent(id)}`);
    },
  };
}
