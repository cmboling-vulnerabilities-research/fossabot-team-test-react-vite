// Inline math: "$x^2$" inside markdown is pre-rendered with KaTeX.
import { renderMath } from '../renderers/mathRenderer.js';
import { MARKDOWN_ENGINES } from '../renderers/markdownRenderer.js';
import { definePlugin } from './pluginManager.js';

definePlugin('inline-math', (api) =>
  api.registerRenderer('markdown', (block, ctx) => {
    const withMath = block.text.replace(/\$([^$\n]+)\$/g, (_, tex) => renderMath(tex, false, true));
    const engine = MARKDOWN_ENGINES[ctx.markdownEngine] || MARKDOWN_ENGINES.marked;
    return engine(withMath);
  }),
);
