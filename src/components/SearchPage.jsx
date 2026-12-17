import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { useSearch } from '../hooks/index.js';
import { buildSearch } from '../services/searchService.js';
import { formatRelative } from '../utils/dates.js';
import { highlight } from '../renderers/codeRenderer.js';
import { LegacyHtmlBlock } from './HtmlBlock.jsx';

export function SearchPage() {
  const { query, results } = useSearch();
  const navigate = useNavigate();
  const [text, setText] = useState(query.text);
  const [since, setSince] = useState('');

  return (
    <section>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          navigate(`/search${buildSearch({ q: text, since, tags: query.tags })}`);
        }}
      >
        <input placeholder="search" value={text} onChange={(e) => setText(e.target.value)} />
        <input placeholder="since (any date format)" value={since} onChange={(e) => setSince(e.target.value)} />
        <button type="submit">Search</button>
      </form>
      <ul>
        {results.map((doc) => (
          <li key={doc.id}>
            <Link to={`/docs/${doc.id}`}>{doc.title}</Link> <small>{formatRelative(doc.updatedAt)}</small>
            <LegacyHtmlBlock html={highlight(doc.body.slice(0, 200), undefined, 'hljs')} />
          </li>
        ))}
      </ul>
    </section>
  );
}
