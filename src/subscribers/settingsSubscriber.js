// On settings import: json5/yaml parse + lodash merge, then reconfigure
// DOMPurify and moment's locale from the imported values.
import { importSettings } from '../services/importService.js';
import { configurePurifier, resetPurifier } from '../renderers/sanitizers.js';
import { setLocale } from '../utils/dates.js';
import { EVENTS } from '../utils/eventBus.js';

export function registerSettingsSubscriber(bus, getSettings, setSettings) {
  return bus.on(EVENTS.SETTINGS_IMPORTED, ({ text, format }) => {
    const next = importSettings(getSettings(), text, format);
    if (next.purifier) configurePurifier(next.purifier);
    else resetPurifier();
    if (next.locale) setLocale(next.locale);
    setSettings(next);
    return next;
  });
}
