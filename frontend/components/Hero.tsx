import Link from 'next/link';
import { Noto_Sans_Telugu } from 'next/font/google';
import Icon from '@/components/Icon';
import { socialOnly } from '@/lib/audience';

const telugu = Noto_Sans_Telugu({ weight: '600', subsets: ['telugu'] });

const TITLES = {
  professional: ['Full Stack Developer', 'AI App Builder', 'Mobile App Developer', 'Backend Developer'],
  personal: ['Designer', 'Film Maker', 'Poet', 'IOT Tinkerer'],
};

type Props = {
  name: string;
  fullName: string;
  logo: string;
  cv: string;
  company: string;
  about: string;
  personalAbout: string;
  social: { name: string; url: string }[];
};

export default function Hero({ name, fullName, logo, cv, company, about, personalAbout, social }: Props) {
  return (
    <section className="hero wrap">
      <div className="intro">
        <p className="pill" data-only="professional"><i aria-hidden="true" />Currently at<img src={`/img/${logo}.webp`} alt="" />{company}</p>
        <h1><small>
            {/* The surname is written in Telugu in Personal mode (see .surname-te in globals.css) */}
            <span className="surname-en">{fullName.replace(name, '').trim()}</span>
            <span className={`surname-te ${telugu.className}`} lang="te">నందిరాజు</span>
          </small>{name}</h1>
        {(['professional', 'personal'] as const).map(mode => (
          <p key={mode} className="titles" data-only={mode}>
            <span className="sr-only">{TITLES[mode].join(', ')}</span>
            <span className="reel" aria-hidden="true">
              {[...TITLES[mode], TITLES[mode][0]].map((t, i) => <b key={i}>{t}</b>)}
            </span>
          </p>
        ))}
        <p className="lead" data-only="professional">{about}</p>
        <p className="lead" data-only="personal">{personalAbout}</p>
        <p className="actions">
          <Link className="btn outline" href="/portfolio">See my works <Icon name="open" /></Link>
          <a className="btn solid" href={cv} download data-only="professional">Download CV <Icon name="download" /></a>
        </p>
        <ul className="hero-social">
          {social.map(s => (
            <li key={s.name} data-only={socialOnly(s.name)}><a href={s.url} target="_blank" rel="noopener" aria-label={s.name} title={s.name}><Icon name={s.name} brand /></a></li>
          ))}
        </ul>
      </div>
      <div className="portrait">
        <img src="/img/portrait-full.webp" alt={`Portrait of ${fullName}`} width={628} height={846} />
        <i aria-hidden="true" />
      </div>
    </section>
  );
}
