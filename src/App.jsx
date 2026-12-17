import { useMemo } from 'react';
import { RouterProvider } from 'react-router';
import { SettingsProvider, EventBusProvider, DocumentsProvider } from './context/index.js';
import { createRouter } from './routes/index.jsx';

export function App() {
  const router = useMemo(() => createRouter(), []);
  return (
    <SettingsProvider>
      <EventBusProvider>
        <DocumentsProvider>
          <RouterProvider router={router} />
        </DocumentsProvider>
      </EventBusProvider>
    </SettingsProvider>
  );
}
