import { useParams, Link } from 'react-router';
import { useDocument, useRenderedMarkdown } from '../hooks/index.js';
import { formatRelative } from '../utils/dates.js';
import { withTraceComponent } from '../hoc/index.js';
import { HtmlBlock } from './HtmlBlock.jsx';
import { EmbedList } from './EmbedList.jsx';

function DocumentViewInner() {
  const { docId } = useParams();
  const doc = useDocument(docId || 'welcome');
  const html = useRenderedMarkdown(doc ? doc.content : '', {
    meta: doc ? doc.meta : {},
    page: doc || {},
  });
  if (!doc) return <p>Document not found.</p>;
  return (
    <article>
      <header>
        <h1>{doc.title}</h1>
        <small>Updated {formatRelative(doc.updatedAt)}</small>{' '}
        <Link to={`/docs/${doc.id}/edit`}>Edit</Link>
      </header>
      <HtmlBlock className="doc-body" html={html} />
      <EmbedList />
    </article>
  );
}

export const DocumentView = withTraceComponent(DocumentViewInner, 'DocumentView');
