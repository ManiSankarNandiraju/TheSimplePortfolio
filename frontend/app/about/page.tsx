import type { Metadata } from 'next';
import CvQr from '@/components/CvQr';
import { getContent } from '@/lib/content';

export const metadata: Metadata = { title: 'About' };

export default async function About() {
  const { profile } = await getContent();
  return (
    <>
      <div className="page-head wrap"><h1>About me</h1></div>
      <section className="wrap detail">
        <img className="about-photo" src="/img/about.webp" alt={`${profile.fullName} by the water`} width={694} height={631} />
        <div>
          <h2>Let&apos;s introduce myself</h2>
          {profile.about.map(p => <p key={p}>{p}</p>)}
          <CvQr file={profile.cv} />
        </div>
      </section>
    </>
  );
}
