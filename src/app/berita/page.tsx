import {getLanguage} from "@/lib/i18n/server";
import BeritaClient from '@/components/BeritaClient';
import {listContent} from '@/sanity/lib/content';
import type {ListParams} from '@/lib/list-utils.mjs';
const metadata = {
  alternates: { canonical: "/berita" },
  title: 'Berita Terkini | Kabar Terbaru',
  description: 'Kumpulan berita dan artikel terbaru UKM-F Riset.',
};


export default async function Page({searchParams}:{searchParams:Promise<ListParams>}) {
 const data=await listContent('news',await searchParams);
 return <BeritaClient initialNews={data.items} total={data.total} page={data.page} query={data.q} category={data.category} />;
}

export async function generateMetadata(){return (await getLanguage()) === "en" ? {...metadata,title:"Latest News | UKM-F Riset",description:"The latest news and articles from UKM-F Riset."} : metadata;}
