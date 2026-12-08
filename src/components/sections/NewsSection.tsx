"use client";
import {useLanguage} from "@/components/layout/LanguageProvider";

import NewsCard from "@/components/ui/NewsCard";

import Link from 'next/link';
import { useState, useEffect, useRef } from 'react';


// ✅ Definisikan tipe data agar sesuai dengan Sanity
export interface NewsItem {
  id?: string;
  slug?: string;
  title: string;
  date: string; // Format dari Sanity berupa string tanggal standar (YYYY-MM-DD)
  author: string;
  role: string;
  category: string;
  image?: string;
  imageAlt?: string;
  excerpt?: string;
  content?: unknown; // Tambahan untuk cadangan teks jika excerpt kosong
  link: string;
}

// ✅ Helper ekstraksi otomatis teks dari struktur content Sanity jika excerpt kosong


export default function NewsSection({ newsList }: { newsList: NewsItem[] }) {
  const {t}=useLanguage();

  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  // Mengurutkan berdasarkan waktu secara akurat (terbaru di atas) dan mengambil 4 berita
  const displayedNews = [...newsList]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 4);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const section = sectionRef.current;
    if (!section) return;

    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const frame = window.requestAnimationFrame(() => {
        setIsVisible(true);
      });
      return () => window.cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        rootMargin: "0px 0px -100px 0px",
        threshold: 0.05
      }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const getAnimatedStyle = (delay: string) => ({
    opacity: isVisible ? 1 : 0,
    transform: isVisible ? 'translateY(0)' : 'translateY(40px)',
    transition: `opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${delay}, transform 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${delay}`,
  });

  return (
    <section
      ref={sectionRef}
      className="grad-news"
      style={{ width: '100%', padding: '120px 20px', overflow: 'hidden' }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '60px' }}>

        {/* Section Header */}
        <div style={{ marginBottom: '20px', borderBottom: '1.5px solid #F1F5F9', paddingBottom: '40px' }}>
          <span
            style={{
              display: 'inline-block',
              width: 'fit-content',
              background: 'var(--accent-orange-bg)',
              color: 'var(--accent-orange-text)',
              padding: '6px 16px',
              borderRadius: '50px',
              fontFamily: 'var(--font-heading)',
              fontSize: '12px',
              fontWeight: '800',
              textTransform: 'uppercase',
              letterSpacing: '2px',
              marginBottom: '20px',
              ...getAnimatedStyle('0s')
            }}
          >
            {t("Berita Acara →")}
          </span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '40px', alignItems: 'flex-start' }}>
            <h2
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(28px, 4vw, 42px)',
                fontWeight: '800',
                color: 'var(--color-dark-slate)',
                margin: '0',
                letterSpacing: '-0.5px',
                flex: '1 1 400px',
                wordWrap: 'break-word',
                ...getAnimatedStyle('0.15s')
              }}
            >
              {t("Catatan")}{" "} <br />
              <span style={{ fontFamily: 'var(--font-display)', color: 'var(--color-brand-orange)' }}>{t("Perjalanan Kami")}</span>
            </h2>
            <div
              style={{
                flex: '1 1 500px',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                ...getAnimatedStyle('0.3s')
              }}
            >
               <p style={{ fontFamily: 'var(--font-body)', fontSize: '16px', lineHeight: '1.6', color: 'var(--color-text-muted)', margin: 0 }}>
                 {t("Setiap kegiatan adalah bagian dari perjalanan belajar anggota UKM-F RISET.")}
               </p>
               <p style={{ fontFamily: 'var(--font-body)', fontSize: '16px', lineHeight: '1.6', color: 'var(--color-text-muted)', margin: 0 }}>
                 {t("Dari pelatihan, seminar, penelitian, sampai kompetisi — semuanya jadi ruang untuk kita bertumbuh bareng.")}
               </p>

               <Link href="/berita" style={{
                 marginTop: '12px',
                 width: 'fit-content',
                 display: 'inline-block',
                 backgroundColor: 'var(--color-dark-slate)',
                 color: '#ffffff',
                 padding: '12px 28px',
                 borderRadius: '50px',
                 fontSize: '14px',
                 fontWeight: 700,
                 textDecoration: 'none',
                 transition: 'all 0.3s ease',
                 boxShadow: '0 8px 15px -5px rgba(15, 23, 42, 0.3)'
               }}
               onMouseEnter={(e) => {
                 e.currentTarget.style.backgroundColor = 'var(--color-brand-orange)';
                 e.currentTarget.style.transform = 'translateY(-2px)';
               }}
               onMouseLeave={(e) => {
                 e.currentTarget.style.backgroundColor = 'var(--color-dark-slate)';
                 e.currentTarget.style.transform = 'translateY(0)';
               }}
               >
                 {t("Lihat Semua Berita →")}
               </Link>
            </div>
          </div>
        </div>

        {/* Grid Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '24px' }}>
          {displayedNews.map((news, index) => (
            <NewsCard key={news.id || news.slug || news.link} item={news} index={index}
              delay={`${0.4 + index * 0.1}s`} isVisible={isVisible} variant="home" />
          ))}
        </div>
      </div>
    </section>
  );
}