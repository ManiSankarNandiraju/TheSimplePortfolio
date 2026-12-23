import type { Metadata } from 'next';
import Link from 'next/link';
import CoverLetter from '@/components/CoverLetter';
import CvQr from '@/components/CvQr';
import Icon from '@/components/Icon';
import { getContent } from '@/lib/content';

export const metadata: Metadata = { title: 'About' };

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
          <h1 className="statement" data-only="professional">I build full stack products.</h1>
          <h1 className="statement" data-only="personal">I blend art and technology.</h1>
          {profile.about.map((p, i) => <p key={p} className="muted" data-only={i ? 'personal' : 'professional'}>{p}</p>)}
          <p className="actions" data-only="professional">
            <Link className="btn" href="/contact">Hire me</Link>
          </p>
          <ul className="facts">
            {facts.map(([icon, label, value]) => (
              <li key={label} data-only={icon === 'building' || icon === 'laptop' ? 'professional' : undefined}><Icon name={icon} /><span>{label}</span><strong>{value}</strong></li>
            ))}
          </ul>
        </div>
      </section>
      <section className="wrap duo">
        <i className="filler" aria-hidden="true" />
        {/* Professional gets the short resume, Personal the full one */}
        <div className="center" data-only="professional">
          <CvQr file={profile.cv} />
        </div>
        <div className="center" data-only="personal">
          <CvQr file={profile.cvFull} />
        </div>
      </section>
      <section className="wrap" data-only="professional">
        <div className="panel">
          <p className="kicker">Cover letter</p>
          <p className="muted">Enter the position and your organisation to download my cover letter written for you.</p>
          <CoverLetter />
        </div>
      </section>
      <section className="wrap">
        <div className="panel">
          <p className="kicker">Education</p>
          <h3>{education.title}</h3>
          <p className="muted">{education.text}</p>
          <Link className="btn outline" href="/contact">Get in touch <Icon name="open" /></Link>
        </div>
      </section>
    </>
  );
}
