'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LuBriefcase, LuHouse, LuLayoutGrid, LuMail, LuUser } from 'react-icons/lu';
import ModeToggle from './ModeToggle';
import Settings from './Settings';

// The icons are shown on phones in place of the words; Home is an icon everywhere.
const NAV = [
  ['/', 'Home', LuHouse], ['/about', 'About', LuUser], ['/services', 'Services', LuBriefcase], ['/portfolio', 'Works', LuLayoutGrid], ['/contact', 'Contact', LuMail],
] as const;

export default function Header({ name }: { name: string }) {
  const path = usePathname();
  // Detail pages belong to the Works tab.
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
          {NAV.map(([href, label, NavIcon]) => (
            <Link key={href} href={href} className={href === '/' ? 'nav-home' : undefined} aria-label={label} title={label} aria-current={href === current ? 'page' : undefined}>
              <NavIcon className="nav-icon" aria-hidden="true" />
              <span className="nav-text">{label}</span>
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
