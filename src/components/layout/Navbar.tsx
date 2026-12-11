"use client";
import {useLanguage} from "@/components/layout/LanguageProvider";


import LanguageSwitcher from "./LanguageSwitcher";
import AnnouncementBar, {ANNOUNCEMENT_HEIGHT} from "./AnnouncementBar";
import {useHighlights} from "./HighlightProvider";
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import { Users, BookOpen, Trophy, Newspaper, Handshake, Mail, UserPlus } from 'lucide-react';

export default function Navbar({settings}: {settings?: import("@/lib/settings").SiteSettings}) {
  const {t}=useLanguage();

  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const {settings:highlightSettings, announcements, recentKinds}=useHighlights();
  const [dismissed,setDismissed]=useState(false);
  const showAnnouncement=!dismissed && announcements.length>0;
  const headerHeight=75+(showAnnouncement?ANNOUNCEMENT_HEIGHT:0);
  const hasWork=["artikel","essay","cerpen","puisi"].some(kind=>recentKinds.has(kind));
  const hasNews=recentKinds.has("news");
  const hasPartner=recentKinds.has("partnerEvent")||recentKinds.has("partnerRelease");
  const active = (href: string) => pathname === href || pathname.startsWith(href + '/');
  useEffect(() => {
    const media = window.matchMedia('(max-width: 1279px)');
    const reset = () => { if (!media.matches) setMenuOpen(false); };
    media.addEventListener('change', reset);
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    const handleKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setMenuOpen(false); };
    window.addEventListener('keydown', handleKey);

    return () => {
      media.removeEventListener('change', reset);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('keydown', handleKey);
    };
  }, []);

  const toggleMenu = () => setMenuOpen(open => !open);
  const closeMenu = () => setMenuOpen(false);

  const lineStyle = {
    width: '24px',
    height: '2px',
    backgroundColor: '#0F172A',
    borderRadius: '2px',
    transition: 'all 0.3s ease',
    display: 'block',
  };


  return (
    <>
      <style>{`@media(max-width:1279px){.riset-desktop-nav{display:none!important}} @media(min-width:1280px){.riset-mobile-nav{display:none!important}} .riset-nav a[aria-current="page"],#mobile-navigation a[aria-current="page"]{color:#FF6600!important} .riset-nav a:focus-visible,.riset-nav button:focus-visible,#mobile-navigation a:focus-visible{outline:2px solid #C2410C;outline-offset:2px} @media(prefers-reduced-motion:reduce){.riset-nav *{transition:none!important}}`}</style>
      {/* Spacer agar konten di bawah navbar tidak tertutup saat fixed */}
      <div style={{ height: headerHeight, width: '100%' }} />

      {/* NAVBAR */}
      <nav className="riset-nav" aria-label={t("Navigasi utama")}
        style={{
          position: 'fixed',
          overflow: 'visible',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          width: '100%',
          backgroundColor: 'rgba(255, 255, 255, 0.95)',
          borderBottom: isScrolled ? '1px solid #F1F5F9' : '1px solid transparent',
          backdropFilter: 'blur(12px)',
          boxShadow: isScrolled ? '0 4px 20px -5px rgba(0,0,0,0.05)' : 'none',
          transition: 'box-shadow 0.3s ease, border-color 0.3s ease',
        }}
      >
        {showAnnouncement && <AnnouncementBar items={announcements} intervalSeconds={highlightSettings.intervalSeconds} onDismiss={()=>setDismissed(true)} />}
        <div
          style={{
            maxWidth: '1320px',
            margin: '0 auto',
            padding: '0 16px',
            height: '75px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          {/* Logo */}
          <Link href="/" style={{ display: 'flex', alignItems: 'center', borderRadius: '8px' }}>
            <Image
              width={506} height={133}
              src="/semangat-berkarya.png"
              alt="UKM-F RISET Logo"
              style={{ height: '40px', width: 'auto', objectFit: 'contain' }}
            />
          </Link>

          {/* Desktop Menu */}
          {(
            <div className="riset-desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Link 
                href="/tentang" aria-current={active("/tentang") ? "page" : undefined} 
                style={navLinkStyle}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = '#FF6600';
                  e.currentTarget.style.transform = 'translateY(-1px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = '#0F172A';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <Users size={17} strokeWidth={2} aria-hidden="true" style={{ flexShrink: 0 }} />
                {t("Tentang Kami")}
              </Link>
              <Link 
                href="/karya" aria-current={active("/karya") ? "page" : undefined} 
                style={navLinkStyle}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = '#FF6600';
                  e.currentTarget.style.transform = 'translateY(-1px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = '#0F172A';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <BookOpen size={17} strokeWidth={2} aria-hidden="true" style={{ flexShrink: 0 }} />
                {t("Karya")}{" "} {hasWork && <NewDot />}
              </Link>
              <Link 
                href="/prestasi" aria-current={active("/prestasi") ? "page" : undefined} 
                style={navLinkStyle}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = '#FF6600';
                  e.currentTarget.style.transform = 'translateY(-1px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = '#0F172A';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <Trophy size={17} strokeWidth={2} aria-hidden="true" style={{ flexShrink: 0 }} />
                {t("Prestasi")}
              </Link>
              <Link 
                href="/berita" aria-current={active("/berita") ? "page" : undefined} 
                style={navLinkStyle}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = '#FF6600';
                  e.currentTarget.style.transform = 'translateY(-1px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = '#0F172A';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <Newspaper size={17} strokeWidth={2} aria-hidden="true" style={{ flexShrink: 0 }} />
                {t("Berita")}{" "} {hasNews && <NewDot />}
              </Link>
              <Link 
                href="/media-partner" aria-current={active("/media-partner") ? "page" : undefined} 
                style={navLinkStyle}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = '#FF6600';
                  e.currentTarget.style.transform = 'translateY(-1px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = '#0F172A';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <Handshake size={17} strokeWidth={2} aria-hidden="true" style={{ flexShrink: 0 }} />
                Media Partner {hasPartner && <NewDot />}
              </Link>
              <Link 
                href="/kontak" aria-current={active("/kontak") ? "page" : undefined} 
                style={navLinkStyle}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = '#FF6600';
                  e.currentTarget.style.transform = 'translateY(-1px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = '#0F172A';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <Mail size={17} strokeWidth={2} aria-hidden="true" style={{ flexShrink: 0 }} />
                {t("Hubungi Kami")}
              </Link>
            </div>
          )}

          <div style={{display:"flex",alignItems:"center",gap:10,flexShrink:0}}>
          <LanguageSwitcher onOpen={closeMenu} />
          {/* Desktop CTA */}
          {(
            <a
              href={settings?.registration || "https://tongsis.ukmfriset.or.id"}
              target="_blank"
              rel="noopener noreferrer"
              className="riset-desktop-nav" style={ctaStyle}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#FF6600';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#0F172A';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <UserPlus size={17} strokeWidth={2} aria-hidden="true" style={{ flexShrink: 0 }} />
              {t("Gabung Sekarang")}
            </a>
          )}

          {/* Hamburger Button */}
          {(
            <button
              className="riset-mobile-nav" onClick={toggleMenu}
              type="button"
              aria-label={t(menuOpen ? "Tutup menu" : "Buka menu")}
              aria-expanded={menuOpen}
              aria-controls={menuOpen ? "mobile-navigation" : undefined}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: '8px',
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
              }}
            >
              <span style={{
                ...lineStyle,
                transform: menuOpen ? 'rotate(45deg) translate(5.5px, 5.5px)' : 'none',
              }} />
              <span style={{
                ...lineStyle,
                opacity: menuOpen ? 0 : 1,
              }} />
              <span style={{
                ...lineStyle,
                transform: menuOpen ? 'rotate(-45deg) translate(5.5px, -5.5px)' : 'none',
              }} />
            </button>
          )}
        </div>
        </div>
      </nav>

      {/* MOBILE MENU - FULL SCREEN OVERLAY */}
      {menuOpen && (
        <div id="mobile-navigation" className="riset-mobile-nav"
          style={{
            position: 'fixed',
            top: headerHeight,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: '#ffffff',
            zIndex: 9999,
            padding: '32px 24px',
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '4px',
          }}
        >
          <Link 
            href="/tentang" aria-current={active("/tentang") ? "page" : undefined} 
            onClick={closeMenu} 
            style={mobileLinkStyle}
            onMouseEnter={(e) => e.currentTarget.style.color = '#FF6600'}
            onMouseLeave={(e) => e.currentTarget.style.color = '#0F172A'}
          >
            <Users size={17} strokeWidth={2} aria-hidden="true" style={{ flexShrink: 0 }} />
            {t("Tentang Kami")}
          </Link>
          <Link 
            href="/karya" aria-current={active("/karya") ? "page" : undefined} 
            onClick={closeMenu} 
            style={mobileLinkStyle}
            onMouseEnter={(e) => e.currentTarget.style.color = '#FF6600'}
            onMouseLeave={(e) => e.currentTarget.style.color = '#0F172A'}
          >
            <BookOpen size={17} strokeWidth={2} aria-hidden="true" style={{ flexShrink: 0 }} />
            {t("Karya")}{" "} {hasWork && <NewDot />}
          </Link>
          <Link 
            href="/prestasi" aria-current={active("/prestasi") ? "page" : undefined} 
            onClick={closeMenu} 
            style={mobileLinkStyle}
            onMouseEnter={(e) => e.currentTarget.style.color = '#FF6600'}
            onMouseLeave={(e) => e.currentTarget.style.color = '#0F172A'}
          >
            <Trophy size={17} strokeWidth={2} aria-hidden="true" style={{ flexShrink: 0 }} />
            {t("Prestasi")}
          </Link>
          <Link 
            href="/berita" aria-current={active("/berita") ? "page" : undefined} 
            onClick={closeMenu} 
            style={mobileLinkStyle}
            onMouseEnter={(e) => e.currentTarget.style.color = '#FF6600'}
            onMouseLeave={(e) => e.currentTarget.style.color = '#0F172A'}
          >
            <Newspaper size={17} strokeWidth={2} aria-hidden="true" style={{ flexShrink: 0 }} />
            {t("Berita")}{" "} {hasNews && <NewDot />}
          </Link>
          <Link 
            href="/media-partner" aria-current={active("/media-partner") ? "page" : undefined} 
            onClick={closeMenu} 
            style={mobileLinkStyle}
            onMouseEnter={(e) => e.currentTarget.style.color = '#FF6600'}
            onMouseLeave={(e) => e.currentTarget.style.color = '#0F172A'}
          >
            <Handshake size={17} strokeWidth={2} aria-hidden="true" style={{ flexShrink: 0 }} />
            Media Partner {hasPartner && <NewDot />}
          </Link>
          <Link 
            href="/kontak" aria-current={active("/kontak") ? "page" : undefined} 
            onClick={closeMenu} 
            style={mobileLinkStyle}
            onMouseEnter={(e) => e.currentTarget.style.color = '#FF6600'}
            onMouseLeave={(e) => e.currentTarget.style.color = '#0F172A'}
          >
            <Mail size={17} strokeWidth={2} aria-hidden="true" style={{ flexShrink: 0 }} />
            {t("Hubungi Kami")}
          </Link>

          <div style={{ marginTop: '24px', paddingTop: '24px', borderTop: '1px solid #E2E8F0' }}>
            <a
              href={settings?.registration || "https://tongsis.ukmfriset.or.id"}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                backgroundColor: '#0F172A',
                color: '#ffffff',
                padding: '16px 24px',
                borderRadius: '50px',
                fontSize: '15px',
                fontWeight: '800',
                textDecoration: 'none',
                textAlign: 'center',
                transition: 'background-color 0.25s ease',
              }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#FF6600'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#0F172A'}
            >
              <UserPlus size={17} strokeWidth={2} aria-hidden="true" style={{ flexShrink: 0 }} />
              {t("Gabung Sekarang")}
            </a>
          </div>
        </div>
      )}
    </>
  );
}

