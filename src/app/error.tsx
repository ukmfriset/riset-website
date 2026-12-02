"use client";
import {useEffect} from 'react';
import StatusPage from '@/components/ui/StatusPage';
export default function ErrorPage({error,reset}:{error:Error & {digest?:string};reset:()=>void}){useEffect(()=>{console.error('Route error',error)},[error]);return <StatusPage title="Terjadi kendala" message="Konten belum dapat dimuat. Silakan coba kembali."><button onClick={reset} style={{borderRadius:999,padding:'12px 24px',background:'var(--accent-orange-text)',color:'#fff'}}>Coba lagi</button></StatusPage>}
