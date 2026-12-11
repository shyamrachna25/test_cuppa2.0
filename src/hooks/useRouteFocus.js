import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * On client-side navigation, move focus to the new page's <h1> so screen-reader
 * users hear where they are (and keyboard users start from the top). Skipped on
 * first load and when only the query string changes (e.g. filters, pagination).
 */
export default function useRouteFocus() {
  const { pathname } = useLocation();
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const frame = requestAnimationFrame(() => {
      window.scrollTo(0, 0);
      const heading = document.querySelector('main h1');
      if (heading) {
        heading.setAttribute('tabindex', '-1');
        heading.focus({ preventScroll: true });
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname]);
}
