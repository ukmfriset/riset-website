import NewsCard from '@/components/ui/NewsCard';
import {getLanguage} from '@/lib/i18n/server';
import {translate} from '@/lib/i18n/dictionary.mjs';
import {partnerPath,partnerEventStatus,type PartnerRow} from '@/lib/partner-policy.mjs';
import styles from './Hub.module.css';
export default async function PartnerCards({rows,headingLevel=2}:{rows:PartnerRow[];headingLevel?:2|3}){
 const language=await getLanguage();const t=(s:string)=>translate(language,s);
 if(!rows.length)return <p className={styles.empty}>{t('Belum ada publikasi kolaborasi yang tersedia.')}</p>;
 return <div className={styles.grid}>{rows.map((row,index)=><NewsCard key={partnerPath(row.kind,row.slug)} variant="partner" headingLevel={headingLevel} index={index} delay="0s" isVisible={true} item={{title:row.title,date:row.publishedAt,author:row.partner,category:row.kind==='partnerEvent'?row.category||'Kegiatan Lainnya':'Kabar Kolaborasi',image:row.image,imageAlt:row.imageAlt,excerpt:row.excerpt,content:row.body,link:partnerPath(row.kind,row.slug),poster:row.kind==='partnerEvent',preview:row.preview,partnerStatus:row.kind==='partnerEvent'?partnerEventStatus(row):undefined,partnerDeadline:row.kind==='partnerEvent'?row.deadline:undefined}}/>)}</div>;
}
