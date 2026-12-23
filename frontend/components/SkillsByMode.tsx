'use client';

import SkillGraph from './SkillGraph';
import { inMode } from '@/lib/audience';
import { useMode } from '@/lib/useMode';

export default function SkillsByMode({ years, levels }: { years: number[]; levels: { name: string; history: number[] }[] }) {
  const mode = useMode();
  // The key starts the graph afresh when the list of skills changes.
  return <SkillGraph key={mode} years={years} levels={levels.filter(l => inMode(l.name, mode))} />;
}
