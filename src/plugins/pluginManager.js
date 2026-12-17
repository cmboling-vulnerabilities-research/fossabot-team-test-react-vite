// Plugin manager: plugins are activated by string name from settings, and each
// plugin registers renderers and/or bus subscribers.
import { registerRenderer } from '../renderers/registry.js';

const available = new Map();

export function definePlugin(name, factory) {
  available.set(name, factory);
}

export function activatePlugins(names, { bus, settings }) {
  const api = { registerRenderer, on: bus.on, emit: bus.emit, settings };
  return names
    .filter((name) => available.has(name))
    .map((name) => ({ name, dispose: available.get(name)(api) }));
}

export function availablePlugins() {
  return Array.from(available.keys());
}
