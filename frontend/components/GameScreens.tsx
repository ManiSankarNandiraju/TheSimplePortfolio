'use client';

import { useEffect, useRef, useState } from 'react';

// Seconds of fall delay and duration for each column, from the Uiverse matrix pattern.
const RAIN = '2.5,3 3.2,4 1.8,2.5 2.9,3.5 1.5,3 3.8,4.5 2.1,2.8 2.7,3.2 3.4,3.8 1.9,2.7 3.6,4.2 2.3,3.1 3.1,3.6 2.6,2.9 3.7,4.1 2.8,3.3 3.3,3.7 2.2,2.6 3.9,4.3 2.4,3.4 1.7,2.4 3.5,3.9 2,3 4,4.4 1.6,2.3 3,3.5 3.8,4 2.5,2.8 3.2,3.6 2.7,3.2 1.8,2.7 3.6,4.1 2.1,3.1 3.4,3.7 2.8,2.9 3.7,4.2 2.3,3.3 1.9,2.5 3.5,3.8 2.6,3.4'
  .split(' ').map(pair => pair.split(',').map(Number));

// Higher is slower: every column's fall time is multiplied by this.
const SLOW = 1.8;

/** The yes/no question, then the loading screen. `ask` opens the question. */
export default function GameScreens({ ask, onYes, onNo, onExit }: { ask: boolean; onYes: () => void; onNo: () => void; onExit: () => void }) {
  const question = useRef<HTMLDialogElement>(null);
  const screen = useRef<HTMLDialogElement>(null);
  const [columns, setColumns] = useState(0);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (ask) question.current?.showModal();
    else question.current?.close();
  }, [ask]);

  useEffect(() => {
    if (!columns) return;
    screen.current?.showModal();
    const timer = setTimeout(() => setLoaded(true), 5000);
    return () => clearTimeout(timer);
  }, [columns]);

  function start() {
    onYes();
    setLoaded(false);
    setColumns(Math.ceil(window.innerWidth / 25));
  }

  function exit() {
    screen.current?.close();
    setColumns(0);
    onExit();
  }

  return (
    <>
      <dialog ref={question} className="game-question" onCancel={onNo} aria-labelledby="game-question-title">
        <img src="/img/game-on.jpg" width={56} height={56} alt="" />
        <h2 id="game-question-title">Enter game mode?</h2>
        <p>The website will turn into a game.</p>
        <div>
          <button type="button" onClick={onNo}>No</button>
          <button type="button" className="yes" onClick={start}>Yes</button>
        </div>
      </dialog>
      <dialog ref={screen} className="game-loading" onCancel={exit} aria-label="Game mode">
        <div className="matrix" aria-hidden="true">
          {Array.from({ length: columns }, (_, i) => {
            const [delay, duration] = RAIN[i % RAIN.length];
            return <div key={i} style={{ left: i * 25, animationDelay: `-${delay * SLOW}s`, animationDuration: `${duration * SLOW}s` }} />;
          })}
        </div>
        {!loaded && <i className="load-line" aria-hidden="true" />}
        <p className="status" role="status">{loaded ? 'The game is coming soon' : 'Loading game'}</p>
        <button type="button" className="leave" onClick={exit}>{loaded ? 'Back to website' : 'Cancel'}</button>
      </dialog>
    </>
  );
}
