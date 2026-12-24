import type { Metadata } from 'next';
import Link from 'next/link';
import CoverLetter from '@/components/CoverLetter';
import CvQr from '@/components/CvQr';
import Icon from '@/components/Icon';
import { getContent } from '@/lib/content';

export const metadata: Metadata = { title: 'About' };

export default async function About() {
  const { profile, education, details, stats } = await getContent();
  const job = details.fullstack.blocks[0];
  const facts = [
    ['pin', 'Based in', profile.location],
    ['building', 'Working at', job.company!],
    ['laptop', 'Role', job.role!],
    ['rocket', 'Total experience', `${stats[0].value} years`],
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
          <h2>Cover Letter</h2>
          <p className="muted">Enter the position and your organisation to download my cover letter written for you.</p>
          <CoverLetter />
        </div>
      </section>
      <section className="wrap split">
        <div className="split-side">
          <h2>Education</h2>
          <span className="smoky" aria-hidden="true"><i className="art art-gopuram" /></span>
        </div>
        <ol className="journey">
          {education.timeline.map(e => (
            <li key={e.title}>
              <span className="node"><Icon name={e.icon} /></span>
              <p className="when">{e.when}</p>
              <h3>{e.title}</h3>
              <p className="company">{e.place.split('\n').map((line, i) => <span key={i}>{i > 0 && <br />}{line}</span>)}</p>
              {'text' in e && <p className="summary">{e.text}</p>}
              {'score' in e && <p><strong>{e.score}</strong></p>}
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
