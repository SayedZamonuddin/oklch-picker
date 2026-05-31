import { useEffect, useRef, useCallback } from 'react';
import { parseHash, toHash } from '../utils/url';

export function useHashSync(l, c, h, a, onHashChange) {
  const debounceRef = useRef(null);
  const suppressRef = useRef(false);

  useEffect(() => {
    if (suppressRef.current) {
      suppressRef.current = false;
      return;
    }

    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      const hash = toHash(l, c, h, a);
      window.history.replaceState(null, '', hash);
    }, 100);

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [l, c, h, a]);

  const handleHashChange = useCallback(() => {
    const parsed = parseHash(window.location.hash);
    if (parsed) {
      suppressRef.current = true;
      onHashChange(parsed);
    }
  }, [onHashChange]);

  useEffect(() => {
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [handleHashChange]);
}

export function getInitialColorFromHash() {
  return parseHash(window.location.hash);
}
