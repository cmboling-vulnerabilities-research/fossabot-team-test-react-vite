// Splits a document body into blocks; ":::callout" sections nest recursively.
// parseBlocks <-> parseCallout are mutually recursive.

export function parseBlocks(lines, start = 0, stopAt = null) {
  const blocks = [];
  let buffer = [];
  let i = start;
  const flush = () => {
    if (buffer.length) blocks.push({ type: 'markdown', text: buffer.join('\n') });
    buffer = [];
  };
  while (i < lines.length) {
    const line = lines[i];
    if (stopAt && line.trim() === stopAt) {
      flush();
      return { blocks, next: i + 1 };
    }
    if (line.startsWith('```')) {
      flush();
      const lang = line.slice(3).trim();
      const body = [];
      i += 1;
      while (i < lines.length && !lines[i].startsWith('```')) body.push(lines[i++]);
      blocks.push({ type: lang === 'shell' || lang === 'console' ? 'shell' : 'code', lang, text: body.join('\n') });
      i += 1;
    } else if (line.startsWith('$$')) {
      flush();
      blocks.push({ type: 'math', text: line.replace(/\$\$/g, '') });
      i += 1;
    } else if (line.startsWith('::embed ')) {
      flush();
      blocks.push({ type: 'embed', url: line.slice('::embed '.length).trim() });
      i += 1;
    } else if (line.startsWith('::template ')) {
      flush();
      blocks.push({ type: 'template', text: line.slice('::template '.length) });
      i += 1;
    } else if (line.startsWith('::html ')) {
      flush();
      blocks.push({ type: 'html', text: line.slice('::html '.length) });
      i += 1;
    } else if (line.startsWith(':::callout')) {
      flush();
      const parsed = parseCallout(lines, i);
      blocks.push(parsed.block);
      i = parsed.next;
    } else {
      buffer.push(line);
      i += 1;
    }
  }
  flush();
  return { blocks, next: i };
}

export function parseCallout(lines, index) {
  const kind = lines[index].slice(':::callout'.length).trim() || 'note';
  const inner = parseBlocks(lines, index + 1, ':::');
  return { block: { type: 'callout', kind, children: inner.blocks }, next: inner.next };
}

export function parseDocument(text) {
  return parseBlocks(String(text || '').split('\n')).blocks;
}
