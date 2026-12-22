'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';
import Icon from '@/components/Icon';
import type { Category, Work } from '@/lib/content';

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

export default function WorkGrid({ works, categories }: { works: Work[]; categories: Category[] }) {
  const [filter, setFilter] = useState('all');
  const [zoom, setZoom] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);

  const visible = works.filter(w => filter === 'all' || w.cat === filter);
  const pictures = visible.filter(w => w.img);
  const picture = pictures[zoom];
  const step = (by: number) => setZoom(i => (i + by + pictures.length) % pictures.length);

  return (
    <>
      <div className="filters" role="group" aria-label="Filter works">
        {[{ id: 'all', label: 'All' }, ...categories].map(c => (
          <button key={c.id} type="button" aria-pressed={filter === c.id} onClick={() => setFilter(c.id)}>
            {c.id !== 'all' && <Icon name={c.id} />}{c.label}
            <small>{works.filter(w => c.id === 'all' || w.cat === c.id).length}</small>
          </button>
        ))}
      </div>
      <ul className="works" key={filter}>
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
      <dialog ref={dialog}
        onClick={e => { if (e.target === dialog.current) dialog.current?.close(); }}
        onKeyDown={e => { if (e.key === 'ArrowLeft') step(-1); if (e.key === 'ArrowRight') step(1); }}>
        {picture && <img src={`/img/work/${picture.img}.webp`} alt={picture.title} />}
        <p>{picture?.title}</p>
        <div>
          <button type="button" onClick={() => step(-1)}>Previous</button>
          <button type="button" onClick={() => step(1)}>Next</button>
          <button type="button" onClick={() => dialog.current?.close()}>Close</button>
        </div>
      </dialog>
    </>
  );
}
