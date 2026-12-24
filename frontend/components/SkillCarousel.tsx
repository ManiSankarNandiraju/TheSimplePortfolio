import Icon from '@/components/Icon';

// Endless strip: the list is rendered twice and slides by exactly one copy.
export default function SkillCarousel({ skills }: { skills: string[] }) {
  return (
    <div className="carousel" role="region" aria-label="Skills">
      {/* Time grows with the number of items, so every strip moves at the same speed */}
      <div className="belt" style={{ animationDuration: `${(skills.length * 5) / 3}s` }}>
        {[0, 1].map(copy => (
          <ul key={copy} aria-hidden={copy === 1}>
            {skills.map(s => <li key={s}><Icon name={s} brand /><span>{s}</span></li>)}
          </ul>
        ))}
      </div>
    </div>
  );
}
