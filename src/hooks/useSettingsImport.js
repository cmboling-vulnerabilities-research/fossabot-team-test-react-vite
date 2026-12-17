import { useCallback } from 'react';
import { useEventBusContext, useSettingsContext } from '../context/index.js';
import { EVENTS } from '../utils/eventBus.js';

export function useSettingsImport() {
  const { bus } = useEventBusContext();
  const { settings } = useSettingsContext();
  const importText = useCallback(
    (text, format) => bus.emit(EVENTS.SETTINGS_IMPORTED, { text, format }),
    [bus],
  );
  return { settings, importText };
}
