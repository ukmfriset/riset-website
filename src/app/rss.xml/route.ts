import {publicationPath} from "@/lib/slug-utils.mjs";
import {client} from '@/sanity/client';
import {siteUrl} from '@/lib/site';
import {xmlEscape as x} from '@/lib/list-utils.mjs';
export const revalidate=60;
export async function GET(){const items=await client.fetch<{title:string;slug:string;excerpt?:string;date?:string}[]>(`*[_type=="news" && defined(slug.current) && slug.current != ""] | order(date desc)[0...30]{title,"slug":slug.current,excerpt,date}`,{},{next:{revalidate:60,tags:['content']}});const body=items.map(i=>{const url=siteUrl+publicationPath('news',i.slug);const date=new Date(i.date||'');return `<item><title>${x(i.title)}</title><link>${x(url)}</link><guid>${x(url)}</guid><description>${x(i.excerpt)}</description>${Number.isFinite(date.getTime())?`<pubDate>${date.toUTCString()}</pubDate>`:''}</item>`}).join('');return new Response(`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>UKM-F RISET FISIB UTM</title><link>${x(siteUrl)}</link><description>Berita terbaru UKM-F RISET</description><language>id</language>${body}</channel></rss>`,{headers:{'Content-Type':'application/rss+xml; charset=utf-8'}})}
