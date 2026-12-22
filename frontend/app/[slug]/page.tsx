import type { Metadata } from 'next';
import Link from 'next/link';
import Experience from '@/components/Experience';
import Slider from '@/components/Slider';
import { type Block, getContent } from '@/lib/content';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

async function find(slug: string) {
  const { categories, details } = await getContent();
  return details[categories.find(c => c.href === `/${slug}`)!.id];
}

export async function generateStaticParams() {
  const { categories } = await getContent();
  return categories.filter(c => c.href).map(c => ({ slug: c.href!.slice(1) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: (await find((await params).slug)).title };
}

function Media({ block }: { block: Block }) {
  if (block.image) return <img className="logo-art" src={`/img/work/${block.image}.webp`} alt="" />;
  if (block.embed) {
    return (
      <div className={block.tall ? 'embed tall' : 'embed'}>
        <iframe src={block.embed} title={block.title} loading="lazy" allowFullScreen />
      </div>
    );
  }
  if (block.slides) {
    const [name, count] = block.slides;
    return <Slider title={block.title} images={Array.from({ length: Number(count) }, (_, i) => `slides/${name}-${i + 1}`)} />;
  }
  if (block.gallery) {
    return (
      <div className="gallery">
        {block.gallery.map((name, i) => <img key={name} src={`/img/${name}.webp`} alt={`${block.title} ${i + 1}`} loading="lazy" />)}
      </div>
    );
  }
  return <div className="no-media" />;
}

export default async function Detail({ params }: Props) {
  const { slug } = await params;
  const detail = await find(slug);
  if (slug === 'fullstack-details') {
    return (
      <>
        <div className="page-head wrap"><h1>{detail.title}</h1></div>
        <section className="wrap"><Experience jobs={detail.blocks} full /></section>
        <p className="wrap back"><Link href="/portfolio">&#8592; All work</Link></p>
      </>
    );
  }
  return (
    <>
      <div className="page-head wrap"><h1>{detail.title}</h1></div>
      {detail.blocks.map(block => (
        <section key={block.title} className={block.gallery ? 'wrap detail wide' : 'wrap detail'}>
          <Media block={block} />
          <div>
            <h2>{block.title}</h2>
            {block.text.map(p => <p key={p}>{p}</p>)}
            {block.points && <ul className="points">{block.points.map(p => <li key={p}>{p}</li>)}</ul>}
            {block.facts && (
              <dl>{block.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            )}
            {block.link && <p><a className="btn ghost" href={block.link[1]} target="_blank" rel="noopener">{block.link[0]}</a></p>}
          </div>
        </section>
      ))}
      <p className="wrap back"><Link href="/portfolio">&#8592; All work</Link></p>
    </>
  );
}
