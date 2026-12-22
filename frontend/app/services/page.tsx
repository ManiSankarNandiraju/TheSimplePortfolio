import type { Metadata } from 'next';
import Services from '@/components/Services';
import SkillBars from '@/components/SkillBars';
import YearGraphs from '@/components/YearGraphs';
import { getContent } from '@/lib/content';

export const metadata: Metadata = { title: 'Services' };

export default async function ServicesPage() {
  const { services, skills, education, levels, years } = await getContent();
  return (
    <>
      <div className="page-head wrap"><h1>Services</h1></div>
      <section className="wrap"><Services services={services} /></section>
      <section className="wrap">
        <h2>My skills</h2>
        <SkillBars levels={levels} />
        <ul className="skills">
          {skills.map(s => (
            <li key={s.group}>
              <h3>{s.group}</h3>
              <ul>{s.items.map(i => <li key={i}>{i}</li>)}</ul>
            </li>
          ))}
        </ul>
      </section>
      <section className="wrap">
        <h2>Skills by year</h2>
        <YearGraphs years={years} levels={levels} />
      </section>
      <section className="wrap">
        <h2>Education</h2>
        <h3>{education.title}</h3>
        <p>{education.text}</p>
      </section>
    </>
  );
}
