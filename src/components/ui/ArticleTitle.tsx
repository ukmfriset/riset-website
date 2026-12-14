import styles from './ArticleLayout.module.css';
import {articleTitleTier} from '@/lib/article-title.mjs';

export default function ArticleTitle({title}:{title:string}) {
  return <h1 lang="id" className={styles.title} data-title-tier={articleTitleTier(title)}>{title}</h1>;
}
