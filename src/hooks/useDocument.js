import { useEffect, useMemo } from 'react';
import { useDocumentsContext, useEventBusContext } from '../context/index.js';
import { EVENTS } from '../utils/eventBus.js';

export function useDocument(id) {
  const { service, version } = useDocumentsContext();
  const { bus } = useEventBusContext();
  const doc = useMemo(() => service.get(id), [service, id, version]);
  useEffect(() => {
    if (doc) bus.emit(EVENTS.DOC_OPENED, doc);
  }, [bus, doc]);
  return doc;
}

export function useDocumentList() {
  const { service, version } = useDocumentsContext();
  return useMemo(() => service.list(), [service, version]);
}
