import type { Metadata } from 'next';
import Services from '@/components/Services';
import Icon from '@/components/Icon';
import { getContent } from '@/lib/content';
import { skillMode, type Mode } from '@/lib/audience';

export const metadata: Metadata = { title: 'Services' };

export default async function ServicesPage() {
  const { services, skills, education } = await getContent();
  return (
    <>
      <div className="page-head with-art wrap"><h1>Services</h1><i className="art art-lotus" aria-hidden="true" /></div>
      <section className="wrap"><Services services={services} /></section>
      <section className="wrap">
        <h2>My skills</h2>
        <ul className="skills">
          {(['professional', 'personal'] as Mode[]).flatMap(mode => skills.map(s => {
            const items = s.items.filter(i => skillMode(i) === mode);
            return items.length > 0 && (
              <li key={mode + s.group} className="panel" data-only={mode}>
                <h3><Icon name={s.group} />{s.group}<small>{items.length}</small></h3>
                <ul className="tiles">{items.map(i => <li key={i}><Icon name={i} />{i}</li>)}</ul>
              </li>
            );
          }))}
        </ul>
      </section>
      <section className="wrap">
        <h2>Education</h2>
        <h3>{education.title}</h3>
        <p>{education.text}</p>
      </section>
    </>
  );
}
