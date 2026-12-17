import { useMemo } from 'react';
import { parseDocument, renderDocumentBlocks } from '../renderers/index.js';
import { useSettingsContext } from '../context/index.js';
import { withTrace } from '../utils/hof.js';

const renderPipeline = withTrace('render.pipeline', (text, ctx) => renderDocumentBlocks(parseDocument(text), ctx));

export function useRenderedMarkdown(text, { meta = {}, page = {} } = {}) {
  const { settings } = useSettingsContext();
  return useMemo(
    () =>
      renderPipeline(text, {
        markdownEngine: meta.engine || settings.markdownEngine,
        codeEngine: settings.codeEngine,
        sanitizer: settings.sanitizer,
        trustMath: settings.trustMath,
        meta,
        page,
        depth: 0,
      }),
    [text, meta, page, settings],
  );
}
