'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import ModeToggle from './ModeToggle';
import Settings from './Settings';

const NAV = [['/', 'Home'], ['/about', 'About'], ['/services', 'Services'], ['/portfolio', 'Portfolio'], ['/contact', 'Contact']];

export default function Header({ name }: { name: string }) {
  const path = usePathname();
  // Detail pages belong to the Portfolio tab.
  const current = NAV.some(([href]) => href === path) ? path : '/portfolio';

  return (
    <header className="site-header">
      <div className="wrap">
        <Link className="logo" href="/">
          <img src="/img/logo.svg" width={170} height={50} alt={name} />
        </Link>
        <div className="header-tools">
          <ModeToggle />
          <Settings />
        </div>
        <nav aria-label="Main">
          {NAV.map(([href, label]) => (
            <Link key={href} href={href} aria-label={href === '/' ? label : undefined} title={href === '/' ? label : undefined} aria-current={href === current ? 'page' : undefined}>
              {href === '/' ? (
                <svg className="home-icon" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M3 11.5 12 4l9 7.5M5.5 10v10h13V10M10 20v-5.5h4V20" />
                </svg>
              ) : label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
