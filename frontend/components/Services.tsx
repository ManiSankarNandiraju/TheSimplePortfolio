export default function Services({ services }: { services: { title: string; text: string }[] }) {
  return (
    <ul className="services">
      {services.map((s, i) => (
        <li key={s.title} className="card">
          <b className="num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</b>
          <h3>{s.title}</h3>
          <p>{s.text}</p>
        </li>
      ))}
    </ul>
  );
}
