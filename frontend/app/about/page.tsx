import type { Metadata } from 'next';
import Link from 'next/link';
import CvQr from '@/components/CvQr';
import Icon from '@/components/Icon';
import { getContent } from '@/lib/content';

export const metadata: Metadata = { title: 'About' };

const INTERESTS = [['youtube', 'Film making'], ['writings', 'Poetry'], ['Graphic Design', 'Editing and design'], ['iotprojects', 'IOT and electronics']];

export default async function About() {
  const { profile, education, details } = await getContent();
  const job = details.fullstack.blocks[0];
  const facts = [
    ['pin', 'Based in', profile.location],
    ['building', 'Working at', job.company!],
    ['laptop', 'Role', job.role!],
    ['rocket', 'Studied', 'ECE with IOT, KL University'],
  ];
  return (
    <>
      <section className="wrap about">
        <figure className="frame-photo">
          <img src="/img/about-full.webp" alt={`${profile.fullName} by the water`} width={480} height={631} />
        </figure>
        <div>
          <p className="kicker">About me</p>
          <h1 className="statement">I blend art and technology.</h1>
          {profile.about.map(p => <p key={p} className="muted">{p}</p>)}
          <p className="actions">
            <Link className="btn" href="/contact">Hire me</Link>
          </p>
          <ul className="facts">
            {facts.map(([icon, label, value]) => (
              <li key={label}><Icon name={icon} /><span>{label}</span><strong>{value}</strong></li>
            ))}
          </ul>
        </div>
      </section>
      <section className="wrap">
        <h2>Beyond code</h2>
        <ul className="tiles wide">
          {INTERESTS.map(([icon, label]) => <li key={label}><Icon name={icon} />{label}</li>)}
        </ul>
      </section>
      <section className="wrap duo">
        <div className="panel">
          <p className="kicker">Education</p>
          <h3>{education.title}</h3>
          <p className="muted">{education.text}</p>
          <Link className="btn outline" href="/contact">Get in touch <Icon name="open" /></Link>
        </div>
        <div className="panel center">
          <CvQr file={profile.cv} />
        </div>
      </section>
    </>
  );
}
