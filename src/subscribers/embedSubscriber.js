// On embed request: fetch the (user-controlled) URL through axios.
import { fetchEmbed } from '../services/embedService.js';
import { EVENTS } from '../utils/eventBus.js';

export function registerEmbedSubscriber(bus, onResult) {
  return bus.on(EVENTS.EMBED_REQUESTED, ({ url }) => fetchEmbed(url).then(onResult));
}
