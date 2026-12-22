type Level = { name: string; history: number[] };

// Small multiples: one single-series column chart per skill, all on the same 0-100 scale.
export default function YearGraphs({ years, levels }: { years: number[]; levels: Level[] }) {
  return (
    <>
      <p className="hint">Self-rated level out of 100, {years[0]} to {years[years.length - 1]}. Hover or tap a column for its value.</p>
      <ul className="graphs">
        {levels.map(l => (
          <li key={l.name}>
            <h3>{l.name}</h3>
            <div className="columns">
              {l.history.map((v, i) => (
                <div key={years[i]} className="column" tabIndex={0} aria-label={`${l.name}, ${years[i]}: ${v}`}>
                  <div className="plot">
                    <span className="value" style={{ bottom: `${v}%` }}>{v}</span>
                    <i style={{ height: `${v}%` }} />
                  </div>
                  <small>{years[i]}</small>
                </div>
              ))}
            </div>
          </li>
        ))}
      </ul>
      <details>
        <summary>View as table</summary>
        <div className="table-scroll">
          <table>
            <thead><tr><th>Skill</th>{years.map(y => <th key={y}>{y}</th>)}</tr></thead>
            <tbody>{levels.map(l => <tr key={l.name}><th>{l.name}</th>{l.history.map((v, i) => <td key={years[i]}>{v}</td>)}</tr>)}</tbody>
          </table>
        </div>
      </details>
    </>
  );
}
