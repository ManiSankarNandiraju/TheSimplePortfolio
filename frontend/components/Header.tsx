'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

const NAV = [['/', 'Home'], ['/about', 'About'], ['/services', 'Services'], ['/portfolio', 'Portfolio'], ['/contact', 'Contact']];

export default function Header({ name }: { name: string }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  // Detail pages belong to the Portfolio tab.
  const current = NAV.some(([href]) => href === path) ? path : '/portfolio';

  return (
    <header className="site-header">
      <div className="wrap">
        <Link className="logo" href="/" onClick={() => setOpen(false)}>
          <img src="/img/logo.png" width={170} height={50} alt={name} />
        </Link>
        <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="nav" className={open ? 'open' : undefined}>
          {NAV.map(([href, label]) => (
            <Link key={href} href={href} aria-current={href === current ? 'page' : undefined} onClick={() => setOpen(false)}>
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
