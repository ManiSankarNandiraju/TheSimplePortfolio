import type { Metadata } from 'next';
import SkillsByMode from '@/components/SkillsByMode';
import WorkGrid from '@/components/WorkGrid';
import { getContent } from '@/lib/content';

export const metadata: Metadata = { title: 'Works' };

export default async function Works() {
  const { works, categories, levels, years } = await getContent();
  return (
    <>
      <div className="page-head with-art wrap"><h1>My works</h1><i className="art art-lion" aria-hidden="true" /></div>
      <section className="wrap"><WorkGrid works={works} categories={categories} /></section>
      <section className="wrap">
        <h2>How my skills grew</h2>
        <SkillsByMode years={years} levels={levels} />
      </section>
    </>
  );
}
