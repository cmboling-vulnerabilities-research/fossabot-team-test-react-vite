import { Outlet } from 'react-router';
import { Sidebar } from './Sidebar.jsx';
import { useEventBusContext } from '../context/index.js';

export function Layout() {
  const { log } = useEventBusContext();
  return (
    <div className="layout">
      <div className="banner">Intentionally vulnerable test fixture for FOSSA fossabot. Do not deploy.</div>
      <Sidebar />
      <main>
        <Outlet />
      </main>
      <footer>{log.slice(-3).join(' | ')}</footer>
    </div>
  );
}
