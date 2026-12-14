import ArticleTitle from "@/components/ui/ArticleTitle";
import type {Metadata} from 'next';
import type {CSSProperties} from 'react';
import {getAccentColorByString} from '@/lib/accent-cycle';
import detailStyles from '@/components/ui/ArticleLayout.module.css';
import {PartnerDetailImage, PartnerShare} from './PartnerDetailInteractions';
import Link from 'next/link';
import Image from 'next/image';
import {notFound} from 'next/navigation';
import {ArrowLeft,ArrowUpRight} from 'lucide-react';
import {getPartner,getPartners} from '@/sanity/lib/partners';
import {getLanguage} from '@/lib/i18n/server';
import {translate} from '@/lib/i18n/dictionary.mjs';
import {formatIndonesianDate} from '@/lib/date-formatter';
import {canIndexPartner,partnerPath,partnerEventStatus,safePartnerUrl,type PartnerKind} from '@/lib/partner-policy.mjs';
import styles from './Hub.module.css';
import PartnerCards from './PartnerCards';
import {relatedPartners} from '@/lib/partner-navigation.mjs';
export async function partnerMetadata(kind:PartnerKind,slug:string):Promise<Metadata>{
 const row=await getPartner(kind,slug);if(!row)return {title:'Publikasi Mitra Tidak Ditemukan',robots:{index:false,follow:true}};
 const index=canIndexPartner(row),title=row.seoTitle||row.title,description=row.seoDescription||row.excerpt||row.body?.trim().slice(0,160)||row.title,canonical=partnerPath(kind,row.slug);
 return {title:`${title} | Media Partner UKM-F RISET`,description,alternates:{canonical},robots:{index,follow:true},openGraph:{title,description,type:'website',url:canonical,...(row.image?{images:[row.image]}:{})}};
}
export default async function PartnerDetail({kind,slug}:{kind:PartnerKind;slug:string}){
 const row=await getPartner(kind,slug);if(!row)notFound();
 const lang=await getLanguage();const t=(s:string)=>translate(lang,s);const date=(s:string|undefined)=>s?formatIndonesianDate(s,lang):'';
 const events=kind==='partnerEvent',status=partnerEventStatus(row),source=safePartnerUrl(row.sourceUrl),registration=safePartnerUrl(row.registrationUrl),active=events&&status!=='Kegiatan selesai'&&status!=='Pendaftaran ditutup';
 const category=events?row.category||'Kegiatan Lainnya':'Kabar Kolaborasi';
 const accent=getAccentColorByString(category);
 const related=relatedPartners(row,await getPartners());
 const back=events?'/media-partner/kegiatan':'/media-partner/rilis';
 return <main className={`${detailStyles.page} ${styles.detailPage}`} style={{'--detail-bg':accent.bg,'--detail-text':accent.text,'--detail-border':accent.border} as CSSProperties}>
  <header className={`${styles.detailHeader} ${detailStyles.hero}`}><div className={styles.detailHeaderInner}>
   <nav className={styles.detailBreadcrumb}><Link href={back}><ArrowLeft size={16} aria-hidden="true"/>{t(events?'Info Lomba & Kegiatan':'Kabar Kolaborasi')}</Link>{events&&<><span aria-hidden="true">/</span><span>{t(category)}</span></>}</nav>
   <span className={styles.detailBadge}>{t(category)}</span>
   <ArticleTitle title={row.title}/>
   <div className={styles.detailMeta}>{row.logo&&<Image src={row.logo} alt="" width={36} height={36} className={styles.logo}/>}<strong lang="id">{row.partner}</strong><span>· {date(row.publishedAt)}</span>{row.author&&<span lang="id">· {row.author}</span>}</div>
   {row.preview&&<p className={styles.notice}>{t('Data simulasi lokal — bukan publikasi nyata.')}</p>}
  </div></header>
  <section className={detailStyles.heroMedia}><PartnerDetailImage image={row.image} alt={row.imageAlt||row.title} preview={row.preview} events={events} category={category} label={t(category)}/></section>
  <div className={`${detailStyles.grid} ${styles.detailGrid}`}>
   <article className={detailStyles.article}>
    <p className={styles.notice}>{t('Informasi disediakan oleh organisasi mitra, bukan berita resmi UKM-F RISET.')}</p>
    {row.excerpt&&<p lang="id" className={styles.detailExcerpt}>{row.excerpt}</p>}
    {row.body&&<div lang="id" className={styles.body}>{row.body}</div>}
    {!events&&!!row.gallery?.length&&<section aria-label={t('Galeri Foto')}><h2>{t('Galeri Foto')}</h2><div className={styles.gallery}>{row.gallery.map(photo=><figure key={photo.key}><div className={styles.galleryImage}><Image src={photo.url} alt={photo.alt||photo.caption||row.title} fill unoptimized={row.preview===true} sizes="(max-width:560px) 90vw, 400px"/></div>{photo.caption&&<figcaption lang="id">{photo.caption}</figcaption>}</figure>)}</div></section>}
   </article>
   <aside className={detailStyles.sidebar}><div className={styles.detailSidebar}>
    <div className={styles.detailIdentity}>{row.logo&&<Image src={row.logo} alt="" width={56} height={56} className={styles.logo}/>}<strong lang="id">{row.partner}</strong></div>
    {events&&<><span className={styles.detailBadge}>{t(status)}</span><dl className={styles.facts}>{[[t('Deadline pendaftaran'),date(row.deadline)],[t('Tanggal pelaksanaan'),[date(row.eventDate),date(row.eventEnd)].filter(Boolean).join(' – ')],[t('Biaya pendaftaran'),row.fee],[t('Kontak panitia'),row.contact]].filter(([,v])=>v).map(([label,value])=><div key={label}><dt>{label}</dt><dd lang="id">{value}</dd></div>)}</dl></>}
    <div className={styles.actions}>{active&&registration&&<a className={styles.button} href={registration} target="_blank" rel="sponsored nofollow noopener noreferrer">{t(status==='Cek informasi pendaftaran'?'Cek informasi pendaftaran':'Daftar Sekarang')} <ArrowUpRight size={16}/></a>}{source&&<a className={styles.button} href={source} target="_blank" rel="sponsored nofollow noopener noreferrer">{row.sourceName||t('Sumber resmi')} <ArrowUpRight size={16}/></a>}</div>
    {!source&&row.sourceName&&<p className={styles.meta}>{t('Sumber resmi')}: <span lang="id">{row.sourceName}</span></p>}
    <PartnerShare title={row.title}/>
   </div></aside>
  </div>
  <section className={styles.relatedSection} aria-label={t(events?'Lomba & Kegiatan Serupa':'Kabar Kolaborasi Terkait')}>
   {!!related.length&&<><h2>{t(events?'Lomba & Kegiatan Serupa':'Kabar Kolaborasi Terkait')}</h2><PartnerCards rows={related} headingLevel={3}/></>}
   <div className={styles.relatedBack}><Link href={back} className={styles.button}><ArrowLeft size={18} aria-hidden="true"/>{t(events?'Kembali ke Info Lomba & Kegiatan':'Kembali ke Kabar Kolaborasi')}</Link></div>
  </section>
 </main>;
}
