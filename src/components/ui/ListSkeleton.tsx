
import {T} from "@/components/layout/LanguageProvider";
export default function ListSkeleton(){return <main aria-busy="true" style={{minHeight:'80vh',background:'#FAFAFA',padding:'clamp(40px, 4vw, 64px) 20px 32px'}}><p role="status" style={{textAlign:'center',fontWeight:700}}><T text={"Memuat konten…"} /></p><div aria-hidden="true" style={{maxWidth:1100,margin:'24px auto',display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(240px,1fr))',gap:24}}>{Array.from({length:6},(_,i)=><div key={i} style={{height:240,borderRadius:24,background:'#E2E8F0'}}/>)}</div></main>}
