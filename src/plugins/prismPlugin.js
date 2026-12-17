// Overrides the "code" renderer for shell snippets with Prism + command-line.
import { highlight } from '../renderers/codeRenderer.js';
import { definePlugin } from './pluginManager.js';

definePlugin('prism-shell', (api) =>
  api.registerRenderer('shell', (block) => highlight(block.text, 'bash', 'prism')),
);
