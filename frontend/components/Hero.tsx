import Link from 'next/link';
import Icon from '@/components/Icon';

const TITLES = ['Full Stack Developer', 'AI App Builder', 'Mobile App Developer', 'Designer'];

type Props = {
  name: string;
  fullName: string;
  logo: string;
  cv: string;
  company: string;
  about: string;
  social: { name: string; url: string }[];
};

export default function Hero({ name, fullName, logo, cv, company, about, social }: Props) {
  return (
    <section className="hero wrap">
      <div className="intro">
        <p className="pill"><i aria-hidden="true" />Currently at<img src={`/img/${logo}.webp`} alt="" />{company}</p>
        <h1><small>{fullName.replace(name, '').trim()}</small>{name}</h1>
        <p className="titles">
          <span className="sr-only">{TITLES.join(', ')}</span>
          <span className="reel" aria-hidden="true">
            {[...TITLES, TITLES[0]].map((t, i) => <b key={i}>{t}</b>)}
          </span>
        </p>
        <p className="lead">{about}</p>
        <p className="actions">
          <Link className="btn outline" href="/portfolio">See my works <Icon name="open" /></Link>
          <a className="btn outline" href={cv} download>Download CV <Icon name="download" /></a>
        </p>
        <ul className="hero-social">
          {social.map(s => (
            <li key={s.name}><a href={s.url} target="_blank" rel="noopener" aria-label={s.name} title={s.name}><Icon name={s.name} /></a></li>
          ))}
        </ul>
      </div>
      <div className="portrait">
        <img src="/img/portrait-full.webp" alt={`Portrait of ${fullName}`} width={628} height={846} />
      </div>
    </section>
  );
}
