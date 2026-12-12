"use client";
import {useLanguage} from "@/components/layout/LanguageProvider";

import {useHighlights} from "@/components/layout/HighlightProvider";
import {formatIndonesianDate} from "@/lib/date-formatter";
import {extractTextFromBlocks} from "@/lib/article";

import Image from "next/image";
import { BookOpen, Newspaper, PenLine, FileText, Trophy, GraduationCap, Monitor, CalendarDays } from "lucide-react";

import { useState } from 'react';
import Link from 'next/link';
import { getAccentColor, getAccentColorByString } from "@/lib/accent-cycle"; 

export interface CardItem {
  id?: string;
  slug?: string;
  title: string;
  date: string;
  author: string;
  category: string;
  image?: string;
  imageAlt?: string;
  excerpt?: string;
  content?: unknown; // Digunakan sebagai sumber cadangan untuk excerpt otomatis
  link: string;
  role?: string;
  partnerStatus?: string;
  partnerDeadline?: string;
  poster?: boolean;
  preview?: boolean;
}

interface NewsCardProps {
  item: CardItem;
  delay: string;
  isVisible: boolean;
  index: number;
  headingLevel?: 2 | 3;
  variant?: "news" | "work" | "home" | "partner";
}

function getCategoryEmoji(category: string, work: boolean): string {
  const lowerCat = (category || "").toLowerCase();
  if (lowerCat.includes("essay")) return "📝";
  if (lowerCat.includes("puisi")) return "✍️";
  if (lowerCat.includes("artikel")) return "📰";
  if (lowerCat.includes("cerpen")) return "📖";
  return work ? "✍️" : "📰";
}

// ✅ Fungsi ekstraksi otomatis teks dari struktur content Sanity jika excerpt kosong


