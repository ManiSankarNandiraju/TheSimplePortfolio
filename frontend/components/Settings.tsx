'use client';

import { useEffect, useState } from 'react';
import { useGame } from '@/lib/useGame';
import GameSwitch from './GameSwitch';
import GameScreens from './GameScreens';

export default function Settings() {
  const [theme, setTheme] = useState('dark');
  const [game, setGame] = useGame();
  const [open, setOpen] = useState(false);
  const [ask, setAsk] = useState(false);

  function apply(value: string) {
    setTheme(value);
    document.documentElement.dataset.theme = value;
  }

  useEffect(() => apply(localStorage.getItem('theme') === 'light' ? 'light' : 'dark'), []);

  return (
    <div className="settings">
      <button type="button" className="settings-open" popoverTarget="settings-panel" aria-expanded={open} aria-label="Mode" title="Mode">
        {/* Hamburger that flows into a cross, from Uiverse */}
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <path className="line line-top-bottom" d="M27 10 13 10C10.8 10 9 8.2 9 6 9 3.5 10.8 2 13 2 15.2 2 17 3.8 17 6L17 26C17 28.2 18.8 30 21 30 23.2 30 25 28.2 25 26 25 23.8 23.2 22 21 22L7 22" />
          <path className="line" d="M7 16 27 16" />
        </svg>
      </button>
      {/* A native popover closes on Escape or a click outside */}
      <div id="settings-panel" className="settings-panel" popover="auto" onToggle={e => setOpen(e.newState === 'open')}>
        <h2>Mode</h2>
        <div className="setting">
          Game mode
          <span className="state">
            {game ? 'On' : 'Off'}
            <GameSwitch on={game} onChange={on => (on ? setAsk(true) : setGame(false))} />
          </span>
        </div>
        <div className="setting" role="group" aria-label="Display mode">
          Display mode
          <span className="choice">
            {['dark', 'light'].map(value => (
              <button key={value} type="button" aria-label={value === 'dark' ? 'Moon' : 'Sun'} title={value === 'dark' ? 'Moon' : 'Sun'} aria-pressed={theme === value} onClick={() => { apply(value); localStorage.setItem('theme', value); }}>
                <i style={{ maskImage: `url(/img/mode-${value}.png)`, WebkitMaskImage: `url(/img/mode-${value}.png)` }} />
              </button>
            ))}
          </span>
        </div>
      </div>
      <GameScreens ask={ask} onYes={() => { setAsk(false); setGame(true); }} onNo={() => setAsk(false)} onExit={() => setGame(false)} />
    </div>
  );
}
