import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { createEventBus } from '../utils/eventBus.js';
import { createAdapter } from '../adapters/index.js';
import {
  registerAuditSubscriber,
  registerEmbedSubscriber,
  registerSettingsSubscriber,
  registerSearchSubscriber,
} from '../subscribers/index.js';
import { activatePlugins } from '../plugins/index.js';
import { registerCoreRenderers } from '../renderers/index.js';
import { useSettingsContext } from './SettingsContext.jsx';

const EventBusContext = createContext(null);

export function EventBusProvider({ children }) {
  const { settings, getSettings, setSettings } = useSettingsContext();
  const bus = useMemo(() => createEventBus(), []);
  const [embeds, setEmbeds] = useState({});
  const [log, setLog] = useState([]);

  useEffect(() => {
    registerCoreRenderers();
    const http = createAdapter('http', { baseURL: settings.apiBaseURL, defaults: settings.http });
    const offs = [
      registerAuditSubscriber(bus, http),
      registerEmbedSubscriber(bus, (r) => setEmbeds((prev) => ({ ...prev, [r.url]: r }))),
      registerSettingsSubscriber(bus, getSettings, setSettings),
      registerSearchSubscriber(bus, (line) => setLog((prev) => [...prev.slice(-20), line])),
    ];
    const plugins = activatePlugins(settings.plugins || [], { bus, settings });
    return () => {
      offs.forEach((off) => off());
      plugins.forEach((p) => typeof p.dispose === 'function' && p.dispose());
    };
  }, [bus, settings, getSettings, setSettings]);

  const value = useMemo(() => ({ bus, embeds, log }), [bus, embeds, log]);
  return <EventBusContext.Provider value={value}>{children}</EventBusContext.Provider>;
}

export function useEventBusContext() {
  const ctx = useContext(EventBusContext);
  if (!ctx) throw new Error('useEventBusContext must be used inside EventBusProvider');
  return ctx;
}
