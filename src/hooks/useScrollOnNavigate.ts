import { useEffect } from 'react';
import { useLocation } from 'react-router';

/** Scrolls to the section in the URL hash, or to the top of a new page. */
const useScrollOnNavigate = () => {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [pathname, hash, key]);
};

export default useScrollOnNavigate;
