'use client';
import {useState} from 'react';
import Image from 'next/image';
import {CalendarDays,Newspaper,Trophy,GraduationCap,Monitor,BookOpen} from 'lucide-react';
import {useHighlights} from '@/components/layout/HighlightProvider';
import styles from './Hub.module.css';

interface Props {
 image?: string; alt: string; preview?: boolean; release: boolean;
 category: string; categoryLabel: string; dateLabel: string; newLabel: string; href: string;
}
export default function PartnerThumbnail({image,alt,preview,release,category,categoryLabel,dateLabel,newLabel,href}:Props){
 const [failedImage,setFailedImage]=useState<string>();
 const {recentLinks}=useHighlights();
 const hasImage=Boolean(image?.trim() && failedImage!==image);
 const isNew=recentLinks.has(href);
 const Icon=release?Newspaper:category==='Lomba'?Trophy:category==='Seminar'?GraduationCap:category==='Webinar'?Monitor:category==='Pelatihan'?BookOpen:CalendarDays;
 return <>
  <div className={`${styles.poster} ${release?styles.releasePoster:''} ${hasImage?'':styles.placeholder}`}>
   {hasImage&&image?<Image src={image} alt={alt} fill unoptimized={preview===true} sizes="(max-width:560px) 100vw,(max-width:850px) 50vw, 380px" onError={()=>setFailedImage(image)}/>:<>
    <Icon className={styles.placeholderIcon} size={48} strokeWidth={1.5} aria-hidden="true"/>
    <div className={styles.placeholderTop}><span className={styles.placeholderCategory}>{categoryLabel}</span><span className={styles.placeholderDate}>{dateLabel}</span></div>
    {isNew&&<span className={styles.placeholderNew}>{newLabel}</span>}
   </>}
  </div>
  {hasImage&&<div className={styles.imageMeta}><span className={`${styles.tag} ${styles.categoryTag}`}>{categoryLabel}</span><span className={styles.meta}>{dateLabel}</span>{isNew&&<span className={styles.inlineNew}>{newLabel}</span>}</div>}
 </>;
}
