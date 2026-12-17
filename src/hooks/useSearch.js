import { useMemo } from 'react';
import { useLocation } from 'react-router';
import { parseSearch, searchDocs } from '../services/searchService.js';
import { useEventBusContext } from '../context/index.js';
import { EVENTS } from '../utils/eventBus.js';
import { useDocumentList } from './useDocument.js';

export function useSearch() {
  const location = useLocation();
  const docs = useDocumentList();
  const { bus } = useEventBusContext();
  return useMemo(() => {
    bus.emit(EVENTS.SEARCH, { search: location.search });
    const query = parseSearch(location.search);
    return { query, results: searchDocs(docs, query) };
  }, [location.search, docs, bus]);
}
