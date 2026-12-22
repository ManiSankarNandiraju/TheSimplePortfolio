import Link from 'next/link';
import Services from '@/components/Services';
import WorkGrid from '@/components/WorkGrid';
import { getContent } from '@/lib/content';

export default async function Home() {
  const { profile, services, works, categories } = await getContent();
  return (
    <>
      <section className="hero wrap">
        <div>
          <p className="eyebrow">Hi, I&apos;m</p>
          <h1>{profile.name}</h1>
          <p className="role">{profile.role}</p>
          <p className="actions">
            <Link className="btn" href="/contact">Hire me</Link>
            <a className="btn ghost" href={profile.cv} target="_blank" rel="noopener">Get CV</a>
          </p>
        </div>
        <img src="/img/portrait.webp" alt={`Portrait of ${profile.fullName}`} width={917} height={933} />
      </section>
      <section className="wrap">
        <h2>What I offer</h2>
        <Services services={services} />
      </section>
      <section className="wrap" id="portfolio">
        <h2>My works</h2>
        <WorkGrid works={works} categories={categories} />
      </section>
    </>
  );
}
