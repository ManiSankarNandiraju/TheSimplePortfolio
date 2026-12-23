'use client';

import { useEffect, useRef } from 'react';

// A modal shown once per visit, on phones only, saying the site is best on a desktop.
const KEY = 'desktop-hint-closed';

export default function DesktopHint() {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!window.matchMedia('(max-width: 760px)').matches) return;
    let closed = false;
    try { closed = !!sessionStorage.getItem(KEY); } catch {}
    if (!closed && !dialog.current?.open) dialog.current?.showModal();
  }, []);

  return (
    <dialog ref={dialog} className="desktop-hint" aria-label="Best viewed on a desktop"
      onClose={() => { try { sessionStorage.setItem(KEY, '1'); } catch {} }}>
      <p>This site is best viewed on a desktop.</p>
      <button type="button" onClick={() => dialog.current?.close()}>Got it</button>
    </dialog>
  );
}
