"use client";
import { notoSans } from "./fonts";
export default function GlobalError({reset}:{error:Error;reset:()=>void}){return <html lang="id" className={notoSans.className}><body style={{fontFamily:"inherit",background:'#FAFAFA',color:'#0f172a',padding:40}}><main><h1>Website mengalami kendala</h1><p>Silakan coba kembali.</p><button onClick={reset}>Coba lagi</button></main></body></html>}
