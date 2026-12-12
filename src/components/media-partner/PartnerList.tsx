import Link from 'next/link';
import {ArrowLeft,ArrowRight} from 'lucide-react';
import {partnerPageNumbers} from '@/lib/partner-navigation.mjs';
import {getLanguage} from '@/lib/i18n/server';
import {translate} from '@/lib/i18n/dictionary.mjs';
import {getPartners} from '@/sanity/lib/partners';
import {partnerCategories,partnerEventStatus,type PartnerKind} from '@/lib/partner-policy.mjs';
import {parseList,pageBounds,type ListParams} from '@/lib/list-utils.mjs';
import {HubHeader,HubNav} from './PartnerHeader';
import PartnerCards from './PartnerCards';
import PartnerFilter from './PartnerFilter';
import styles from './Hub.module.css';
export default async function PartnerList({kind,params}:{kind:PartnerKind;params:ListParams}){
 const lang=await getLanguage();const t=(s:string)=>translate(lang,s);
 const events=kind==='partnerEvent',title=events?'Info Lomba & Kegiatan':'Kabar Kolaborasi',path=events?'/media-partner/kegiatan':'/media-partner/rilis';
 const {q,page,size}=parseList(params);const first=(s:string|string[]|undefined)=>Array.isArray(s)?s[0]:s;
 const category=first(params.category)||'',archive=first(params.archive)==='1';
 const all=(await getPartners()).filter(r=>r.kind===kind);
 const rows=all.filter(r=>(!q||[r.title,r.partner,r.excerpt,r.body,r.category].join(' ').toLowerCase().includes(q.toLowerCase()))&&(!events||((!category||r.category===category)&&(archive===(partnerEventStatus(r)==='Kegiatan selesai')))));
 const bounds=pageBounds(page,rows.length,size);
 const visible=rows.slice(bounds.start,bounds.end);
 const url=(p:number)=>{const s=new URLSearchParams();if(q)s.set('q',q);if(category)s.set('category',category);if(archive)s.set('archive','1');if(p>1)s.set('page',String(p));return path+(s.size?'?'+s.toString():'');};
 return <main className={styles.main}><HubHeader title={title} description={events?'Jelajahi berbagai kesempatan untuk mengasah potensi, menambah pengalaman, dan melangkah lebih jauh dalam berkarya.':'Ragam cerita, inspirasi, dan langkah nyata dari para rekan berkarya dalam menyebarkan semangat perubahan.'}/><div className={styles.wrap}><HubNav active={path}/><form action={path} className={styles.form} role="search"><label>{t('Cari')}<input type="search" name="q" maxLength={120} defaultValue={q} placeholder={t('Cari publikasi kolaborasi...')}/></label>{events&&<><PartnerFilter key={`category:${category}`} name="category" label={t('Kategori')} initialValue={category} options={[{value:'',label:t('Semua')},...partnerCategories.map(c=>({value:c,label:t(c)}))]}/><PartnerFilter key={`archive:${archive}`} name="archive" label={t('Status kegiatan')} initialValue={archive?'1':'0'} options={[{value:'0',label:t('Kegiatan aktif')},{value:'1',label:t('Arsip kegiatan')}]}/></>}<button type="submit" className={styles.submit}>{t('Cari')}</button></form><PartnerCards rows={visible}/>{bounds.pages>1&&<nav className={styles.pager} aria-label={t('Navigasi halaman')}>
 {bounds.page>1?<Link href={url(bounds.page-1)} aria-label={t('Halaman sebelumnya')}><ArrowLeft size={18} aria-hidden="true"/></Link>:<span className={styles.pagerDisabled} aria-disabled="true"><ArrowLeft size={18} aria-hidden="true"/></span>}
 {partnerPageNumbers(bounds.page,bounds.pages).map((n,i)=>n==='...'?<span key={`gap-${i}`} className={styles.pagerGap}>…</span>:<Link key={n} href={url(n)} aria-label={`${t('Halaman')} ${n}`} aria-current={n===bounds.page?'page':undefined}>{n}</Link>)}
 {bounds.page<bounds.pages?<Link href={url(bounds.page+1)} aria-label={t('Halaman berikutnya')}><ArrowRight size={18} aria-hidden="true"/></Link>:<span className={styles.pagerDisabled} aria-disabled="true"><ArrowRight size={18} aria-hidden="true"/></span>}
 </nav>}</div><section className={styles.listSummary}><div className={styles.summaryInner}><div><h2>{t(events?'Total Lomba & Kegiatan':'Total Kabar Kolaborasi')}</h2><p>{t('Menampilkan')} <strong>{visible.length}</strong> {t('dari')} <strong>{rows.length}</strong> {t('publikasi kolaborasi')}</p></div><div className={styles.summaryBadges}><span>{t('Halaman')} {bounds.page} / {bounds.pages}</span><span>{t('Total keseluruhan')}: {all.length}</span></div></div></section></main>;
}
