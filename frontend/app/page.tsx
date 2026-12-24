import Hero from '@/components/Hero';
import Icon from '@/components/Icon';
import Experience from '@/components/Experience';
import SkillCarousel from '@/components/SkillCarousel';
import WorkGrid from '@/components/WorkGrid';
import OpenSecret from '@/components/OpenSecret';
import { getContent } from '@/lib/content';

export default async function Home() {
  const { profile, works, categories, stats, skills, tools, aiTools, proTools, details, social } = await getContent();
  // Design and soft skills have no logo, so the strip shows the technologies. The AI tools and extra dev tools go at the end.
  const tech = [...skills.flatMap(s => s.items).filter(s => !['REST APIs', 'Microservices', 'Embeddings', 'RAG', 'Graphic Design', 'Video Editing', 'OAuth2', 'Arduino'].includes(s)), ...aiTools, ...proTools];
  return (
    <>
      <Hero name={profile.name} fullName={profile.fullName} company={details.fullstack.blocks[0].company!} logo="logo-kyren" cv={profile.cv} about={profile.about[0]} personalAbout={profile.about[1]} social={social} />
      <i className="rule" aria-hidden="true" />
      <div data-only="professional"><SkillCarousel skills={tech} /></div>
      <div data-only="personal"><SkillCarousel skills={tools} /></div>
      <i className="rule" aria-hidden="true" />
      <section className="wrap" data-only="professional">
        <ul className="stats">
          {stats.map(s => <li key={s.label}><Icon name={s.label} /><strong>{s.value}</strong><span>{s.label}</span></li>)}
        </ul>
      </section>
      <i className="rule" aria-hidden="true" data-only="professional" />
      <section className="wrap split" data-only="professional">
        {/* Stays in place while the jobs scroll past */}
        <div className="split-side">
          <h2>Experience</h2>
          <span className="smoky" aria-hidden="true"><i className="art art-temple" /></span>
        </div>
        <div>
          <Experience jobs={details.fullstack.blocks} full />
        </div>
      </section>
      <i className="rule" aria-hidden="true" data-only="professional" />
      <section className="wrap" id="portfolio">
        <h2>My Works <span data-only="professional"><OpenSecret /></span></h2>
        <WorkGrid works={works} categories={categories} />
      </section>
    </>
  );
}
