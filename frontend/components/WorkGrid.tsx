'use client';

import Link from 'next/link';
import Icon from '@/components/Icon';
import { useRef, useState } from 'react';
import type { Category, Work } from '@/lib/content';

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
          <button key={c.id} type="button" aria-pressed={filter === c.id} onClick={() => setFilter(c.id)}>{c.id !== 'all' && <Icon name={c.id} />}{c.label}</button>
        ))}
      </div>
      <ul className="works">
        {visible.map(work => {
          const category = categories.find(c => c.id === work.cat);
          if (!work.img) {
            return (
              <li key={work.title} className="work note">
                <Icon name={work.cat} className="big" />
                <p>{work.text}</p>
                <h3>{work.title}</h3>
                <span>{category?.label}</span>
              </li>
            );
          }
          return (
            <li key={work.title} className="work">
              <button className="thumb" type="button" aria-label={`View ${work.title}`}
                onClick={() => { setZoom(pictures.indexOf(work)); dialog.current?.showModal(); }}>
                <img src={`/img/work/${work.img}.webp`} alt={work.title} loading="lazy" />
              </button>
              <h3>{category?.href ? <Link href={category.href}>{work.title}</Link> : work.title}</h3>
              <span>{category?.label}</span>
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
