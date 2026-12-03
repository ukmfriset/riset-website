'use client';
import {useEffect,useId,useRef,useState} from 'react';
import {Globe,ChevronDown,Check,MessageSquare,ExternalLink} from 'lucide-react';
import {type Language} from '@/lib/i18n/dictionary.mjs';
import {LANGUAGE_FEEDBACK_URL} from '@/lib/languageFeedback';
import {useLanguage} from './LanguageProvider';
import styles from './LanguageSwitcher.module.css';

const options: {value:Language;label:string}[] = [
 {value:'id',label:'Bahasa Indonesia'}, {value:'en',label:'English'},
 {value:'mad',label:'Bhâsa Madhurâ'}, {value:'jv',label:'Basa Jawa'},
];
export default function LanguageSwitcher({onOpen}:{onOpen?:()=>void}){
 const {language,setLanguage,t}=useLanguage();
 const [open,setOpen]=useState(false);
 const root=useRef<HTMLDivElement>(null);
 const trigger=useRef<HTMLButtonElement>(null);
 const panelId=useId();
 useEffect(()=>{
  if(!open)return;
  const outside=(event:PointerEvent)=>{if(event.target instanceof Node&&!root.current?.contains(event.target))setOpen(false);};
  document.addEventListener('pointerdown',outside);
  return ()=>document.removeEventListener('pointerdown',outside);
 },[open]);
 return <div ref={root} className={styles.root} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setOpen(false);}} onKeyDown={e=>{if(e.key==='Escape'&&open){e.preventDefault();setOpen(false);trigger.current?.focus();}}}>
  <button ref={trigger} type="button" className={styles.trigger} aria-label={`${t('Pilih bahasa')}: ${language.toUpperCase()}`} aria-expanded={open} aria-controls={panelId} onClick={()=>{if(!open)onOpen?.();setOpen(!open);}}>
   <Globe size={15} aria-hidden="true"/><span>{language.toUpperCase()}</span><ChevronDown size={13} aria-hidden="true"/>
  </button>
  <div id={panelId} className={styles.panel} hidden={!open}>
   {options.map(option=><button type="button" key={option.value} lang={option.value} aria-pressed={language===option.value} className={styles.option} onClick={()=>{setLanguage(option.value);setOpen(false);trigger.current?.focus();}}>
    <span className={styles.code}>{option.value.toUpperCase()}</span><span>{option.label}</span>{language===option.value&&<Check className={styles.check} size={15} aria-hidden="true"/>}
   </button>)}
   <div className={styles.divider}/>
   <a className={styles.feedback} href={LANGUAGE_FEEDBACK_URL} target="_blank" rel="noopener noreferrer" onClick={()=>{setOpen(false);trigger.current?.focus();}}>
    <MessageSquare size={17} aria-hidden="true"/><span><strong>{t('Saran Perbaikan Bahasa')}</strong><small>{t('Ada terjemahan yang kurang tepat?')}</small></span><ExternalLink size={13} aria-hidden="true"/>
   </a>
  </div>
 </div>;
}
