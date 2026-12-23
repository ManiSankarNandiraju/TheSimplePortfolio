'use client';

import { useEffect, useState } from 'react';

// Game mode is one saved setting, used by the Settings panel.
export function useGame() {
  const [game, setGame] = useState(false);

  useEffect(() => {
    const read = () => {
      const on = localStorage.getItem('game') === 'on';
      setGame(on);
      document.documentElement.dataset.game = on ? 'on' : 'off';
    };
    read();
    window.addEventListener('gamechange', read);
    return () => window.removeEventListener('gamechange', read);
  }, []);

  function save(on: boolean) {
    localStorage.setItem('game', on ? 'on' : 'off');
    window.dispatchEvent(new Event('gamechange'));
  }

  return [game, save] as const;
}