export default function NewsCard({ item, delay, isVisible, index, headingLevel = 3, variant = "news" }: NewsCardProps) {
  const {t,language}=useLanguage();
  const Heading = headingLevel === 2 ? "h2" : "h3";

  const {recentLinks}=useHighlights();
  const isNew=recentLinks.has(item.link);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [failedImage, setFailedImage] = useState<string | undefined>();
  const isHovered = hovered || focused;
  const hasImage = Boolean(item.image && failedImage !== item.image);
  
  const PlaceholderIcon = variant === "partner" ? (item.category === "Lomba" ? Trophy : item.category === "Seminar" ? GraduationCap : item.category === "Webinar" ? Monitor : item.category === "Pelatihan" ? BookOpen : item.poster ? CalendarDays : Newspaper) : variant === "work" ? (item.category.toLowerCase().includes("puisi") ? PenLine : item.category.toLowerCase().includes("essay") ? FileText : BookOpen) : Newspaper;
  const cardAccent = getAccentColor(index, variant === "home" ? 0 : 1);
  const categoryAccent = getAccentColorByString(item.category);

  // Ambil excerpt dari item.excerpt, jika kosong otomatis ekstrak dari content
  const displayExcerpt = item.excerpt?.trim() || extractTextFromBlocks(item.content);

  const animatedStyle = {
    opacity: isVisible ? 1 : 0,
    transform: isVisible ? 'translateY(0)' : 'translateY(40px)',
    transition: `opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${delay}, transform 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${delay}`,
  };

  return (
    <Link
      href={item.link}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      style={{
        backgroundColor: '#ffffff',
        border: isHovered ? '1px solid #CBD5E1' : '1px solid #E2E8F0',
        padding: '8px',
        borderRadius: '32px',
        textDecoration: 'none',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: isHovered ? '0 16px 32px rgba(15, 23, 42, 0.08)' : '0 4px 6px -1px rgba(0,0,0,0.05)',
        opacity: focused ? 1 : animatedStyle.opacity,
        transform: isHovered ? 'translateY(-6px)' : animatedStyle.transform,
        transition: isHovered ? 'transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease' : animatedStyle.transition,
        height: '100%',
        minWidth: 0
      }}
    >
      <div style={{
        height: '200px',
        borderRadius: '24px',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '40px',
        flexShrink: 0,
        background: hasImage ? '#F1F5F9' : `linear-gradient(to bottom, ${cardAccent.bg} 55%, #ffffff 100%)`
      }}>
        {hasImage && item.image ? (
          <>
            <Image fill sizes="(max-width: 768px) 100vw, 400px" src={item.image} unoptimized={item.preview === true} onError={() => setFailedImage(item.image)} alt={item.imageAlt || item.title} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%',
        minWidth: 0, objectFit: 'cover', objectPosition: item.poster ? 'center top' : 'center', transform: isHovered ? 'scale(1.05)' : 'scale(1)', transition: 'transform 0.5s ease' }} />
            <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(to top, ${cardAccent.bg} 60%, transparent 100%)`, mixBlendMode: cardAccent.bg === 'var(--accent-gray-bg)' && (variant === 'home' || variant === 'partner') ? 'normal' : 'multiply', pointerEvents: 'none', transition: 'opacity 0.3s ease', opacity: cardAccent.bg === 'var(--accent-gray-bg)' && (variant === 'home' || variant === 'partner') ? (isHovered ? 0.20 : 0.34) : (isHovered ? 0.8 : 1) }} />
          </>
        ) : (
          <span style={{ fontSize: '48px', opacity: 0.5, filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.1))" }}>
            {variant === "home" ? getCategoryEmoji(item.category, false) : <PlaceholderIcon size={48} strokeWidth={1.5} color={cardAccent.text} aria-hidden="true" />}
          </span>
        )}

        <div style={{ position: 'absolute', top: '14px', left: '14px', right: '14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '6px', flexWrap: variant === 'partner' ? 'wrap' : 'nowrap', zIndex: 1 }}>
          <span style={{ fontFamily: 'var(--font-heading)', fontSize: '11px', fontWeight: 800, color: categoryAccent.text, backgroundColor: '#ffffff', padding: '6px 14px', borderRadius: '50px', boxShadow: '0 4px 10px rgba(0,0,0,0.05)' }}>
            {t(item.category)}
          </span>
          <span style={{ fontFamily: 'var(--font-body)', fontSize: '11px', fontWeight: 700, color: 'var(--color-text-muted)', backgroundColor: '#ffffff', padding: '6px 12px', borderRadius: '50px', boxShadow: '0 4px 10px rgba(0,0,0,0.05)' }}>
            {formatIndonesianDate(item.date,language)}
          </span>
        </div>
        {isNew && <span style={{position:"absolute",bottom:14,left:14,zIndex:1,background:cardAccent.bg,color:cardAccent.text,border:`1px solid ${cardAccent.border}`,borderRadius:50,padding:"5px 12px",fontSize:11,fontWeight:800,fontFamily:"var(--font-heading)",boxShadow:"0 2px 8px rgba(0,0,0,.12)"}}>{t("BARU")}</span>}
      </div>

      <div style={{ padding: '24px 16px 16px', display: 'flex', flexDirection: 'column', flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px', marginBottom: '12px' }}>
          <Heading lang="id" style={{ fontFamily: 'var(--font-heading)', fontSize: '16px', fontWeight: 800, color: 'var(--color-dark-slate)', margin: 0, lineHeight: '1.4', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
            {item.title}
          </Heading>
          <span style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: isHovered ? cardAccent.bg : '#F1F5F9', color: isHovered ? cardAccent.text : '#94A3B8', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px', fontWeight: 700, flexShrink: 0, transform: isHovered ? 'rotate(45deg)' : 'rotate(0deg)', transition: 'background-color 0.3s ease, color 0.3s ease, transform 0.3s ease' }}>
            ↗
          </span>
        </div>
        
        {/* Cuplikan kalimat pertama / excerpt berita (Otomatis muncul dari content jika excerpt kosong) */}
        {displayExcerpt && (
          <p lang="id" style={{ 
            fontFamily: 'var(--font-body)', 
            fontSize: '13.5px', 
            color: 'var(--color-text-muted)', 
            lineHeight: 1.6, 
            marginBottom: '16px', 
            fontWeight: 500,
            display: '-webkit-box',
            WebkitLineClamp: 3,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}>
            {displayExcerpt}
          </p>
        )}

        {variant === 'partner' && item.partnerStatus && <div style={{display:'flex',flexDirection:'column',gap:6,marginBottom:16,fontSize:12,color:'var(--color-text-muted)'}}><span style={{alignSelf:'flex-start',borderRadius:50,padding:'5px 12px',backgroundColor:'var(--accent-gray-bg)',color:'var(--accent-gray-text)',fontWeight:700}}>{t(item.partnerStatus)}</span>{item.partnerDeadline && <span>{t('Deadline pendaftaran')}: {formatIndonesianDate(item.partnerDeadline,language)}</span>}</div>}
        {/* Bagian Penulis yang diratakan sejajar di bawah dengan marginTop: auto */}
        <div style={{ marginTop: 'auto', paddingTop: '16px', borderTop: '1px solid #F1F5F9', ...(variant === 'home' ? {display: 'flex', flexDirection: 'column', gap: '2px'} as const : {}) }}>
          <span style={{ fontFamily: 'var(--font-body)', fontSize: '12.5px', fontWeight: 700, color: 'var(--color-dark-slate)' }}>
            {item.author || t(variant === "home" ? "Tim Infokom" : "Anonim")}
          </span>
          {variant === 'home' && <span style={{ fontFamily: 'var(--font-body)', fontSize: '11px', fontWeight: 500, color: 'var(--color-text-muted)' }}>{t(item.role || 'Media & Publikasi')}</span>}
        </div>
      </div>
    </Link>
  );
}