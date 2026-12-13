import { Outlet, useLocation } from 'react-router-dom';
import SkipLink from './SkipLink.jsx';
import SiteHeader from './SiteHeader.jsx';
import SiteFooter from './SiteFooter.jsx';
import useRouteFocus from '../../hooks/useRouteFocus.js';
import styles from './Layout.module.css';

/** Each section keeps the background pattern it had in the original Cuppa. */
function patternFor(pathname) {
  if (pathname.startsWith('/brews') || pathname === '/recipes') return 'brewers';
  if (pathname.startsWith('/tastings') || pathname === '/my-reviews') return 'cups';
  return 'beans';
}

export default function Layout() {
  useRouteFocus();
  const { pathname } = useLocation();
  return (
    <>
      <SkipLink />
      <SiteHeader />
      <main id="main" tabIndex={-1} className={styles.main} data-pattern={patternFor(pathname)}>
        <Outlet />
      </main>
      <SiteFooter />
    </>
  );
}
