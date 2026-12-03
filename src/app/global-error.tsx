"use client";
export default function GlobalError({reset}:{error:Error;reset:()=>void}){return <html lang="id"><body style={{fontFamily:"'Noto Sans', sans-serif",background:'#FAFAFA',color:'#0f172a',padding:40}}><main><h1>Website mengalami kendala</h1><p>Silakan coba kembali.</p><button onClick={reset}>Coba lagi</button></main></body></html>}
