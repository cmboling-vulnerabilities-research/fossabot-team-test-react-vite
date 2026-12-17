// Renderer registry: block renderers are looked up by string key at runtime.
// Plugins (src/plugins) register additional keys, so call targets are only
// known through this map (dynamic dispatch).
const registry = new Map();

export function registerRenderer(type, renderer) {
  registry.set(type, renderer);
  return () => registry.delete(type);
}

export function getRenderer(type) {
  return registry.get(type) || registry.get('paragraph');
}

export function hasRenderer(type) {
  return registry.has(type);
}

export function rendererKeys() {
  return Array.from(registry.keys());
}
