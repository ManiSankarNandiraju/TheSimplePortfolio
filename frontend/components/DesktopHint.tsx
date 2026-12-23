'use client';

import { useEffect, useState } from 'react';

// Shown on phones only (see .desktop-hint in globals.css), until it is closed.
const KEY = 'desktop-hint-closed';

export default function DesktopHint() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try { setOpen(!sessionStorage.getItem(KEY)); } catch { setOpen(true); }
  }, []);

  if (!open) return null;

  function close() {
    try { sessionStorage.setItem(KEY, '1'); } catch {}
    setOpen(false);
  }

  return (
    <aside className="desktop-hint" role="status">
      <p>This site is best viewed on a desktop.</p>
      <button type="button" onClick={close}>Got it</button>
    </aside>
  );
}
