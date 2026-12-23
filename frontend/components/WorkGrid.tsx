'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';
import Icon from '@/components/Icon';
import ZoomImage from '@/components/ZoomImage';
import type { Category, Work } from '@/lib/content';
import { workMode } from '@/lib/audience';
import { useMode } from '@/lib/useMode';

// Cards lean towards the pointer. Mouse only, so touch scrolling is unaffected.
function tilt(e: React.PointerEvent<HTMLElement>) {
  if (e.pointerType !== 'mouse') return;
  const el = e.currentTarget, box = el.getBoundingClientRect();
  const x = (e.clientX - box.left) / box.width, y = (e.clientY - box.top) / box.height;
  el.style.setProperty('--rx', `${(0.5 - y) * 8}deg`);
  el.style.setProperty('--ry', `${(x - 0.5) * 10}deg`);
  el.style.setProperty('--mx', `${x * 100}%`);
  el.style.setProperty('--my', `${y * 100}%`);
}

function settle(e: React.PointerEvent<HTMLElement>) {
  e.currentTarget.style.setProperty('--rx', '0deg');
  e.currentTarget.style.setProperty('--ry', '0deg');
}

export default function WorkGrid({ works: all, categories }: { works: Work[]; categories: Category[] }) {
  const mode = useMode();
  const works = all.filter(w => workMode(w.cat) === mode);
  const shown = categories.filter(c => works.some(w => w.cat === c.id));
  const [chosen, setFilter] = useState('all');
  // A filter that has nothing in this mode falls back to All.
  const filter = shown.some(c => c.id === chosen) ? chosen : 'all';
  const [zoom, setZoom] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const swipe = useRef(0);
  // Counts closings, so a picture that is opened again starts unzoomed.
  const [closed, setClosed] = useState(0);

  const visible = works.filter(w => filter === 'all' || w.cat === filter);
  const pictures = visible.filter(w => w.img);
  const picture = pictures[zoom];
  const step = (by: number) => setZoom(i => (i + by + pictures.length) % pictures.length);

  return (
    <>
      <div className="filters" role="group" aria-label="Filter works">
        {[{ id: 'all', label: 'All' }, ...shown].map(c => (
          <button key={c.id} type="button" aria-pressed={filter === c.id} onClick={() => setFilter(c.id)}>
            {c.id !== 'all' && <Icon name={c.id} />}{c.label}
            <small>{works.filter(w => c.id === 'all' || w.cat === c.id).length}</small>
          </button>
        ))}
      </div>
      <ul className="works" key={mode + filter}>
        {visible.map((work, i) => {
          const category = categories.find(c => c.id === work.cat);
          return (
            <li key={work.title} className={work.img ? 'work' : 'work note'} style={{ '--i': i } as React.CSSProperties}>
              <article className="card" onPointerMove={tilt} onPointerLeave={settle}>
                {work.img ? (
                  <button className="frame" type="button" aria-label={`View ${work.title}`}
                    onClick={() => { setZoom(pictures.indexOf(work)); dialog.current?.showModal(); }}>
                    {/* A blurred copy fills the frame so the picture itself is never cropped. */}
                    <img className="blur" src={`/img/work/${work.img}.webp`} alt="" loading="lazy" />
                    <img className="art" src={`/img/work/${work.img}.webp`} alt={work.title} loading="lazy" />
                  </button>
                ) : (
                  <div className="body">
                    <Icon name={work.cat} className="big" />
                    <p>{work.text}</p>
                  </div>
                )}
                <footer>
                  <span>{category?.label}</span>
                  <h3>{work.title}</h3>
                  {category?.href && <Link href={category.href} aria-label={`More ${category.label}`}><Icon name="open" /></Link>}
                </footer>
              </article>
            </li>
          );
        })}
      </ul>
      {/* Full-screen viewer: arrows, swipe or the keyboard move; Escape, the cross or a click beside the picture closes */}
      <dialog ref={dialog} className="viewer" aria-label={picture?.title}
        onClick={e => { if (!(e.target as HTMLElement).closest('button, img')) dialog.current?.close(); }}
        onKeyDown={e => { if (e.key === 'ArrowLeft') step(-1); if (e.key === 'ArrowRight') step(1); }}
        onClose={() => setClosed(n => n + 1)}
        onTouchStart={e => { swipe.current = e.touches.length === 1 ? e.touches[0].clientX : NaN; }}
        onTouchEnd={e => { const moved = e.changedTouches[0].clientX - swipe.current; if (Math.abs(moved) > 50 && !e.currentTarget.querySelector('[data-zoomed]')) step(moved > 0 ? -1 : 1); }}>
        <button type="button" className="shut" aria-label="Close" onClick={() => dialog.current?.close()}>&#10005;</button>
        <button type="button" className="prev" aria-label="Previous" onClick={() => step(-1)}>&#8249;</button>
        {picture && <ZoomImage key={`${picture.img}-${closed}`} src={`/img/work/${picture.img}.webp`} alt={picture.title!} />}
        <button type="button" className="next" aria-label="Next" onClick={() => step(1)}>&#8250;</button>
        <p>{picture?.title}<small>{zoom + 1} / {pictures.length}</small></p>
      </dialog>
    </>
  );
}
