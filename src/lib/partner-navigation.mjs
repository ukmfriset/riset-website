import {partnerEventStatus} from './partner-policy.mjs';
export function partnerPageNumbers(page,pages){
 const numbers=[...new Set([1,pages,...Array.from({length:5},(_,i)=>page+i-2)].filter(n=>n>=1&&n<=pages))].sort((a,b)=>a-b);
 return numbers.flatMap((n,i)=>i&&n-numbers[i-1]>1?['...',n]:[n]);
}
export function relatedPartners(current,rows,now=Date.now()){
 const events=current.kind==='partnerEvent';
 const score=r=>events?Number(!!current.category&&r.category===current.category)*2+Number(r.partner===current.partner):Number(r.partner===current.partner);
 return rows.filter(r=>r.kind===current.kind&&r.slug!==current.slug&&(!events||!['Kegiatan selesai','Pendaftaran ditutup'].includes(partnerEventStatus(r,now))))
 .sort((a,b)=>score(b)-score(a)||b.publishedAt.localeCompare(a.publishedAt)||a.slug.localeCompare(b.slug)).slice(0,3);
}
