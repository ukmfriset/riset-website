"use client";
import Link from 'next/link';
import {useLanguage} from '@/components/layout/LanguageProvider';
import styles from './Hub.module.css';
export function HubHeader({title,description}:{title:string;description?:string}){
 const {t}=useLanguage();const words=t(title).split(/\s+/);const last=words.pop();
 return <header className={styles.header}><Link href="/media-partner" className={styles.eyebrow}>MEDIA PARTNER</Link><h1>{words.join(' ')}{' '}<em>{last}</em></h1>{description&&<p>{t(description)}</p>}</header>;
}
export function HubNav({active}:{active:string}){
 const {t}=useLanguage();const items=[['/media-partner/kegiatan','Info Lomba & Kegiatan'],['/media-partner/rilis','Kabar Kolaborasi'],['/media-partner/kerjasama','Mari Berkolaborasi']];
 return <nav className={styles.tabs} aria-label="Media Partner">{items.map(([path,label])=><Link key={path} href={path} aria-current={active===path?'page':undefined}>{t(label)}</Link>)}</nav>;
}
