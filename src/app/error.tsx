"use client";
import {useLanguage} from "@/components/layout/LanguageProvider";

import {useEffect} from 'react';
import StatusPage from '@/components/ui/StatusPage';
export default function ErrorPage({error,reset}:{error:Error & {digest?:string};reset:()=>void}){
  const {t}=useLanguage();
useEffect(()=>{console.error('Route error',error)},[error]);return <StatusPage title="Terjadi kendala" message="Konten belum dapat dimuat. Silakan coba kembali."><button onClick={reset} style={{borderRadius:999,padding:'12px 24px',background:'var(--accent-orange-text)',color:'#fff'}}>{t("Coba lagi")}</button></StatusPage>}
