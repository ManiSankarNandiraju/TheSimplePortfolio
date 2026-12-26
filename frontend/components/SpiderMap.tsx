'use client';

import { useEffect, useRef, useState } from 'react';
import { Press_Start_2P } from 'next/font/google';
import Icon from './Icon';
import LocalTime from './LocalTime';

const pixel = Press_Start_2P({ weight: '400', subsets: ['latin'] });

// Our own pixel spider, one character per square.
const SPIDER = [
  '#.........#',
  '.#.......#.',
  '..#.###.#..',
  '#..#####..#',
  '.#########.',
  '...#####...',
  '.#########.',
  '#..#####..#',
  '..#.###.#..',
  '.#.......#.',
  '#.........#',
];
const PATH = SPIDER.flatMap((row, y) => [...row].map((c, x) => (c === '#' ? `M${x} ${y}h1v1h-1z` : ''))).join('');

const Spider = () => <svg viewBox="0 0 11 11" shapeRendering="crispEdges" aria-hidden="true"><path d={PATH} /></svg>;

// The point where the map itself writes "Guntur", so the card and pin stay on it at every zoom.
const CENTRE = { lat: 16.3123, lon: 80.4337 };

export default function SpiderMap({ place, href }: { place: string; href: string }) {
  const [zoom, setZoom] = useState(0);
  const [gen, setGen] = useState(0);
  const trackerRef = useRef<HTMLDivElement>(null);
  const map = `https://maps.google.com/maps?ll=${CENTRE.lat},${CENTRE.lon}&z=${13 + zoom}&output=embed`;

  // Google's embed doesn't always redraw to fill a box that's resized after it has already
  // loaded (seen switching device sizes in devtools, and on real orientation changes) — once the
  // box settles at a new width, reload it so it starts fresh at the right size.
  useEffect(() => {
    const el = trackerRef.current;
    if (!el) return;
    let lastWidth = el.getBoundingClientRect().width;
    let timer: ReturnType<typeof setTimeout>;
    const observer = new ResizeObserver(([entry]) => {
      const width = entry.contentRect.width;
      if (Math.abs(width - lastWidth) < 8) return;
      clearTimeout(timer);
      timer = setTimeout(() => { lastWidth = width; setGen(g => g + 1); }, 300);
    });
    observer.observe(el);
    return () => { observer.disconnect(); clearTimeout(timer); };
  }, []);

  return (
    <div className={`tracker ${pixel.className}`} ref={trackerRef}>
      <div className="tracker-map">
        <iframe key={gen} src={map} title={`Map of ${place}`} loading="lazy" tabIndex={-1} referrerPolicy="no-referrer-when-downgrade" />
        <div className="zoom">
          <button type="button" aria-label="Zoom in" disabled={zoom >= 4} onClick={() => setZoom(zoom + 1)}>+</button>
          <button type="button" aria-label="Zoom out" disabled={zoom <= -3} onClick={() => setZoom(zoom - 1)}>−</button>
        </div>
        <span className="pin red home" aria-hidden="true"><Spider /></span>
      </div>
      <a className="hud" href={href} target="_blank" rel="noopener">
        <span><img className="face" src="/img/tracker-face.png" width={33} height={33} alt="" />{place}</span>
        <small>16.3067° N, 80.4365° E</small>
        <small>Local time <LocalTime zone="Asia/Kolkata" /></small>
        <b>Open in Maps <Icon name="open" /></b>
      </a>
    </div>
  );
}
