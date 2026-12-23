import Icon from '@/components/Icon';
import { serviceMode } from '@/lib/audience';

export default function Services({ services }: { services: { title: string; text: string }[] }) {
  return (
    <ul className="services">
      {services.map(s => (
        <li key={s.title} data-only={serviceMode(s.title)}>
          <Icon name={s.title} />
          <h3>{s.title}</h3>
          <p>{s.text}</p>
        </li>
      ))}
    </ul>
  );
}
