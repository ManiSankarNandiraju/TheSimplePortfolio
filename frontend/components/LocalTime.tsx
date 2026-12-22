'use client';

import { useEffect, useState } from 'react';

// Rendered after load only, because the static page cannot know the current time.
export default function LocalTime({ zone }: { zone: string }) {
  const [time, setTime] = useState('--:--');
  useEffect(() => {
    const tick = () => setTime(new Intl.DateTimeFormat('en-IN', { timeZone: zone, hour: '2-digit', minute: '2-digit', hour12: true }).format(new Date()));
    tick();
    const timer = setInterval(tick, 15_000);
    return () => clearInterval(timer);
  }, [zone]);
  return <time>{time}</time>;
}
