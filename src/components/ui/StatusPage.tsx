
import {T} from "@/components/layout/LanguageProvider";
import Link from 'next/link';
export default function StatusPage({title,message,children}:{title:string;message:string;children?:React.ReactNode}){return <main style={{minHeight:'75vh',display:'grid',placeItems:'center',padding:'140px 20px 60px',background:'#FAFAFA'}}><section style={{maxWidth:560,textAlign:'center',padding:40,borderRadius:24,border:'1px solid #E2E8F0',background:'#fff'}}><h1 style={{fontFamily:'var(--font-heading)',fontSize:32,fontWeight:800}}><T text={title}/></h1><p style={{margin:'16px 0'}}><T text={message}/></p>{children}<Link href="/" style={{display:'inline-block',padding:12,color:'var(--accent-orange-text)',fontWeight:700}}><T text={"Kembali ke Beranda"} /></Link></section></main>}
