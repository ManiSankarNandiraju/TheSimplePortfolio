import type { Metadata } from 'next';
import Icon from '@/components/Icon';
import { socialOnly } from '@/lib/audience';
import Backdrop from '@/components/Backdrop';
import DesktopHint from '@/components/DesktopHint';
import Header from '@/components/Header';
import { getContent } from '@/lib/content';
import './globals.css';

export async function generateMetadata(): Promise<Metadata> {
  const { profile } = await getContent();
  return {
    metadataBase: new URL('https://manisankarnandiraju.com'),
    title: { default: `${profile.fullName} | ${profile.role}`, template: `%s | ${profile.fullName}` },
    description: `${profile.fullName}, ${profile.role}. Software, design, IOT projects, art and writing.`,
    icons: { icon: '/img/favicon.png' },
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { profile, social } = await getContent();
  return (
    <html lang="en">
      <body>
        <Backdrop />
        <div className="pillars" aria-hidden="true"><i /><i /></div>
        <a className="skip" href="#main">Skip to content</a>
        <Header name={profile.fullName} />
        <main id="main">{children}</main>
        <footer className="site-footer">
          <div className="wrap">
            <ul className="social">
              {social.map(s => (
                <li key={s.name} data-only={socialOnly(s.name)}><a href={s.url} target="_blank" rel="noopener" aria-label={s.name} title={s.name}><Icon name={s.name} brand /></a></li>
              ))}
            </ul>
            <p>&copy; {new Date().getFullYear()} {profile.fullName}</p>
            <i className="kolam" aria-hidden="true" />
          </div>
        </footer>
        <DesktopHint />
      </body>
    </html>
  );
}
