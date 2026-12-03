
import {T} from "@/components/layout/LanguageProvider";
import type { ContentCard } from '@/sanity/lib/content';
import NewsCard from './NewsCard';
import KaryaCard from './KaryaCard';
import styles from './ContentDiscovery.module.css';

export default function RelatedContent({ items }: { items: ContentCard[] }) {
  if (!items.length) return null;
  return (
    <section aria-labelledby="related-heading" className={styles.related}>
      <p className={styles.eyebrow}><T text={"Eksplorasi lebih lanjut"} /></p>
      <h2 id="related-heading" className={styles.heading}><T text={"Bacaan Terkait"} /></h2>
      <div className={styles.rule} aria-hidden="true" />
      <div className={styles.grid}>
        {items.map((item, index) => {
          const card = { ...item, excerpt: item.excerpt || item.content.slice(0, 160) };
          return item.kind === 'news'
            ? <NewsCard key={item.link} item={card} index={index} delay="0s" isVisible />
            : <KaryaCard key={item.link} item={card} index={index} delay="0s" isVisible />;
        })}
      </div>
    </section>
  );
}
