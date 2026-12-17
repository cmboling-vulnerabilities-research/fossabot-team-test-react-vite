export * from './httpAdapter.js';
export * from './storageAdapter.js';

import { createHttpAdapter } from './httpAdapter.js';
import { createStorageAdapter } from './storageAdapter.js';

// Factory: picks an adapter implementation by string key.
const factories = {
  http: createHttpAdapter,
  storage: createStorageAdapter,
};

export function createAdapter(kind, options) {
  const factory = factories[kind];
  if (!factory) throw new Error(`unknown adapter: ${kind}`);
  return factory(options);
}
