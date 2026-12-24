'use client';

import { useRef } from 'react';
import Icon from '@/components/Icon';

// A witty aside next to "My Works": hover teases it, a click reveals the secret.
export default function OpenSecret() {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <span className="open-secret">
      <button type="button" aria-label="Open secret" onClick={() => dialog.current?.showModal()}>
        <Icon name="?" />
      </button>
      <span className="tip" aria-hidden="true">Open secret</span>
      <dialog ref={dialog} className="desktop-hint" aria-label="A secret">
        <p>I use AI to build applications.</p>
        <button type="button" onClick={() => dialog.current?.close()}>Got it</button>
      </dialog>
    </span>
  );
}
