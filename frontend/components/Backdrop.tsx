'use client';

import { useEffect, useRef } from 'react';

// A faint grid that is only visible inside two soft lights that wander over it.
// Only transforms change per frame, so the browser never has to repaint the screen.
const SIZES = [720, 560];

export default function Backdrop() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const random = () => ({ x: 0.05 + Math.random() * 0.9, y: 0.05 + Math.random() * 0.9 });
    const lights = [
      { x: 0.72, y: 0.28, to: random(), vx: 0, vy: 0 },
      { x: 0.18, y: 0.7, to: random(), vx: 0, vy: 0 },
    ];
    const place = () => lights.forEach((l, i) => {
      const light = el.children[i] as HTMLElement, grid = light.firstElementChild as HTMLElement;
      const x = l.x * innerWidth, y = l.y * innerHeight;
      light.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      grid.style.transform = `translate3d(${-x}px, ${-y}px, 0)`;
    });
    place();
    addEventListener('resize', place);
    let frame = 0, last = performance.now();
    const move = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      for (const l of lights) {
        // A damped spring towards a random target gives an unhurried, curved path.
        l.vx += ((l.to.x - l.x) * 0.35 - l.vx * 0.9) * dt;
        l.vy += ((l.to.y - l.y) * 0.35 - l.vy * 0.9) * dt;
        l.x += l.vx * dt;
        l.y += l.vy * dt;
        if (Math.hypot(l.to.x - l.x, l.to.y - l.y) < 0.08) l.to = random();
      }
      place();
      frame = requestAnimationFrame(move);
    };
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) frame = requestAnimationFrame(move);
    return () => { cancelAnimationFrame(frame); removeEventListener('resize', place); };
  }, []);

  return (
    <div className="backdrop" ref={root} aria-hidden="true">
      {SIZES.map(size => (
        <div key={size} className="light" style={{ width: size, height: size, left: -size / 2, top: -size / 2 }}>
          <div className="lines" style={{ left: size / 2, top: size / 2 }} />
        </div>
      ))}
    </div>
  );
}
