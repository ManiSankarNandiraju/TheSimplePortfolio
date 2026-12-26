import type { Metadata } from 'next';
import Icon from '@/components/Icon';
import WorkGrid from '@/components/WorkGrid';
import { getContent, workId } from '@/lib/content';

export const metadata: Metadata = { title: 'Works' };

export default async function Works() {
  const { works, categories, details } = await getContent();
  return (
    <>
      <div className="page-head with-art wrap"><div className="head-title"><p className="kicker">My Works</p><h1 className="statement">Things I have made.</h1></div><i className="art art-hands" aria-hidden="true" /></div>
      <section className="wrap"><WorkGrid works={works} categories={categories} /></section>
      <section className="wrap" data-only="professional">
        {details.fullstack.blocks.map(job => (
          <article key={job.company} id={workId(job.company!)} className="org">
            {/* Stays in place while this organisation's work scrolls past */}
            <header>
              <span className="org-logo">{job.logo ? <img src={`/img/${job.logo}.webp`} alt="" /> : <Icon name={job.company === 'Self-employed' ? 'JavaScript' : job.icon!} />}</span>
              <h3>{job.company}</h3>
              <p>{job.role}</p>
              <small>{job.facts?.[0]?.[1]}</small>
            </header>
            <div>
              {job.story?.map(part => (
                <div key={part.heading} className="panel">
                  <h4>{part.heading}</h4>
                  <ul>{part.points.map(point => <li key={point}>{point}</li>)}</ul>
                </div>
              ))}
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
