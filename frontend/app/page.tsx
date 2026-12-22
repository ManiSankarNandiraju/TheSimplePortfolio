import Link from 'next/link';
import Experience from '@/components/Experience';
import YearGraphs from '@/components/YearGraphs';
import WorkGrid from '@/components/WorkGrid';
import { getContent } from '@/lib/content';

export default async function Home() {
  const { profile, works, categories, stats, levels, years, details } = await getContent();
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
      <section className="wrap split">
        <h2>Experience</h2>
        <div>
          <Experience jobs={details.fullstack.blocks} />
          <p className="more"><Link href="/fullstack-details">What I did in each role</Link></p>
        </div>
      </section>
      <section className="wrap split">
        <h2>Skills by year</h2>
        <div><YearGraphs years={years} levels={levels} /></div>
      </section>
      <section className="wrap" id="portfolio">
        <h2>My works</h2>
        <WorkGrid works={works} categories={categories} />
      </section>
    </>
  );
}
