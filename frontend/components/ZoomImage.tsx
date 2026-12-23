'use client';

import { useEffect, useRef } from 'react';

const MAX = 6;

// The picture in the full-screen viewer. Zoom with the wheel, a pinch, a double click or tap, or the
// + and - keys; drag to move around while zoomed.
export default function ZoomImage({ src, alt }: { src: string; alt: string }) {
  const img = useRef<HTMLImageElement>(null);
  const view = useRef({ s: 1, x: 0, y: 0 });
  const pointers = useRef(new Map<number, { x: number; y: number }>());

  // Keeps the picture from being dragged off the screen.
  function apply(s: number, x: number, y: number) {
    const el = img.current!;
    s = Math.min(MAX, Math.max(1, s));
    const fit = Math.min(el.clientWidth / el.naturalWidth, el.clientHeight / el.naturalHeight) || 1;
    const maxX = Math.max(0, (el.naturalWidth * fit * s - el.clientWidth) / 2);
    const maxY = Math.max(0, (el.naturalHeight * fit * s - el.clientHeight) / 2);
    view.current = { s, x: Math.min(maxX, Math.max(-maxX, x)), y: Math.min(maxY, Math.max(-maxY, y)) };
    el.style.transform = `translate(${view.current.x}px, ${view.current.y}px) scale(${s})`;
    el.toggleAttribute('data-zoomed', s > 1);
  }

  // Zooms so that the spot under the pointer stays where it is. Without a spot, the middle is used.
  function zoom(to: number, at?: { x: number; y: number }) {
    const { s, x, y } = view.current;
    const next = Math.min(MAX, Math.max(1, to));
    const box = img.current!.getBoundingClientRect();
    const px = at ? at.x - (box.left + box.width / 2) + x : 0;
    const py = at ? at.y - (box.top + box.height / 2) + y : 0;
    apply(next, px - (px - x) * next / s, py - (py - y) * next / s);
  }

  useEffect(() => {
    const el = img.current!;
    // Added by hand because React's wheel listener cannot stop the page from scrolling.
    const wheel = (e: WheelEvent) => {
      e.preventDefault();
      zoom(view.current.s * Math.exp(-e.deltaY * 0.002), { x: e.clientX, y: e.clientY });
    };
    const key = (e: KeyboardEvent) => {
      if (!el.closest('dialog')?.open) return;
      if (e.key === '+' || e.key === '=') zoom(view.current.s * 1.5);
      if (e.key === '-') zoom(view.current.s / 1.5);
      if (e.key === '0') zoom(1);
    };
    el.addEventListener('wheel', wheel, { passive: false });
    window.addEventListener('keydown', key);
    return () => { el.removeEventListener('wheel', wheel); window.removeEventListener('keydown', key); };
  }, []);

  function move(e: React.PointerEvent) {
    const before = pointers.current.get(e.pointerId);
    if (!before) return;
    const now = { x: e.clientX, y: e.clientY };
    const other = [...pointers.current].find(([id]) => id !== e.pointerId)?.[1];
    pointers.current.set(e.pointerId, now);
    const { s, x, y } = view.current;
    if (other) {
      // Pinch: scale by the change in finger spacing, around the point between the fingers.
      const spread = Math.hypot(now.x - other.x, now.y - other.y) / (Math.hypot(before.x - other.x, before.y - other.y) || 1);
      zoom(s * spread, { x: (now.x + other.x) / 2, y: (now.y + other.y) / 2 });
    } else if (s > 1) {
      apply(s, x + now.x - before.x, y + now.y - before.y);
    }
  }

  const lift = (e: React.PointerEvent) => { pointers.current.delete(e.pointerId); };

  return (
    <img ref={img} src={src} alt={alt} draggable={false}
      onDoubleClick={e => zoom(view.current.s > 1 ? 1 : 2.5, { x: e.clientX, y: e.clientY })}
      onPointerDown={e => { e.currentTarget.setPointerCapture(e.pointerId); pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY }); }}
      onPointerMove={move} onPointerUp={lift} onPointerCancel={lift} />
  );
}
