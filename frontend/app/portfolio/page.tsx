import type { Metadata } from 'next';
import SkillsByMode from '@/components/SkillsByMode';
import WorkGrid from '@/components/WorkGrid';
import { getContent } from '@/lib/content';

export const metadata: Metadata = { title: 'Portfolio' };

export default async function Portfolio() {
  const { works, categories, levels, years } = await getContent();
  return (
    <>
      <div className="page-head wrap"><h1>My works</h1></div>
      <section className="wrap"><WorkGrid works={works} categories={categories} /></section>
      <section className="wrap">
        <h2>How my skills grew</h2>
        <SkillsByMode years={years} levels={levels} />
      </section>
    </>
  );
}
