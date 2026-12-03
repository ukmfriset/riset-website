"use client";
import {useLanguage} from "@/components/layout/LanguageProvider";

import Image from "next/image";

import Link from 'next/link';
import { Heart, Copyright, MessageSquare, ExternalLink } from "lucide-react";
import {LANGUAGE_FEEDBACK_URL} from "@/lib/languageFeedback";
import styles from "./FooterCredits.module.css";
import { 
  FaInstagram, 
  FaXTwitter, 
  FaTiktok, 
  FaYoutube, 
  FaFacebookF, 
  FaLinkedinIn,
  FaWhatsapp,
  FaEnvelope
} from "react-icons/fa6";

export default function Footer({settings}: {settings?: import("@/lib/settings").SiteSettings}) {
  const {t}=useLanguage();

  const socialMedias = [
    { name: "Instagram", icon: <FaInstagram />, link: settings?.instagram || "https://www.instagram.com/ukmfriset" },
    { name: "X", icon: <FaXTwitter />, link: "https://www.x.com/ukmfriset" },
    { name: "TikTok", icon: <FaTiktok />, link: "https://www.tiktok.com/@ukmfriset" },
    { name: "YouTube", icon: <FaYoutube />, link: "https://www.youtube.com/@ukmfriset" },
    { name: "Facebook", icon: <FaFacebookF />, link: "https://www.facebook.com/ukmfriset" },
    { name: "LinkedIn", icon: <FaLinkedinIn />, link: "https://www.linkedin.com/company/ukmfriset" }
  ];

  const contactLinks = [
    { name: "WhatsApp", icon: <FaWhatsapp />, link: `https://wa.me/${settings?.whatsapp || "6285161153723"}` },
    { name: "Email", icon: <FaEnvelope />, link: `mailto:${settings?.email || "halo@ukmfriset.or.id"}` }
  ];

  const mainEvents = [
    { name: "ORION", link: "https://www.orion.ukmfriset.or.id" },
    { name: "TONGSIS", link: "https://www.tongsis.ukmfriset.or.id" },
  ];

  return (
    <footer style={{
      width: '100%',
      position: 'relative',
      backgroundImage: 'url("/hero-6.webp")',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      color: 'var(--color-text-light)',
      padding: '80px 20px 40px 20px',
      borderTop: '1px solid var(--color-border-dark)'
    }}>
      {/* Overlay Gelap Lebih Gelap */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: 'rgba(15, 23, 42, 0.95)',
        zIndex: 1
      }} />

      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        position: 'relative',
        zIndex: 2,
        display: 'flex',
        flexDirection: 'column',
        gap: '60px'
      }}>

        {/* KONTEN UTAMA: GRID RESPONSIVE */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '40px'
        }}>

          {/* KOLOM 1: LOGO & TAGLINE */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <Image width={750} height={197} src="/semangat-berkarya.webp" 
              alt="Logo Semangat Berkarya" 
              style={{ 
                width: 'auto', 
                height: '50px', 
                objectFit: 'contain', 
                alignSelf: 'flex-start',
                maxWidth: '100%'
              }} 
            />

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontFamily: 'var(--font-body)' }}>
              <h3 style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '18px',
                fontWeight: '800',
                color: '#ffffff',
                margin: '0'
              }}>
                {settings?.organization || "UKM-F RISET FISIB UTM"}
              </h3>
              <p style={{
                fontSize: '14px',
                lineHeight: '1.6',
                color: 'var(--color-text-muted)',
                margin: '0',
                maxWidth: '300px'
              }}>
                {t("Fakultas Ilmu Sosial dan Ilmu Budaya Universitas Trunojoyo Madura")}
              </p>
            </div>
          </div>

          {/* KOLOM 2: MAIN EVENT */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <h4 style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '13px',
              fontWeight: '800',
              color: '#ffffff',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              margin: '0'
            }}>
              MAIN EVENT
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '14px', fontFamily: 'var(--font-body)' }}>
              <Link href="/cari" style={{color:"var(--color-text-light)",textDecoration:"none"}}>{t("Cari berita & karya")}</Link>
              {mainEvents.map((event, idx) => (
                <Link 
                  key={idx} 
                  href={event.link}
                  style={{ 
                    color: 'var(--color-text-light)', 
                    textDecoration: 'none',
                    transition: 'color 0.2s ease'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-brand-orange)'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-text-light)'}
                >
                  {event.name}
                </Link>
              ))}
            </div>
          </div>

          {/* KOLOM 3: INFO & KONTAK + ALAMAT */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <h4 style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '13px',
              fontWeight: '800',
              color: '#ffffff',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              margin: '0'
            }}>
              {t("INFO & KONTAK")}
            </h4>

            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              {contactLinks.map((contact, idx) => (
                <a
                  key={idx}
                  href={contact.link}
                  target="_blank"
                  rel="noreferrer"
                  title={contact.name} aria-label={contact.name}
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '12px',
                    backgroundColor: 'var(--color-border-dark)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textDecoration: 'none',
                    fontSize: '18px',
                    color: 'var(--color-text-light)',
                    transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = 'var(--color-brand-orange)';
                    e.currentTarget.style.color = '#ffffff';
                    e.currentTarget.style.transform = 'translateY(-3px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'var(--color-border-dark)';
                    e.currentTarget.style.color = 'var(--color-text-light)';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  {contact.icon}
                </a>
              ))}
            </div>

            <a href={LANGUAGE_FEEDBACK_URL} target="_blank" rel="noopener noreferrer" className={styles.languageFeedback}>
              <MessageSquare size={16} aria-hidden="true"/>
              <span>{t("Saran Perbaikan Bahasa")}</span>
              <ExternalLink size={12} aria-hidden="true"/>
            </a>

            <p style={{
              fontFamily: 'var(--font-body)',
              fontSize: '14px',
              lineHeight: '1.6',
              color: 'var(--color-text-muted)',
              fontStyle: 'italic',
              margin: '0',
              marginTop: '4px',
              wordWrap: 'break-word'
            }}>
              {settings?.address || <>{t("Fakultas Ilmu Sosial dan Ilmu Budaya")}<br />Universitas Trunojoyo Madura<br />Jl. Raya Telang PO BOX 2 Kamal, Bangkalan</>}
            </p>
          </div>

          {/* KOLOM 4: IKUTI KAMI (SOSMED BADGES) */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <h4 style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '13px',
              fontWeight: '800',
              color: '#ffffff',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              margin: '0'
            }}>
              {t("IKUTI KAMI")}
            </h4>

            {/* ✅ GRID 2 BARIS x 3 KOLOM */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 40px)',
              gap: '10px'
            }}>
              {socialMedias.map((media, idx) => (
                <a
                  key={idx}
                  href={media.link}
                  target="_blank"
                  rel="noreferrer"
                  title={media.name} aria-label={media.name}
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '12px',
                    backgroundColor: 'var(--color-border-dark)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textDecoration: 'none',
                    fontSize: '18px',
                    color: 'var(--color-text-light)',
                    transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = 'var(--color-brand-orange)';
                    e.currentTarget.style.color = '#ffffff';
                    e.currentTarget.style.transform = 'translateY(-3px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'var(--color-border-dark)';
                    e.currentTarget.style.color = 'var(--color-text-light)';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  {media.icon}
                </a>
              ))}
            </div>
          </div>

        </div>

        {/* BARIS COPYRIGHT BAWAH */}
        <div className={styles.credits}>
          <div className={styles.left}>
            <div className={styles.line}>
              <span>Made with</span>
              <Heart size={15} fill="currentColor" color="currentColor" aria-hidden="true" />
              <span className={styles.hashtag}>#SemangatBerkarya</span>
            </div>
            <div className={styles.line}>
              <Copyright size={14} aria-label="Copyright" />
              <span>2027 · All Rights Reserved</span>
            </div>
          </div>
          <div className={styles.right}>
            <div>{t("Departemen Informasi dan Komunikasi × Departemen Public Relation")}</div>
            <div className={styles.organization}>UKMF RISET FISIB UTM</div>
          </div>
        </div>

      </div>
    </footer>
  );
}