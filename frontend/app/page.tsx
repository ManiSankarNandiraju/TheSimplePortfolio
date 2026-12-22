import Link from 'next/link';
import SkillBars from '@/components/SkillBars';
import WorkGrid from '@/components/WorkGrid';
import { getContent } from '@/lib/content';

export default async function Home() {
  const { profile, works, categories, stats, levels, details } = await getContent();
  return (
    <>
      <section className="hero wrap">
        <div>
          <p className="eyebrow">Hi, I&apos;m</p>
          <h1>{profile.name}</h1>
          <p className="role">{profile.role}</p>
          <p className="actions">
            <Link className="btn" href="/contact">Hire me</Link>
            <a className="btn ghost" href={profile.cv} target="_blank" rel="noopener">Get CV</a>
          </p>
        </div>
        <img src="/img/portrait.webp" alt={`Portrait of ${profile.fullName}`} width={917} height={933} />
      </section>
      <section className="wrap">
        <ul className="stats">
          {stats.map(s => <li key={s.label}><strong>{s.value}</strong><span>{s.label}</span></li>)}
        </ul>
      </section>
      <section className="wrap">
        <h2>Experience</h2>
        <ol className="timeline">
          {details.fullstack.blocks.map(job => (
            <li key={job.company}>
              <p>{job.facts?.[0]?.[1]}</p>
              <div><h3>{job.company}</h3><p>{job.role}</p></div>
            </li>
          ))}
        </ol>
        <p className="more"><Link href="/fullstack-details">What I did in each role</Link></p>
      </section>
      <section className="wrap">
        <h2>Skills</h2>
        <SkillBars levels={levels} />
      </section>
      <section className="wrap" id="portfolio">
        <h2>My works</h2>
        <WorkGrid works={works} categories={categories} />
      </section>
    </>
  );
}
