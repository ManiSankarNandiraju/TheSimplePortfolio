'use client';

import { useEffect, useState } from 'react';
import type { Mode } from './audience';

// Follows <html data-mode>, which the header switch sets.
export function useMode() {
  const [mode, setMode] = useState<Mode>('professional');
  useEffect(() => {
    const root = document.documentElement;
    const read = () => setMode(root.dataset.mode === 'personal' ? 'personal' : 'professional');
    read();
    const observer = new MutationObserver(read);
    observer.observe(root, { attributeFilter: ['data-mode'] });
    return () => observer.disconnect();
  }, []);
  return mode;
}
