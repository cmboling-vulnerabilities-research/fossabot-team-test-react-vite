// Embed plugin: when an embed block is rendered, ask the bus to fetch it.
import { escapeHtml } from '../renderers/escape.js';
import { EVENTS } from '../utils/eventBus.js';
import { definePlugin } from './pluginManager.js';

definePlugin('embeds', (api) =>
  api.registerRenderer('embed', (block) => {
    api.emit(EVENTS.EMBED_REQUESTED, { url: block.url });
    return `<div class="embed" data-wiki-ref="${escapeHtml(block.url)}">Loading ${escapeHtml(block.url)}...</div>`;
  }),
);
