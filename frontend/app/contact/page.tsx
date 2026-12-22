import type { Metadata } from 'next';
import Icon from '@/components/Icon';
import LocalTime from '@/components/LocalTime';
import { getContent } from '@/lib/content';

export const metadata: Metadata = { title: 'Contact' };

export default async function Contact() {
  const { profile, social } = await getContent();
  const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(profile.location)}`;
  const ways = [
    ['phone', 'Call', profile.phone, `tel:${profile.phone.replace(/\s/g, '')}`],
    ['mail', 'Email', profile.email, `mailto:${profile.email}`],
    ['pin', 'Visit', profile.location, maps],
  ];
  return (
    <>
      <div className="page-head wrap">
        <p className="kicker">Contact</p>
        <h1 className="statement">Let&apos;s build something.</h1>
      </div>
      <section className="wrap contact">
        <div>
          <ul className="ways">
            {ways.map(([icon, label, value, href]) => (
              <li key={label}>
                <a href={href} {...(icon === 'pin' ? { target: '_blank', rel: 'noopener' } : {})}>
                  <Icon name={icon} /><span>{label}</span><strong>{value}</strong>
                </a>
              </li>
            ))}
          </ul>
          <ul className="hero-social">
            {social.map(s => (
              <li key={s.name}><a href={s.url} target="_blank" rel="noopener" aria-label={s.name} title={s.name}><Icon name={s.name} /></a></li>
            ))}
          </ul>
        </div>
        <form className="panel" action={profile.formAction} method="POST">
          <label>Name<input name="name" autoComplete="name" required /></label>
          <label>Email<input name="email" type="email" autoComplete="email" required /></label>
          <label className="full">Subject<input name="subject" /></label>
          <label className="full">Message<textarea name="message" rows={6} required /></label>
          <button className="btn" type="submit">Send message</button>
        </form>
      </section>
      <section className="wrap">
        <div className="radar">
          <iframe src={profile.map} title={`Map of ${profile.location}`} loading="lazy" tabIndex={-1} referrerPolicy="no-referrer-when-downgrade" />
          <div className="sweep" aria-hidden="true" />
          <div className="beacon" aria-hidden="true"><i /><i /><i /></div>
          <a className="hud" href={maps} target="_blank" rel="noopener">
            <span>{profile.location}</span>
            <small>16.3067° N, 80.4365° E</small>
            <small>Local time <LocalTime zone="Asia/Kolkata" /></small>
            <b>Open in Maps <Icon name="open" /></b>
          </a>
        </div>
      </section>
    </>
  );
}
