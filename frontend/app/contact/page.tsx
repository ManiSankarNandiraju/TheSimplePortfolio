import type { Metadata } from 'next';
import Icon from '@/components/Icon';
import CopyButton from '@/components/CopyButton';
import SpiderMap from '@/components/SpiderMap';
import { socialOnly } from '@/lib/audience';
import { getContent } from '@/lib/content';

export const metadata: Metadata = { title: 'Contact' };

export default async function Contact() {
  const { profile, social } = await getContent();
  const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(profile.location)}`;
  const ways = [
    { icon: 'phone', label: 'Call', value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}`, copy: true },
    { icon: 'mail', label: 'Email', value: profile.email, href: `mailto:${profile.email}`, copy: true },
    { icon: 'pin', label: 'Visit', value: profile.location, href: maps, copy: false },
  ];
  return (
    <>
      <div className="page-head with-art wrap">
        <div className="head-title">
          <p className="kicker">Contact</p>
          <h1 className="statement">Let&apos;s build something.</h1>
        </div>
        <i className="art art-lion" aria-hidden="true" />
      </div>
      <section className="wrap contact">
        <div className="contact-left">
          <ul className="ways">
            {ways.map(({ icon, label, value, href, copy }) => (
              <li key={label}>
                <a href={href} {...(icon === 'pin' ? { target: '_blank', rel: 'noopener' } : {})}>
                  <Icon name={icon} /><span>{label}</span><strong>{value}</strong>
                </a>
                {copy && <CopyButton value={value} />}
              </li>
            ))}
          </ul>
          <ul className="hero-social">
            {social.map(s => (
              <li key={s.name} data-only={socialOnly(s.name)}><a href={s.url} target="_blank" rel="noopener" aria-label={s.name} title={s.name}><Icon name={s.name} brand /></a></li>
            ))}
          </ul>
          <i className="art art-dancer" aria-hidden="true" />
        </div>
        <div>
          <form className="panel" action={profile.formAction} method="POST">
            <label>Name<input name="name" autoComplete="name" required /></label>
            <label>Email<input name="email" type="email" autoComplete="email" required /></label>
            <label className="full">Subject<input name="subject" /></label>
            <label className="full">Message<textarea name="message" rows={6} required /></label>
            <button className="btn" type="submit">Send message</button>
          </form>
          <i className="art art-kolams" aria-hidden="true" />
        </div>
      </section>
      <section className="wrap">
        <SpiderMap place={profile.location} href={maps} />
      </section>
    </>
  );
}
