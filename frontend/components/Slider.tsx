'use client';

import { useRef, useState } from 'react';

export default function Slider({ title, images, posters }: { title: string; images: string[]; posters?: boolean }) {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  const step = (by: number) => {
    const el = track.current;
    if (el) el.scrollTo({ left: ((index + by + images.length) % images.length) * el.clientWidth });
  };

  return (
    <div className={posters ? 'slider posters' : 'slider'}>
      <div className="track" tabIndex={0} ref={track}
        onScroll={e => setIndex(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}>
        {images.map((name, i) => (
          <img key={name} src={`/img/${name}.webp`} alt={`${title}, image ${i + 1} of ${images.length}`} loading="lazy" />
        ))}
      </div>
      <div className="controls">
        <button type="button" aria-label="Previous image" onClick={() => step(-1)}>&#8592;</button>
        <output>{index + 1} / {images.length}</output>
        <button type="button" aria-label="Next image" onClick={() => step(1)}>&#8594;</button>
      </div>
    </div>
  );
}
