// On save: sanitize the body with sanitize-html and POST an audit record.
import { cleanHtml } from '../renderers/sanitizers.js';
import { renderWithMarkdownIt } from '../renderers/markdownRenderer.js';
import { formatDate } from '../utils/dates.js';
import { requestId } from '../utils/ids.js';
import { EVENTS } from '../utils/eventBus.js';

export function registerAuditSubscriber(bus, http) {
  return bus.on(EVENTS.DOC_SAVED, (doc) => {
    const preview = cleanHtml(renderWithMarkdownIt(doc.body || '').slice(0, 2000));
    return http.post('/api/audit', {
      id: requestId(),
      docId: doc.id,
      at: formatDate(doc.updatedAt),
      preview,
    }).catch(() => null);
  });
}
