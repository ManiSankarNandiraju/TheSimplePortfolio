import type { Metadata } from 'next';
import Icon from '@/components/Icon';
import { getContent } from '@/lib/content';

export const metadata: Metadata = { title: 'Contact' };

export default async function Contact() {
  const { profile } = await getContent();
  return (
    <>
      <div className="page-head wrap"><h1>Contact</h1><p><Icon name="pin" /> {profile.location}</p></div>
      <section className="wrap contact">
        <address>
          <strong>{profile.fullName}</strong>
          <a href={`tel:${profile.phone.replace(/\s/g, '')}`}><Icon name="phone" />{profile.phone}</a>
          <a href={`mailto:${profile.email}`}><Icon name="mail" />{profile.email}</a>
        </address>
        <form action={profile.formAction} method="POST">
          <label>Name<input name="name" autoComplete="name" required /></label>
          <label>Email<input name="email" type="email" autoComplete="email" required /></label>
          <label className="full">Subject<input name="subject" /></label>
          <label className="full">Message<textarea name="message" rows={5} required /></label>
          <button className="btn" type="submit">Send message</button>
        </form>
      </section>
      <section className="wrap">
        <iframe className="map" src={profile.map} title={`Map of ${profile.location}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      </section>
    </>
  );
}
