// Local storage persistence. Reaches json5.parse (CVE-2022-46175 prototype
// pollution) on stored blobs and lodash set/unset via objects utils.
import JSON5 from 'json5';
import { setPath, removePath } from '../utils/objects.js';

const PREFIX = 'teamwiki:';

function storage() {
  return typeof window !== 'undefined' && window.localStorage ? window.localStorage : null;
}

export function createStorageAdapter() {
  return {
    read(key, fallback = null) {
      const raw = storage() && storage().getItem(PREFIX + key);
      return raw ? JSON5.parse(raw) : fallback;
    },
    write(key, value) {
      if (storage()) storage().setItem(PREFIX + key, JSON5.stringify(value));
      return value;
    },
    patch(key, path, value) {
      const current = this.read(key, {});
      return this.write(key, setPath(current, path, value));
    },
    remove(key, path) {
      const current = this.read(key, {});
      return this.write(key, removePath(current, path));
    },
  };
}
