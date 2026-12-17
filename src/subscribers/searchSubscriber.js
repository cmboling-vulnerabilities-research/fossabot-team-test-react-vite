// On search: log the parsed query (moment + qs reached via searchService).
import { parseSearch } from '../services/searchService.js';
import { formatRelative } from '../utils/dates.js';
import { EVENTS } from '../utils/eventBus.js';

export function registerSearchSubscriber(bus, log) {
  return bus.on(EVENTS.SEARCH, ({ search }) => {
    const q = parseSearch(search);
    log(`search "${q.text}" since ${q.since ? formatRelative(q.since) : 'ever'}`);
    return q;
  });
}
