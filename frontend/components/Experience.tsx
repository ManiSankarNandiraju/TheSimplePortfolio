import type { Block } from '@/lib/content';

export default function Experience({ jobs, full }: { jobs: Block[]; full?: boolean }) {
  return (
    <ol className="timeline">
      {jobs.map(job => (
        <li key={job.company}>
          <p className="when">{job.facts?.[0]?.[1]}</p>
          <div>
            <div className="job-head">
              {job.logo && <img src={`/img/${job.logo}.webp`} alt="" />}
              <h3>{job.company}</h3>
            </div>
            <p className="role-name">{job.role}</p>
            {full && (
              <>
                {job.text.map(t => <p key={t}>{t}</p>)}
                <ul className="points">{job.points?.map(p => <li key={p}>{p}</li>)}</ul>
              </>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}
