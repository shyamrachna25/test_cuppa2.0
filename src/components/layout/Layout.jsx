import { Outlet } from 'react-router-dom';
import SkipLink from './SkipLink.jsx';
import SiteHeader from './SiteHeader.jsx';
import SiteFooter from './SiteFooter.jsx';
import useRouteFocus from '../../hooks/useRouteFocus.js';
import styles from './Layout.module.css';

export default function Layout() {
  useRouteFocus();
  return (
    <>
      <SkipLink />
      <SiteHeader />
      <main id="main" tabIndex={-1} className={styles.main}>
        <Outlet />
      </main>
      <SiteFooter />
    </>
  );
}
