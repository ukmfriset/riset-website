import {getPartners} from "@/sanity/lib/partners";
import PartnerCards from "@/components/media-partner/PartnerCards";

import {getLanguage} from "@/lib/i18n/server";
import {translate} from "@/lib/i18n/dictionary.mjs";
import Link from 'next/link';
import Image from 'next/image';
import { listContent } from '@/sanity/lib/content';
import { listUrl, parseList, type ListParams } from '@/lib/list-utils.mjs';
import { formatIndonesianDate } from '@/lib/date-formatter';
import styles from '@/components/ui/ContentDiscovery.module.css';

const metadata = { title: 'Pencarian | UKM-F Riset', robots: { index: false, follow: true } };

export default async function Page({ searchParams }: { searchParams: Promise<ListParams> }) {
  const language=await getLanguage(); const t=(text:string)=>translate(language,text);

  const params = await searchParams;
  const q = parseList(params).q;
  const data = q ? await listContent('all', params) : null;
  const partnerResults=q?(await getPartners().catch(error=>{console.error('Partner search unavailable',error);return [];})).filter(r=>[r.title,r.partner,r.excerpt,r.category].join(' ').toLowerCase().includes(q.toLowerCase())):[];
  return (
    <main className={styles.search} style={{paddingTop: "clamp(40px, 4vw, 64px)"}}>
      <section className={styles.wrap} aria-labelledby="search-heading">
        <p className={styles.eyebrow}>{t("Eksplorasi UKM-F RISET")}</p>
        <h1 id="search-heading" className={styles.heading}>{t("Cari Konten")}</h1>
        <div className={styles.rule} aria-hidden="true" />
        <p className={styles.subtitle}>{t("Temukan berita, artikel, essay, cerpen, dan puisi dalam satu pencarian.")}</p>
        <form action="/cari" className={styles.form} role="search">
          <label className={styles.field}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m16 16 5 5"/></svg>
            <input aria-label={t("Cari berita dan karya")} name="q" type="search" defaultValue={q} maxLength={120} required placeholder={t("Cari berita dan karya...")} />
          </label>
          <button type="submit">{t("Cari")}{" "} <span aria-hidden="true">→</span></button>
        </form>
        {data ? <>
          <p role="status"><strong>{data.total}</strong> {t("hasil ditemukan untuk “")}{q}”</p>
          {data.items.length ? <div className={styles.results}>
            {data.items.map(item => <Link key={item.link} href={item.link} className={styles.result}>
              <div className={styles.thumb}>
                {item.image ? <Image src={item.image} alt={item.imageAlt || item.title} fill sizes="(max-width: 560px) 92px, 200px" /> : <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M4 4h7a3 3 0 0 1 3 3v14a3 3 0 0 0-3-3H4zM14 7a3 3 0 0 1 3-3h3v14h-3a3 3 0 0 0-3 3"/></svg>}
              </div>
              <div>
                <span className={styles.badge}>{t(item.category)}</span>
                <h2 lang="id">{item.title}</h2>
                {(item.excerpt || item.content) && <p lang="id">{item.excerpt || item.content.slice(0, 160)}</p>}
                <div className={styles.meta}><span>{item.author}</span>{item.date && <span>{formatIndonesianDate(item.date,language)}</span>}</div>
              </div>
              <span className={styles.arrow} aria-hidden="true">↗</span>
            </Link>)}
          </div> : <div className={styles.empty}><strong>{t(partnerResults.length ? "Tidak ada berita atau karya RISET yang cocok." : "Tidak ada konten yang ditemukan.")}</strong><p>{t("Coba kata kunci lain atau gunakan judul yang lebih singkat.")}</p></div>}
          {data.pages > 1 && <nav aria-label={t("Halaman hasil pencarian")} className={styles.pager}>
            {data.page > 1 && <Link href={listUrl('/cari', q, data.page - 1)}>{t("← Sebelumnya")}</Link>}
            <span>{t("Halaman")}{" "} {data.page} / {data.pages}</span>
            {data.page < data.pages && <Link href={listUrl('/cari', q, data.page + 1)}>{t("Berikutnya →")}</Link>}
          </nav>}
        </> : <div className={styles.empty}>{t("Masukkan kata kunci untuk mulai menjelajahi konten.")}</div>}
        {q && partnerResults.length>0 && <section style={{marginTop:40}}><h2 className={styles.heading}>{t("Publikasi Kolaborasi")} ({partnerResults.length})</h2><PartnerCards rows={partnerResults.slice(0,6)}/>{partnerResults.length>6&&<p style={{marginTop:16}}><Link href={`/media-partner/kegiatan?q=${encodeURIComponent(q)}`}>{t("Info Lomba & Kegiatan")}</Link>{" · "}<Link href={`/media-partner/kegiatan?archive=1&q=${encodeURIComponent(q)}`}>{t("Arsip kegiatan")}</Link>{" · "}<Link href={`/media-partner/rilis?q=${encodeURIComponent(q)}`}>{t("Kabar Kolaborasi")}</Link></p>}</section>}
      </section>
    </main>
  );
}

export async function generateMetadata(){return (await getLanguage()) === "en" ? {...metadata,title:"Search | UKM-F Riset"} : metadata;}
