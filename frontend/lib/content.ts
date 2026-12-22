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
};
export type Category = { id: string; label: string; href: string | null };
export type Content = Omit<typeof data, 'works' | 'details' | 'categories' | 'skills'> & {
  works: Work[];
  details: Record<string, { title: string; blocks: Block[] }>;
  categories: Category[];
  skills: { group: string; items: string[] }[];
};

// Read at build time only. When the backend exists, fetch from it here;
// no page needs to change.
export async function getContent(): Promise<Content> {
  const pageFor = (href: string | null) => href && `/${href.replace('.html', '')}`;
  return {
    ...data,
    works: data.works,
    details: data.details,
    categories: data.categories.map(([id, label, href]) => ({ id: id as string, label: label as string, href: pageFor(href) })),
    skills: data.skills.map(([group, items]) => ({ group: group as string, items: items as string[] })),
  };
}
