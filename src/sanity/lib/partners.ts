import 'server-only';
import {cache} from 'react';
import {client} from '@/sanity/client';
import {isPartnerVisible,validPartnerSlug,type PartnerRow,type PartnerKind} from '@/lib/partner-policy.mjs';
import {jakartaDay,dateDay,isRecent} from '@/lib/highlight-utils.mjs';
const projection=`{"kind":_type,"slug":slug.current,title,"partner":partner->name,"logo":partner->logo.asset->url,publishedAt,category,body,excerpt,"image":image.asset->url,"imageAlt":image.alt,"gallery":gallery[defined(asset->url)]{"key":_key,"url":asset->url,alt,caption},sourceName,sourceUrl,registrationUrl,deadline,eventDate,eventEnd,fee,contact,author,seoTitle,seoDescription,indexApproved,duplicate,"updated":_updatedAt}`;
const opts={next:{revalidate:60,tags:['content','partners']}};
const today=()=>new Date(jakartaDay(Date.now())*86400000).toISOString().slice(0,10);
const filter=`*[_type in ["partnerEvent","partnerRelease"] && defined(slug.current) && publishedAt <= $today && !(_id in path("drafts.**"))]`;
function previewRows():PartnerRow[]{
 if(process.env.NODE_ENV!=='development'||process.env.RISET_PARTNER_PREVIEW!=='1')return [];
 const day=(offset:number)=>new Date((jakartaDay(Date.now())+offset)*86400000).toISOString().slice(0,10);
 const base={partner:'Organisasi Contoh (Simulasi)',publishedAt:day(0),excerpt:'Data simulasi untuk menguji tampilan lokal Media Partner. Bukan informasi acara atau berita nyata.',body:'Ini adalah konten simulasi untuk menguji tampilan detail publikasi mitra, status pendaftaran dan tampilan pada berbagai perangkat. Tidak ada kegiatan atau pendaftaran nyata. Data ini hanya tersedia pada development saat mode preview diaktifkan.',preview:true,indexApproved:false};
 const rows:PartnerRow[]=[{...base,kind:'partnerEvent',slug:'demo-lomba-karya-ilmiah',title:'Kompetisi Karya Tulis Ilmiah — Simulasi',category:'Lomba',image:'/media-partner-demo/lomba.svg',imageAlt:'Poster simulasi lomba',deadline:day(14),eventDate:day(20),fee:'Simulasi'},{...base,kind:'partnerEvent',slug:'demo-seminar',title:'Seminar Nasional Riset — Simulasi',category:'Seminar',image:'/media-partner-demo/seminar.svg',imageAlt:'Poster simulasi seminar',deadline:day(2),eventDate:day(5)},{...base,kind:'partnerEvent',slug:'demo-arsip',title:'Workshop Penulisan — Simulasi Arsip',category:'Pelatihan',image:'/media-partner-demo/arsip.svg',imageAlt:'Poster simulasi workshop',deadline:day(-8),eventDate:day(-4)},{...base,kind:'partnerRelease',slug:'demo-rilis',title:'Kolaborasi Mahasiswa dan Budaya Literasi — Simulasi',author:'Tim Mitra (Simulasi)',image:'/media-partner-demo/rilis.svg',imageAlt:'Ilustrasi placeholder foto kegiatan simulasi',gallery:[{key:'demo-photo',url:'/media-partner-demo/rilis.svg',alt:'Ilustrasi placeholder dokumentasi',caption:'Contoh posisi foto dokumentasi — simulasi.'}]},{...base,kind:'partnerEvent',slug:'demo-tanpa-poster',title:'Webinar Tanpa Poster — Simulasi',category:'Webinar',deadline:day(7),eventDate:day(10)},{...base,kind:'partnerRelease',slug:'demo-tanpa-foto',title:'Rilis Tanpa Foto — Simulasi',author:'Tim Mitra (Simulasi)'}];
 // Additional local-only fixtures to exercise page navigation.
 for(let i=1;i<=9;i++){rows.push({...base,kind:'partnerEvent',slug:`demo-kegiatan-${i}`,title:`${i%2?'Lomba Esai':'Seminar Akademik'} ${i} — Simulasi`,category:i%2?'Lomba':'Seminar',publishedAt:day(-i),deadline:day(15+i),eventDate:day(25+i)});rows.push({...base,kind:'partnerRelease',slug:`demo-rilis-${i}`,title:`Dokumentasi Kegiatan Mitra ${i} — Simulasi`,publishedAt:day(-i)});}
 return rows;
}
export const getPartners=cache(async ():Promise<PartnerRow[]>=>{
 const demo=previewRows();if(demo.length)return demo;
 const rows=await client.fetch<PartnerRow[]>(`${filter} | order(publishedAt desc, _id asc) ${projection}`,{today:today()},opts);
 const counts=new Map<string,number>();for(const row of rows){const key=`${row.kind}:${row.slug}`;counts.set(key,(counts.get(key)||0)+1);}
 return rows.filter(row=>isPartnerVisible(row)&&counts.get(`${row.kind}:${row.slug}`)===1);
});
export const getPartner=cache(async(kind:PartnerKind,slug:string):Promise<PartnerRow|null>=>{
 if(!validPartnerSlug(slug))return null;
 const demo=previewRows();if(demo.length)return demo.find(r=>r.kind===kind&&r.slug===slug)||null;
 const rows=await client.fetch<PartnerRow[]>(`${filter.replace('publishedAt <= $today','publishedAt <= $today && _type == $kind && slug.current == $slug')} [0...2] ${projection}`,{today:today(),kind,slug},opts);
 return rows.length===1&&isPartnerVisible(rows[0])?rows[0]:null;
});

// Only small metadata is needed for the navigation indicator.
export async function getPartnerHighlights(now:number,days:number){
 const demo=previewRows();
 const cutoff=new Date((jakartaDay(now)-days)*86400000).toISOString().slice(0,10);
 const rows=demo.length?demo:await client.fetch<PartnerRow[]>(`${filter.replace('publishedAt <= $today','publishedAt <= $today && publishedAt >= $cutoff')} {"kind":_type,"slug":slug.current,title,"partner":partner->name,publishedAt}`,{today:today(),cutoff},opts);
 return rows.filter(row=>isPartnerVisible(row,now)&&isRecent(dateDay(row.publishedAt),now,days));
}
