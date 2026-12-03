'use client';
import {useLanguage} from "@/components/layout/LanguageProvider";

import {useEffect,useState} from 'react';
import Link from 'next/link';
import { Megaphone, ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play, X, BookOpen, Newspaper } from 'lucide-react';
import styles from './AnnouncementBar.module.css';
import type {HighlightItem} from '@/lib/highlight-utils.mjs';
export const ANNOUNCEMENT_HEIGHT=40;
export default function AnnouncementBar({items,intervalSeconds,onDismiss}:{items:HighlightItem[];intervalSeconds:number;onDismiss:()=>void}){
  const {t}=useLanguage();

  const [index,setIndex]=useState(0);
  const [paused,setPaused]=useState(false);
  const [hovered,setHovered]=useState(false);
  const [focused,setFocused]=useState(false);
  const [reduced,setReduced]=useState(false);
  const [hidden,setHidden]=useState(false);
  useEffect(()=>{
    const media=window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync=()=>setReduced(media.matches);
    const visibility=()=>setHidden(document.hidden);
    sync();visibility();media.addEventListener('change',sync);document.addEventListener('visibilitychange',visibility);
    return ()=>{media.removeEventListener('change',sync);document.removeEventListener('visibilitychange',visibility);};
  },[]);
  useEffect(()=>{
    if(items.length<2||paused||hovered||focused||reduced||hidden)return;
    const id=window.setInterval(()=>setIndex(i=>(i+1)%items.length),intervalSeconds*1000);
    return ()=>window.clearInterval(id);
  },[items.length,intervalSeconds,paused,hovered,focused,reduced,hidden]);
  if(!items.length)return null;
  const item=items[index%items.length];
  const move=(direction:number)=>setIndex(i=>(i+direction+items.length)%items.length);
  return <div className={styles.bar} style={{height:ANNOUNCEMENT_HEIGHT}} role="region" aria-label={t("Publikasi terbaru")} onMouseEnter={()=>setHovered(true)} onMouseLeave={()=>setHovered(false)} onFocusCapture={()=>setFocused(true)} onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget))setFocused(false);}}>
    <div className={styles.inner}>
      <span className={styles.label}><Megaphone size={14} aria-hidden="true" /> {t("TERBARU")}</span>
      <Link key={item.link} className={styles.headline} href={item.link} title={`${t(item.label)}: ${item.title}`}>
        <span className={styles.categoryIcon}>{item.label.toLowerCase() === 'berita' ? <Newspaper size={16} aria-hidden="true" /> : <BookOpen size={16} aria-hidden="true" />}</span><span className={styles.headlineText}>{t(item.label)}: {item.title}</span><ArrowUpRight className={styles.arrow} size={15} aria-hidden="true" />
      </Link>
      {items.length>1&&<div className={styles.controls}>
        <button type="button" onClick={()=>move(-1)} aria-label={t("Publikasi sebelumnya")}><ChevronLeft size={18} aria-hidden="true" /></button>
        {!reduced&&<button type="button" onClick={()=>setPaused(p=>!p)} aria-label={t(paused?'Lanjutkan pergantian publikasi':'Jeda pergantian publikasi')} aria-pressed={paused}>{paused?<Play size={15} aria-hidden="true" />:<Pause size={15} aria-hidden="true" />}</button>}
        <button type="button" onClick={()=>move(1)} aria-label={t("Publikasi berikutnya")}><ChevronRight size={18} aria-hidden="true" /></button>
      </div>}
      <button type="button" className={styles.close} onClick={onDismiss} aria-label={t("Tutup pengumuman")}><X size={18} aria-hidden="true" /></button>
    </div>
  </div>;
}
