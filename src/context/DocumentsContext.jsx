import { createContext, useContext, useMemo, useState, useCallback } from 'react';
import { createDocumentService } from '../services/index.js';
import { EVENTS } from '../utils/eventBus.js';
import { useSettingsContext } from './SettingsContext.jsx';
import { useEventBusContext } from './EventBusContext.jsx';

const DocumentsContext = createContext(null);

export function DocumentsProvider({ children }) {
  const { settings } = useSettingsContext();
  const { bus } = useEventBusContext();
  const service = useMemo(
    () => createDocumentService({ baseURL: settings.apiBaseURL, idSize: settings.idSize }),
    [settings.apiBaseURL, settings.idSize],
  );
  const [version, setVersion] = useState(0);

  const save = useCallback(
    (doc) => {
      const saved = service.save(doc);
      bus.emit(EVENTS.DOC_SAVED, saved);
      setVersion((v) => v + 1);
      return saved;
    },
    [service, bus],
  );

  const value = useMemo(() => ({ service, save, version }), [service, save, version]);
  return <DocumentsContext.Provider value={value}>{children}</DocumentsContext.Provider>;
}

export function useDocumentsContext() {
  const ctx = useContext(DocumentsContext);
  if (!ctx) throw new Error('useDocumentsContext must be used inside DocumentsProvider');
  return ctx;
}
