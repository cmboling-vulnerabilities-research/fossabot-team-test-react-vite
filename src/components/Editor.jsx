import { useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { useDocument, useRenderedMarkdown } from '../hooks/index.js';
import { useDocumentsContext } from '../context/index.js';
import { parseFrontmatter } from '../services/importService.js';
import { renderInline } from '../renderers/markdownRenderer.js';
import { StrictHtmlBlock } from './HtmlBlock.jsx';

export function Editor() {
  const { docId } = useParams();
  const existing = useDocument(docId);
  const { save } = useDocumentsContext();
  const navigate = useNavigate();
  const [title, setTitle] = useState(existing ? existing.title : 'Untitled');
  const [body, setBody] = useState(existing ? existing.body : '# New page\n');
  const { data, content } = parseFrontmatter(body);
  const preview = useRenderedMarkdown(content, { meta: data, page: { title } });

  function onSubmit(event) {
    event.preventDefault();
    const saved = save({ id: existing && existing.id, title, body });
    // "returnTo" frontmatter key drives navigation (open-redirect style paths)
    navigate(data.returnTo || `/docs/${saved.id}`);
  }

  return (
    <form onSubmit={onSubmit} className="editor">
      <input value={title} onChange={(e) => setTitle(e.target.value)} />
      <StrictHtmlBlock className="title-preview" html={renderInline(title)} />
      <textarea rows={18} value={body} onChange={(e) => setBody(e.target.value)} />
      <button type="submit">Save</button>
      <StrictHtmlBlock className="preview" html={preview} />
    </form>
  );
}
