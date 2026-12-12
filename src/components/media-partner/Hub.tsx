import Link from 'next/link';
import {ArrowUpRight} from 'lucide-react';
import {getPartners} from '@/sanity/lib/partners';
import {partnerEventStatus} from '@/lib/partner-policy.mjs';
import PartnerCards from './PartnerCards';
import {getLanguage} from '@/lib/i18n/server';
import {translate} from '@/lib/i18n/dictionary.mjs';
import styles from './Hub.module.css';
import {HubHeader,HubNav} from './PartnerHeader';
export async function HubHome(){
 const language=await getLanguage();const t=(s:string)=>translate(language,s);
 const rows=await getPartners();
 const events=rows.filter(row=>row.kind==='partnerEvent'&&partnerEventStatus(row)!=='Kegiatan selesai');
 const releases=rows.filter(row=>row.kind==='partnerRelease');
 return <main className={styles.main}>
  <HubHeader title="Ruang Kolaborasi" description="Berbagi kabar, membuka kesempatan, dan memperluas ruang untuk terus membawa #SemangatBerkarya."/>
  <div className={styles.wrap}>
   <HubNav active="/media-partner"/>
   <section className={styles.homeSection} aria-labelledby="partner-events">
    <div className={styles.sectionHeading}><h2 id="partner-events">{t('Info Lomba & Kegiatan')}</h2><Link className={styles.more} href="/media-partner/kegiatan">{t('Lihat Semua')} <ArrowUpRight size={16} aria-hidden="true"/></Link></div>
    <PartnerCards rows={events.slice(0,3)} headingLevel={3}/>
   </section>
   <section className={styles.homeSection} aria-labelledby="partner-releases">
    <div className={styles.sectionHeading}><h2 id="partner-releases">{t('Kabar Kolaborasi')}</h2><Link className={styles.more} href="/media-partner/rilis">{t('Lihat Semua')} <ArrowUpRight size={16} aria-hidden="true"/></Link></div>
    <PartnerCards rows={releases.slice(0,3)} headingLevel={3}/>
   </section>
  </div>
 </main>;
}
