export default function SkillBars({ levels }: { levels: { name: string; percent: number }[] }) {
  return (
    <ul className="bars">
      {levels.map(l => (
        <li key={l.name}>
          <span>{l.name}</span><span>{l.percent}%</span>
          <div className="bar" aria-hidden="true"><i style={{ width: `${l.percent}%` }} /></div>
        </li>
      ))}
    </ul>
  );
}
