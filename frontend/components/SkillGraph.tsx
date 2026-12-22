'use client';

import { useRef, useState } from 'react';
import Icon from '@/components/Icon';

type Level = { name: string; history: number[] };

const W = 720, H = 340, PAD = 44, TOP = 48, BASE = 292;

// One line graph, 0-100; the sliding row above it picks the skill.
export default function SkillGraph({ years, levels }: { years: number[]; levels: Level[] }) {
  const [index, setIndex] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const skill = levels[index];

  const x = (i: number) => PAD + (i * (W - PAD * 2)) / (years.length - 1);
  const y = (v: number) => BASE - (v / 100) * (BASE - TOP);
  const line = skill.history.map((v, i) => `${i ? 'L' : 'M'}${x(i)} ${y(v)}`).join(' ');

  const pick = (i: number) => {
    const next = (i + levels.length) % levels.length;
    setIndex(next);
    const row = track.current;
    const item = row?.children[next] as HTMLElement | undefined;
    if (row && item) row.scrollTo({ left: item.offsetLeft - (row.clientWidth - item.clientWidth) / 2 });
  };

  return (
    <div className="skill-graph">
      <div className="picker">
        <button type="button" className="arrow" aria-label="Previous skill" onClick={() => pick(index - 1)}>&#8592;</button>
        <div className="picker-track" ref={track}>
          {levels.map((l, i) => (
            <button key={l.name} type="button" aria-pressed={i === index} onClick={() => pick(i)}>
              <Icon name={l.name} />
              <span>{l.name}</span>
            </button>
          ))}
        </div>
        <button type="button" className="arrow" aria-label="Next skill" onClick={() => pick(index + 1)}>&#8594;</button>
      </div>
      <p className="hint" aria-live="polite">{skill.name}: self-rated level out of 100, {years[0]} to {years[years.length - 1]}.</p>
      <svg viewBox={`0 0 ${W} ${H}`} role="group" aria-label={`${skill.name} by year`}>
        {[0, 50, 100].map(v => <path key={v} className="grid" d={`M${PAD} ${y(v)}H${W - PAD}`} />)}
        <path className="area" d={`${line} L${x(years.length - 1)} ${BASE} L${x(0)} ${BASE} Z`} />
        <path key={skill.name} className="line" d={line} pathLength={1} />
        {skill.history.map((v, i) => (
          <g key={years[i]} className="point">
            <circle cx={x(i)} cy={y(v)} r={6} />
            <text className="value" x={x(i)} y={y(v) - 18}>{v}</text>
            <text className="year" x={x(i)} y={H - 12}>{years[i]}</text>
          </g>
        ))}
      </svg>
      <details className="table-view">
        <summary>View all skills as a table</summary>
        <div className="table-scroll">
          <table>
            <thead><tr><th>Skill</th>{years.map(n => <th key={n}>{n}</th>)}</tr></thead>
            <tbody>{levels.map(l => <tr key={l.name}><th>{l.name}</th>{l.history.map((v, i) => <td key={years[i]}>{v}</td>)}</tr>)}</tbody>
          </table>
        </div>
      </details>
    </div>
  );
}
