// Minimal pub-sub bus. Subscribers registered in src/subscribers/ call
// vulnerable APIs, so reachability goes: publisher -> bus.emit -> handler.

export function createEventBus() {
  const handlers = new Map();
  return {
    on(event, handler) {
      if (!handlers.has(event)) handlers.set(event, new Set());
      handlers.get(event).add(handler);
      return () => handlers.get(event).delete(handler);
    },
    emit(event, payload) {
      const results = [];
      for (const handler of handlers.get(event) || []) {
        results.push(handler(payload, event));
      }
      for (const handler of handlers.get('*') || []) {
        results.push(handler(payload, event));
      }
      return results;
    },
    events() {
      return Array.from(handlers.keys());
    },
  };
}

export const EVENTS = Object.freeze({
  DOC_OPENED: 'doc:opened',
  DOC_SAVED: 'doc:saved',
  DOC_IMPORTED: 'doc:imported',
  SETTINGS_IMPORTED: 'settings:imported',
  SEARCH: 'search',
  EMBED_REQUESTED: 'embed:requested',
});
