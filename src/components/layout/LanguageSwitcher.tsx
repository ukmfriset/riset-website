'use client';
import {Globe,ChevronDown} from 'lucide-react';
import {normalizeLanguage} from '@/lib/i18n/dictionary.mjs';
import {useLanguage} from './LanguageProvider';
export default function LanguageSwitcher(){
 const {language,setLanguage}=useLanguage();
 return <label className="riset-language-switcher" style={{display:'inline-flex',alignItems:'center',position:'relative',flexShrink:0,color:'#0F172A',border:'1px solid #E2E8F0',borderRadius:999,height:36,padding:'0 9px',gap:4}}>
  <Globe size={15} aria-hidden="true"/>
  <span aria-hidden="true" style={{fontSize:12,fontWeight:700}}>{language.toUpperCase()}</span><ChevronDown size={13} aria-hidden="true"/>
  <select aria-label={language==='en'?'Select language':language==='mad'?'Pèlè bhâsa':'Pilih bahasa'} value={language} onChange={e=>setLanguage(normalizeLanguage(e.target.value))} style={{position:'absolute',inset:0,width:'100%',height:'100%',opacity:0,cursor:'pointer'}}>
   <option value="id">ID — Indonesia</option><option value="en">EN — English</option><option value="mad">MAD — Bhâsa Madhurâ</option>
  </select>
 </label>;
}
