'use client';
import {createContext,useContext,useEffect,useState,type ReactNode} from 'react';
import {usePathname,useRouter} from 'next/navigation';
import {translate,type Language} from '@/lib/i18n/dictionary.mjs';
const LanguageContext=createContext<{language:Language;setLanguage:(value:Language)=>void}>({language:'id',setLanguage:()=>{}});
export default function LanguageProvider({initialLanguage,children}:{initialLanguage:Language;children:ReactNode}){
  const [language,setCurrent]=useState(initialLanguage);
  const router=useRouter();
  const pathname=usePathname();
  useEffect(()=>{const admin=pathname==='/admin'||pathname.startsWith('/admin/'); document.documentElement.lang=admin?'id':language; document.documentElement.dataset.risetPublic=String(!admin);},[language,pathname]);
  const setLanguage=(value:Language)=>{
    if(value===language)return;
    document.cookie=`riset-language=${value}; Path=/; Max-Age=31536000; SameSite=Lax${location.protocol==='https:'?'; Secure':''}`;
    setCurrent(value);router.refresh();
  };
  return <LanguageContext.Provider value={{language,setLanguage}}>{children}</LanguageContext.Provider>;
}
export function useLanguage(){const context=useContext(LanguageContext);return {...context,t:(text:string)=>translate(context.language,text)};}
export function T({text}:{text:string}){const {t}=useLanguage();return <>{t(text)}</>;}
