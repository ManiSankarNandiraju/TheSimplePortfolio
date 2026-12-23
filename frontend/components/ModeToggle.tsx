'use client';

import { useEffect, useState } from 'react';

// Switch design: https://uiverse.io/elijahgummer/light-jellyfish-4 (MIT)
export default function ModeToggle() {
  const [personal, setPersonal] = useState(false);

  useEffect(() => setPersonal(localStorage.getItem('mode') === 'personal'), []);
  // <html data-mode> is there for styles or content that depend on the mode.
  // On a change the page blurs out, the content swaps, and it comes back into focus.
  useEffect(() => {
    const root = document.documentElement, mode = personal ? 'personal' : 'professional';
    if (!root.dataset.mode || root.dataset.mode === mode) {
      root.dataset.mode = mode;
      delete root.dataset.switching;
      return;
    }
    root.dataset.switching = '';
    const swap = setTimeout(() => { root.dataset.mode = mode; delete root.dataset.switching; }, 350);
    return () => clearTimeout(swap);
  }, [personal]);

  return (
    <div className="mode">
      {/* Both labels share one place; only the selected one shows */}
      <span className="mode-label">
        <span data-on={personal ? undefined : ''}>Professional</span>
        <span data-on={personal ? '' : undefined}>Personal</span>
      </span>
      <span className="switch">
        <input
          type="checkbox"
          role="switch"
          autoComplete="off" // stops the browser restoring a stale position on reload
          aria-label="Personal mode"
          checked={personal}
          onChange={e => {
            setPersonal(e.target.checked);
            localStorage.setItem('mode', e.target.checked ? 'personal' : 'professional');
          }}
        />
        <span className="knob" aria-hidden="true"><i /></span>
      </span>
    </div>
  );
}
