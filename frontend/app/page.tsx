import Link from 'next/link';
import Services from '@/components/Services';
import SkillBars from '@/components/SkillBars';
import WorkGrid from '@/components/WorkGrid';
import { getContent } from '@/lib/content';

export default async function Home() {
  const { profile, services, works, categories, stats, levels, details, education } = await getContent();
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
          {stats.map(s => <li key={s.label} className="card"><strong>{s.value}</strong><span>{s.label}</span></li>)}
        </ul>
      </section>
      <section className="wrap">
        <h2>Experience</h2>
        <ol className="timeline">
          {details.fullstack.blocks.map(job => (
            <li key={job.company} className="card">
              <div className="job-head">
                {job.image ? <img src={`/img/work/${job.image}.webp`} alt="" width={64} height={64} /> : <b aria-hidden="true">&lt;/&gt;</b>}
                <div><h3>{job.company}</h3><p>{job.role} · {job.facts?.[0]?.[1]}</p></div>
              </div>
              <ul className="points">{job.points?.map(p => <li key={p}>{p}</li>)}</ul>
            </li>
          ))}
        </ol>
        <p className="edu"><strong>{education.title}</strong><br />{education.text}</p>
      </section>
      <section className="wrap">
        <h2>What I offer</h2>
        <Services services={services} />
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