function NewDot(){const {t}=useLanguage();return <><span aria-hidden="true" style={{width:8,height:8,borderRadius:"50%",background:"var(--color-brand-orange)",display:"inline-block",flexShrink:0}}/><span className="sr-only">{t(", ada publikasi baru")}</span></>;}

// Styles
const navLinkStyle = {
  fontFamily: 'var(--font-heading)',
  fontSize: '14px',
  fontWeight: '700',
  color: '#0F172A',
  textDecoration: 'none',
  transition: 'color 0.25s ease, transform 0.25s ease',
  display: 'inline-flex',
  alignItems: 'center',
  gap: '6px',
  whiteSpace: 'nowrap',
};

const mobileLinkStyle = {
  fontFamily: 'var(--font-heading)',
  fontSize: '18px',
  fontWeight: '700',
  color: '#0F172A',
  textDecoration: 'none',
  padding: '16px 0',
  borderBottom: '1px solid #F1F5F9',
  display: 'flex',
  alignItems: 'center',
  gap: '10px',
  transition: 'color 0.25s ease',
};

const ctaStyle = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '7px',
  backgroundColor: '#0F172A',
  color: '#ffffff',
  padding: '10px 18px',
  borderRadius: '50px',
  fontSize: '13px',
  fontWeight: '800',
  textDecoration: 'none',
  transition: 'all 0.3s',
  boxShadow: '0 8px 15px -5px rgba(15, 23, 42, 0.3)',
  whiteSpace: 'nowrap',
};