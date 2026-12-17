import { NavLink } from 'react-router';
import { useDocumentList } from '../hooks/index.js';

export function Sidebar() {
  const docs = useDocumentList();
  return (
    <nav className="sidebar">
      <NavLink to="/search">Search</NavLink>
      <NavLink to="/settings">Settings</NavLink>
      <NavLink to="/docs/new/edit">New page</NavLink>
      <hr />
      {docs.map((d) => (
        <NavLink key={d.id} to={`/docs/${d.id}`}>
          {d.title}
        </NavLink>
      ))}
    </nav>
  );
}
