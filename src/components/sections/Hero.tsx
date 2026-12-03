"use client";
import {useLanguage} from "@/components/layout/LanguageProvider";


import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";

const images = [
  "/hero-1.webp",
  "/hero-2.webp",
  "/hero-3.webp",
  "/hero-6.webp",
];

export default function Hero() {
  const {t}=useLanguage();

  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReduced(media.matches);
    const visibility = () => setHidden(document.hidden);
    sync(); visibility();
    media.addEventListener('change', sync);
    document.addEventListener('visibilitychange', visibility);
    return () => { media.removeEventListener('change', sync); document.removeEventListener('visibilitychange', visibility); };
  }, []);
  useEffect(() => {
    if (paused || reduced || hidden) return;
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000); // Ganti gambar setiap 5 detik

    return () => clearInterval(interval);
  }, [paused, reduced, hidden]);

  return (
    <>
      <style>{`
        @media (prefers-reduced-motion: reduce) { .animate-stagger, .hero-scroll-line { animation: none !important; } .hover-text-effect { transition: none !important; } }
        .hero-cta { display:inline-flex; align-items:center; justify-content:center; gap:10px; padding:14px 24px; border-radius:999px; font:inherit; font-weight:700; font-size:15px; text-decoration:none !important; transition:background .2s,transform .2s,box-shadow .2s; }
        .hero-cta-primary { background:#FF6600; color:#0F172A; border:1px solid #FF6600; box-shadow:0 6px 20px rgba(0,0,0,.15); }
        .hero-cta-secondary { background:rgba(255,255,255,.09); color:#fff; border:1px solid rgba(255,255,255,.65); }
        .hero-cta-primary:hover { background:#FB923C; }
        .hero-cta-secondary:hover { background:rgba(255,255,255,.20); }
        .hero-cta:hover { transform:translateY(-2px); }
        .hero-control { position:absolute; top:20px; right:clamp(18px,4vw,48px); z-index:3; display:grid; place-items:center; width:44px; height:44px; border:1px solid rgba(255,255,255,.35); border-radius:50%; background:rgba(15,23,42,.45); color:#fff; cursor:pointer; transition:background .2s; }
        .hero-control:hover { background:rgba(15,23,42,.85); }
        .hero-cta:focus-visible,.hero-control:focus-visible { outline:3px solid #FB923C; outline-offset:4px; }
        @media(prefers-reduced-motion:reduce){ .hero-cta,.hero-control{transition:none} .hero-cta:hover{transform:none} }
        @keyframes fadeSlideUp {
          0% { opacity: 0; transform: translateY(35px); }
          100% { opacity: 1; transform: translateY(0); }
        }

        @keyframes pulseScroll {
          0% { transform: scaleY(0.4); opacity: 0.3; }
          50% { transform: scaleY(1); opacity: 1; }
          100% { transform: scaleY(0.4); opacity: 0.3; }
        }

        .animate-stagger {
          animation: fadeSlideUp 0.9s cubic-bezier(0.16, 1, 0.3, 1) both;
        }

        .hover-text-effect {
          display: inline-block;
          transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), text-shadow 0.3s ease;
        }
        .hover-text-effect:hover {
          transform: scale(1.05) rotate(-1deg);
          text-shadow: 0 8px 24px rgba(255, 255, 255, 0.3);
          cursor: default;
        }
      `}</style>

      <section
        style={{
          width: '100%',
          maxWidth: '100vw',
          padding: '140px 20px 140px',
          position: 'relative',
          overflow: 'hidden',
          fontFamily: 'var(--font-ui)',
        }}
      >
        {/* Slideshow Background Images */}
        {images.map((img, index) => (
          <Image
            key={img}
            src={img}
            alt=""
            fill
            sizes="100vw"
            loading={index === 0 ? "eager" : "lazy"}
            fetchPriority={index === 0 ? "high" : "low"}
            style={{
              position: 'absolute',
              inset: 0,
              objectFit: "cover",
              objectPosition: "center",
              opacity: index === currentImageIndex ? 1 : 0,
              transition: reduced ? 'none' : 'opacity 1s ease-in-out',
              zIndex: 0,
            }}
          />
        ))}

        {/* Dark Overlay agar teks tetap kontras dan mudah dibaca di atas gambar */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.9) 0%, rgba(15, 23, 42, 0.8) 100%)',
          pointerEvents: 'none',
          zIndex: 1,
        }} />

        <div style={{
          maxWidth: '820px',
          margin: '0 auto',
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          gap: '28px',
        }}>

          {/* Badge Atas */}
          <div className="animate-stagger" style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            background: 'rgba(255, 255, 255, 0.15)',
            backdropFilter: 'blur(8px)',
            color: '#ffffff',
            padding: '6px 18px',
            borderRadius: '50px',
            fontSize: '12px',
            fontWeight: 700,
            border: '1px solid rgba(255, 255, 255, 0.25)',
            animationDelay: '0.1s',
          }}>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--color-brand-orange)' }} />
            {t("Budaya Belajar, Berpikir, dan Berkarya")}
          </div>

          {/* Heading */}
          <div className="animate-stagger" style={{ display: 'flex', flexDirection: 'column', gap: '10px', animationDelay: '0.2s' }}>
            <span style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(16px, 2.5vw, 20px)',
              fontWeight: 600,
              color: '#94A3B8',
              letterSpacing: '0.02em',
            }}>
            </span>
            <h1
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(34px, 5vw, 60px)',
                fontWeight: 800,
                lineHeight: 1.1,
                color: '#ffffff',
                margin: 0,
                wordWrap: 'break-word',
              }}
            >
              <span
                style={{
                  display: 'block',
                  fontSize: '0.82em',
                  fontWeight: 700,
                  color: '#FFFFFF',
                }}
              >
                {t("Tumbuhkan")}
              </span>

              <span
                className="hover-text-effect"
                style={{
                  display: 'block',
                  color: 'var(--color-brand-orange)',
                }}
              >
                #SemangatBerkarya
              </span>
              <span
                style={{
                  display: 'block',
                  fontSize: '0.82em',
                  fontWeight: 700,
                  color: '#FFFFFF',
                }}
              >
                {t("Berikan Dampak Nyata")}
              </span>
            </h1>
          </div>

          {/* Deskripsi */}
          <p className="animate-stagger" style={{
            fontFamily: 'var(--font-body)',
            fontSize: '16px',
            lineHeight: '1.8',
            color: '#CBD5E1',
            maxWidth: '700px',
            margin: 0,
            wordWrap: 'break-word',
            animationDelay: '0.35s',
          }}>
            {t("Wadah mahasiswa untuk belajar riset, menulis, dan berkarya bersama.")}
          </p>

          <div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 12}}>
            <Link href="/tentang" className="hero-cta hero-cta-primary" style={{color:"#FFFFFF"}}>{t("Kenali UKM-F RISET")}{" "} <span aria-hidden="true">→</span></Link>
            <Link href="/karya" className="hero-cta hero-cta-secondary">{t("Jelajahi Karya")}{" "} <span aria-hidden="true">↗</span></Link>
          </div>
          {/* Indikator Scroll Bawah */}
          <div className="animate-stagger" style={{
            marginTop: '40px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '12px',
            color: '#94A3B8',
            height: '80px',
            animationDelay: '0.6s',
          }}>
            <span style={{ 
              fontSize: '11px', 
              fontWeight: 600, 
              letterSpacing: '2px', 
              textTransform: 'uppercase',
              opacity: 0.8 
            }}>
              {t("Scroll Untuk Eksplorasi")}
            </span>
            <div className="hero-scroll-line" style={{
              width: '2px',
              height: '40px',
              borderRadius: '2px',
              background: 'linear-gradient(to bottom, #94A3B8, transparent)',
              transformOrigin: 'top',
              animation: 'pulseScroll 2s infinite ease-in-out'
            }} />
          </div>

        </div>
        {!reduced && <button type="button" className="hero-control" onClick={() => setPaused(p => !p)} aria-label={t("Jeda slideshow")} aria-pressed={paused} title={t(paused ? 'Lanjutkan slideshow' : 'Jeda slideshow')}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">{paused ? <path d="M8 5v14l12-7z"/> : <><rect x="7" y="5" width="4" height="14" rx="1"/><rect x="13" y="5" width="4" height="14" rx="1"/></>}</svg>
        </button>}
      </section>
    </>
  );
}