'use client';
import {useState} from 'react';
import Image from 'next/image';
import {CalendarDays,Newspaper,Trophy,GraduationCap,Monitor,BookOpen} from 'lucide-react';
import {FaWhatsapp,FaXTwitter,FaFacebookF,FaLinkedinIn,FaRegCopy,FaCheck} from 'react-icons/fa6';
import {useArticleInteractions} from '@/hooks/useArticleInteractions';
import {useLanguage} from '@/components/layout/LanguageProvider';
import ActionButton from '@/components/ui/ArticleActionButton';
import styles from './Hub.module.css';
import detailStyles from '@/components/ui/ArticleLayout.module.css';
export function PartnerDetailImage({image,alt,preview,events,category,label}:{image?:string;alt:string;preview?:boolean;events:boolean;category:string;label:string}){
 const [failed,setFailed]=useState<string>();
 const Icon=!events?Newspaper:category==='Lomba'?Trophy:category==='Seminar'?GraduationCap:category==='Webinar'?Monitor:category==='Pelatihan'?BookOpen:CalendarDays;
 return image?.trim()&&failed!==image?<div className={events ? `${styles.detailImage} ${styles.detailPoster}` : detailStyles.photoFrame}><Image src={image} alt={alt} width={1000} height={events?1250:450} sizes={events?"(max-width:768px) 95vw, 680px":"(max-width:768px) 100vw, 1000px"} unoptimized={preview===true} onError={()=>setFailed(image)}/></div>:<div className={styles.detailFallback}><Icon size={72} strokeWidth={1.5} aria-hidden="true"/><strong>{label}</strong></div>;
}
export function PartnerShare({title}:{title:string}){
 const {t}=useLanguage();
 const {progress,copied,copyLink,shareWhatsApp,shareTwitter,shareFacebook,shareLinkedIn}=useArticleInteractions(title,'publikasi mitra');
 return <div className={styles.detailShare}>
  <div aria-hidden="true" className={styles.detailProgress} style={{width:`${progress}%`}}/>
  <h2>{t('Bagikan')}</h2>
  <ActionButton onClick={copyLink} icon={copied?<FaCheck/>:<FaRegCopy/>} label={t(copied?'Tautan Disalin!':'Salin Tautan')} brandColor="#475569"/>
  <ActionButton onClick={shareWhatsApp} icon={<FaWhatsapp/>} label="WhatsApp" brandColor="#25D366"/>
  <ActionButton onClick={shareTwitter} icon={<FaXTwitter/>} label="Twitter / X" brandColor="#000000"/>
  <ActionButton onClick={shareFacebook} icon={<FaFacebookF/>} label="Facebook" brandColor="#1877F2"/>
  <ActionButton onClick={shareLinkedIn} icon={<FaLinkedinIn/>} label="LinkedIn" brandColor="#0A66C2"/>
 </div>;
}
