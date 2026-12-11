import Link from 'next/link';
import {CalendarDays,Newspaper,Handshake,ArrowUpRight} from 'lucide-react';
import {getPartners} from '@/sanity/lib/partners';
import {partnerEventStatus} from '@/lib/partner-policy.mjs';
import PartnerCards from './PartnerCards';
import {getLanguage} from '@/lib/i18n/server';
import {translate} from '@/lib/i18n/dictionary.mjs';
import styles from './Hub.module.css';
export async function HubNav({active}:{active:string}){
 const language=await getLanguage();const t=(s:string)=>translate(language,s);
 const items=[{path:'/media-partner/kegiatan',label:'Info Lomba & Kegiatan',Icon:CalendarDays},{path:'/media-partner/rilis',label:'Rilis Berita Mitra',Icon:Newspaper},{path:'/media-partner/kerjasama',label:'Pengajuan Kerja Sama',Icon:Handshake}];
 return <nav className={styles.tabs} aria-label="Media Partner">{items.map(({path,label,Icon})=><Link key={path} href={path} aria-current={active===path?'page':undefined}><Icon size={20} aria-hidden="true"/>{t(label)}</Link>)}</nav>;
}
export async function HubHeader({title,description}:{title:string;description?:string}){
 const language=await getLanguage();const t=(s:string)=>translate(language,s);
 return <header className={styles.header}><Link href="/media-partner" className={styles.eyebrow}>MEDIA PARTNER</Link><h1>{t(title)}</h1>{description&&<p>{t(description)}</p>}</header>;
}
export async function HubHome(){
 const language=await getLanguage();const t=(s:string)=>translate(language,s);
 const rows=await getPartners();
 const events=rows.filter(row=>row.kind==='partnerEvent'&&partnerEventStatus(row)!=='Kegiatan selesai');
 const releases=rows.filter(row=>row.kind==='partnerRelease');
 return <main className={styles.main}>
  <HubHeader title="Ruang Kolaborasi" description="Temukan peluang dan tumbuh bersama mitra kami."/>
  <div className={styles.wrap}>
   <HubNav active="/media-partner"/>
   <section className={styles.homeSection} aria-labelledby="partner-events">
    <div className={styles.sectionHeading}><h2 id="partner-events">{t('Info Lomba & Kegiatan')}</h2><Link className={styles.more} href="/media-partner/kegiatan">{t('Lihat Semua')} <ArrowUpRight size={16} aria-hidden="true"/></Link></div>
    <PartnerCards rows={events.slice(0,3)} headingLevel={3}/>
   </section>
   <section className={styles.homeSection} aria-labelledby="partner-releases">
    <div className={styles.sectionHeading}><h2 id="partner-releases">{t('Rilis Berita Mitra')}</h2><Link className={styles.more} href="/media-partner/rilis">{t('Lihat Semua')} <ArrowUpRight size={16} aria-hidden="true"/></Link></div>
    <PartnerCards rows={releases.slice(0,3)} headingLevel={3}/>
   </section>
  </div>
 </main>;
}
