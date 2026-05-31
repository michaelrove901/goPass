import { Link, NavLink } from 'react-router-dom';
import { useAppContext } from '../context/AppContext.jsx';
import { AlertBanner } from './AlertBanner.jsx';

export function Layout({ children }) {
  const { message, clearMessage } = useAppContext();

  return (
    <div className="app-shell">
      <header className="topbar">
        <Link to="/" className="brand">
          GoPass Events
        </Link>
        <nav className="nav">
          <NavLink to="/" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`} end>
            Dashboard
          </NavLink>
        </nav>
      </header>

      <main className="page-content">
        {message ? <AlertBanner type={message.type} message={message.text} onClose={clearMessage} /> : null}
        {children}
      </main>
    </div>
  );
}
