import { useEffect, useId, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { LogOut, Menu, X, UserRound } from 'lucide-react';
import Wordmark from '../ui/Wordmark.jsx';
import Button from '../ui/Button.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import { useToast } from '../../context/ToastContext.jsx';
import styles from './SiteHeader.module.css';

// "Coffee Reviews" replaces "Tasting Board" in navigation: study participants could not
// tell from the old name that this is where you write a review.
const NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
  { to: '/brews', label: 'My Brews' },
  { to: '/recipes', label: 'Recipe Book', auth: true },
  { to: '/tastings', label: 'Coffee Reviews' },
  { to: '/my-reviews', label: 'My Reviews', auth: true },
];

/** Send people back to the page they were on after logging in. */
function loginHref(pathname, search) {
  if (['/', '/login', '/register'].includes(pathname)) return '';
  return `?next=${encodeURIComponent(pathname + search)}`;
}

export default function SiteHeader() {
  const { user, logout } = useAuth();
  const { notify } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuId = useId();
  const toggleRef = useRef(null);
  const panelRef = useRef(null);

  // Close the mobile menu after navigating.
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  // Escape closes the menu and returns focus to the toggle; clicking outside closes it.
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onPointer = (event) => {
      if (!panelRef.current?.contains(event.target) && !toggleRef.current?.contains(event.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [menuOpen]);

  const handleLogout = () => {
    logout();
    notify({ tone: 'info', message: 'You’ve been signed out.' });
    navigate('/');
  };

  const back = loginHref(location.pathname, location.search);
  const navLinks = NAV_ITEMS.filter((item) => !item.auth || user).map((item) => (
    <li key={item.to}>
      <NavLink
        to={item.to}
        end={item.end}
        className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ''}`}
      >
        {item.label}
      </NavLink>
    </li>
  ));

  const authActions = user ? (
    <div className={styles.account}>
      <span className={styles.user}>
        <UserRound aria-hidden="true" className={styles.userIcon} />
        <span>
          <span className="visually-hidden">Signed in as </span>
          {user.username}
          {user.isDemo && <span className={styles.demoTag}>Demo</span>}
        </span>
      </span>
      <Button variant="onDark" size="sm" icon={LogOut} onClick={handleLogout}>
        Log out
      </Button>
    </div>
  ) : (
    <div className={styles.account}>
      <Button variant="onDark" size="sm" to={`/login${back}`} className={styles.loginLink}>
        Log in
      </Button>
      <Button variant="primary" size="sm" to={`/register${back}`}>
        Get Started
      </Button>
    </div>
  );

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link to="/" className={styles.brand} aria-label="Cuppa, home">
          <Wordmark tone="light" />
        </Link>

        <nav aria-label="Main" className={styles.desktopNav}>
          <ul role="list" className={styles.navList}>
            {navLinks}
          </ul>
        </nav>

        <div className={styles.desktopAuth}>{authActions}</div>

        <button
          ref={toggleRef}
          type="button"
          className={styles.menuToggle}
          aria-expanded={menuOpen}
          aria-controls={menuId}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          <span>Menu</span>
        </button>
      </div>

      <div id={menuId} ref={panelRef} className={styles.mobilePanel} hidden={!menuOpen}>
        <nav aria-label="Main mobile">
          <ul role="list" className={styles.mobileList}>
            {navLinks}
          </ul>
        </nav>
        <div className={styles.mobileAuth}>{authActions}</div>
      </div>
    </header>
  );
}
