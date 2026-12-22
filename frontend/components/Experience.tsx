import Icon from '@/components/Icon';
import type { Block } from '@/lib/content';

export default function Experience({ jobs, full }: { jobs: Block[]; full?: boolean }) {
  return (
    <ol className="journey">
      {jobs.map(job => (
        <li key={job.company}>
          <span className="node"><Icon name={job.icon ?? 'building'} /></span>
          <p className="when">{job.facts?.[0]?.[1]}</p>
          <h3>{job.role}</h3>
          <p className="company">{job.company}</p>
          <p className="summary">{job.text.join(' ')}</p>
          {job.metrics && (
            <ul className="metrics">
              {job.metrics.map(([value, label]) => <li key={label}><strong>{value}</strong><span>{label}</span></li>)}
            </ul>
          )}
          <ul className="chips">
            {job.tags?.map(t => <li key={t}><Icon name={t} />{t}</li>)}
          </ul>
          <details open={full}>
            <summary>What I did</summary>
            <ul className="points">{job.points?.map(p => <li key={p}>{p}</li>)}</ul>
          </details>
        </li>
      ))}
    </ol>
  );
}
