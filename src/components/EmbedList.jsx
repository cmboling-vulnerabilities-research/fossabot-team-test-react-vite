import { useEventBusContext } from '../context/index.js';
import { formatRelative } from '../utils/dates.js';

export function EmbedList() {
  const { embeds } = useEventBusContext();
  const items = Object.values(embeds);
  if (!items.length) return null;
  return (
    <ul className="embeds">
      {items.map((e) => (
        <li key={e.url}>
          {e.title} ({e.status || 'offline'}) checked {formatRelative(new Date())}
        </li>
      ))}
    </ul>
  );
}
