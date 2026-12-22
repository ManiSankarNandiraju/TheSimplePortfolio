export default function Services({ services }: { services: { title: string; text: string }[] }) {
  return (
    <ul className="services">
      {services.map((s, i) => (
        <li key={s.title} className="card">
          <img src={`/img/service-${i + 1}.png`} alt="" width={48} height={48} />
          <h3>{s.title}</h3>
          <p>{s.text}</p>
        </li>
      ))}
    </ul>
  );
}
