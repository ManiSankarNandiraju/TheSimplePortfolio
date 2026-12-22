import Link from 'next/link';
import Icon from '@/components/Icon';
import Experience from '@/components/Experience';
import SkillCarousel from '@/components/SkillCarousel';
import WorkGrid from '@/components/WorkGrid';
import { getContent } from '@/lib/content';

export default async function Home() {
  const { profile, works, categories, stats, skills, details } = await getContent();
  // Design and soft skills have no logo, so the strip shows the technologies.
  const tech = skills.flatMap(s => s.items).filter(s => !['REST APIs', 'Microservices', 'Embeddings', 'RAG', 'Graphic Design', 'Video Editing', 'OAuth2'].includes(s));
  return (
    <>
      <section className="hero wrap">
        <div>
          <p className="eyebrow">Hi, I&apos;m</p>
          <h1>{profile.name}</h1>
          <p className="role">{profile.role}</p>
          <p className="actions">
            <Link className="btn" href="/contact">Hire me</Link>
          </p>
        </div>
        <img src="/img/portrait.webp" alt={`Portrait of ${profile.fullName}`} width={917} height={933} />
      </section>
      <SkillCarousel skills={tech} />
      <section className="wrap">
        <ul className="stats">
          {stats.map(s => <li key={s.label}><Icon name={s.label} /><strong>{s.value}</strong><span>{s.label}</span></li>)}
        </ul>
      </section>
      <section className="wrap split">
        <h2>Experience</h2>
        <div>
          <Experience jobs={details.fullstack.blocks} />
        </div>
      </section>
      <section className="wrap" id="portfolio">
        <h2>My works</h2>
        <WorkGrid works={works} categories={categories} />
      </section>
    </>
  );
}
