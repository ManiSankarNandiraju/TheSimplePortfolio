import data from '@/content/content.json';

export type Work = { title: string; cat: string; img?: string; text?: string };
export type Block = {
  title: string;
  text: string[];
  points?: string[];
  facts?: string[][];
  link?: string[];
  image?: string;
  embed?: string;
  tall?: boolean;
  gallery?: string[];
  slides?: (string | number)[];
  role?: string;
  company?: string;
  icon?: string;
  tags?: string[];
  metrics?: string[][];
  logo?: string;
  story?: { heading: string; points: string[] }[];
};
export type Category = { id: string; label: string; href: string | null };
export type Content = Omit<typeof data, 'works' | 'details' | 'categories' | 'skills' | 'stats' | 'levels'> & {
  works: Work[];
  details: Record<string, { title: string; blocks: Block[] }>;
  categories: Category[];
  skills: { group: string; items: string[] }[];
  stats: { value: string; label: string }[];
  levels: { name: string; percent: number; history: number[] }[];
};

// Read at build time only. When the backend exists, fetch from it here;
// no page needs to change.
export async function getContent(): Promise<Content> {
  const pageFor = (href: string | null) => href && `/${href.replace('.html', '')}`;
  return {
    ...data,
    works: data.works,
    stats: data.stats.map(([value, label]) => ({ value, label })),
    levels: data.levels.map(([name, percent, history]) => ({ name: name as string, percent: percent as number, history: history as number[] })),
    details: data.details,
    categories: data.categories.map(([id, label, href]) => ({ id: id as string, label: label as string, href: pageFor(href) })),
    skills: data.skills.map(([group, items]) => ({ group: group as string, items: items as string[] })),
  };
}

// The anchor of an organisation's section on the Works page
export const workId = (company: string) => `work-${company.toLowerCase().replace(/[^a-z]+/g, '-')}`;
