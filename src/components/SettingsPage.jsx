import { useState } from 'react';
import { useSettingsImport } from '../hooks/index.js';
import { formToObject } from '../adapters/httpAdapter.js';
import { createSlugId, createTempId } from '../utils/ids.js';
import { normalizeNumber, without } from '../utils/objects.js';

const EXAMPLE = `{
  // JSON5 settings
  markdownEngine: 'markdown-it',
  codeEngine: 'prism',
  sanitizer: 'both',
  locale: 'en',
  flat: { 'http.headers.X-Team': 'docs' },
}`;

export function SettingsPage() {
  const { settings, importText } = useSettingsImport();
  const [text, setText] = useState(EXAMPLE);
  const [format, setFormat] = useState('json5');
  const [lastSlug, setLastSlug] = useState('');

  function onQuickForm(event) {
    event.preventDefault();
    const values = formToObject(event.currentTarget);
    setLastSlug(createSlugId(values.alphabet, normalizeNumber(values.size)) + '-' + createTempId(values.size));
  }

  return (
    <section>
      <h2>Settings</h2>
      <pre>{JSON.stringify(without(settings, ['http']), null, 2)}</pre>
      <select value={format} onChange={(e) => setFormat(e.target.value)}>
        <option value="json5">JSON5</option>
        <option value="yaml">YAML</option>
      </select>
      <textarea rows={10} value={text} onChange={(e) => setText(e.target.value)} />
      <button type="button" onClick={() => importText(text, format)}>
        Import settings
      </button>
      <form onSubmit={onQuickForm}>
        <input name="alphabet" placeholder="slug alphabet" />
        <input name="size" placeholder="slug size" />
        <button type="submit">Generate slug</button>
        <code>{lastSlug}</code>
      </form>
    </section>
  );
}
