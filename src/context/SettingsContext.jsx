import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';
import { createAdapter } from '../adapters/index.js';
import { deepMerge } from '../utils/objects.js';

export const DEFAULT_SETTINGS = {
  apiBaseURL: 'https://example.com',
  markdownEngine: 'marked',
  codeEngine: 'hljs',
  sanitizer: 'dompurify',
  trustMath: true,
  idSize: 21,
  locale: 'en',
  plugins: ['inline-math', 'embeds', 'prism-shell'],
};

const SettingsContext = createContext(null);

export function SettingsProvider({ children }) {
  const store = useMemo(() => createAdapter('storage'), []);
  const [settings, setSettingsState] = useState(() =>
    deepMerge({}, DEFAULT_SETTINGS, store.read('settings', {})),
  );
  const ref = useRef(settings);
  ref.current = settings;

  const setSettings = useCallback(
    (next) => {
      store.write('settings', next);
      setSettingsState(next);
    },
    [store],
  );

  const value = useMemo(
    () => ({ settings, setSettings, getSettings: () => ref.current }),
    [settings, setSettings],
  );
  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettingsContext() {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error('useSettingsContext must be used inside SettingsProvider');
  return ctx;
}
