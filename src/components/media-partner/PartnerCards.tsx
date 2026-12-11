import Link from 'next/link';
import type {CSSProperties} from 'react';
import {getAccentColor,getAccentColorByString} from '@/lib/accent-cycle';
import Image from 'next/image';
import {ArrowUpRight} from 'lucide-react';
import {getLanguage} from '@/lib/i18n/server';
import {translate} from '@/lib/i18n/dictionary.mjs';
import {formatIndonesianDate} from '@/lib/date-formatter';
import {partnerPath,partnerEventStatus,type PartnerRow} from '@/lib/partner-policy.mjs';
import styles from './Hub.module.css';
import PartnerThumbnail from './PartnerThumbnail';
export default async function PartnerCards({rows,headingLevel=2}:{rows:PartnerRow[];headingLevel?:2|3}){
 const language=await getLanguage();const t=(s:string)=>translate(language,s);
 const Heading=headingLevel===3?'h3':'h2';
 if(!rows.length)return <p className={styles.empty}>{t('Belum ada publikasi mitra yang tersedia.')}</p>;
 return <div className={styles.grid}>{rows.map((row,index)=>{const accent=getAccentColor(index,1);const categoryAccent=getAccentColorByString(row.kind==='partnerEvent'?row.category||'Kegiatan Lainnya':'Rilis Berita Mitra');return <Link key={partnerPath(row.kind,row.slug)} href={partnerPath(row.kind,row.slug)} className={styles.card} style={{'--partner-accent-bg':accent.bg,'--partner-accent-border':accent.border,'--partner-accent-text':accent.text,'--partner-category-bg':categoryAccent.bg,'--partner-category-text':categoryAccent.text} as CSSProperties}>
 <PartnerThumbnail image={row.image} alt={row.imageAlt||row.title} preview={row.preview} release={row.kind==='partnerRelease'} category={row.category||'Kegiatan Lainnya'} categoryLabel={t(row.kind==='partnerEvent'?row.category||'Kegiatan Lainnya':'Rilis Berita Mitra')} dateLabel={formatIndonesianDate(row.publishedAt,language)} newLabel={t('BARU')} href={partnerPath(row.kind,row.slug)}/>
 <span className={styles.meta}>{row.logo&&<Image src={row.logo} alt="" width={25} height={25} className={styles.logo}/>}<span lang="id">{row.partner}</span></span>
 <Heading lang="id">{row.title}</Heading><p lang="id">{row.excerpt}</p>
 {row.kind==='partnerEvent'&&<><span className={styles.tag}>{t(partnerEventStatus(row))}</span>{row.deadline&&<span className={styles.meta}>{t('Deadline pendaftaran')}: {formatIndonesianDate(row.deadline,language)}</span>}</>}
 <span className={styles.more}>{t('Lihat Detail')} <ArrowUpRight size={16} aria-hidden="true"/></span>
 </Link>})}</div>;
}
