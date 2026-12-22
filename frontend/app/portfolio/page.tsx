import type { Metadata } from 'next';
import SkillGraph from '@/components/SkillGraph';
import WorkGrid from '@/components/WorkGrid';
import { getContent } from '@/lib/content';

export const metadata: Metadata = { title: 'Portfolio' };

export default async function Portfolio() {
  const { works, categories, levels, years } = await getContent();
  return (
    <>
      <div className="page-head wrap"><h1>My works</h1></div>
      <section className="wrap">
        <h2>How my skills grew</h2>
        <SkillGraph years={years} levels={levels} />
      </section>
      <section className="wrap"><WorkGrid works={works} categories={categories} /></section>
    </>
  );
}
