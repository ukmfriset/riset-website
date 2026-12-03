import {getLanguage} from "@/lib/i18n/server";
import KaryaClient from '@/components/KaryaClient';
import {listContent} from '@/sanity/lib/content';
import type {ListParams} from '@/lib/list-utils.mjs';
const metadata = {
  alternates: { canonical: "/karya" },
  title: 'Etalase Karya | UKM-F Riset',
  description: 'Kumpulan karya tulis, essay, artikel, cerpen, dan puisi dari UKM-F Riset.',
};


export default async function Page({searchParams}:{searchParams:Promise<ListParams>}) {
 const data=await listContent('work',await searchParams);
 return <KaryaClient initialKarya={data.items.map(item=>({...item,image:undefined}))} total={data.total} page={data.page} query={data.q} category={data.category} />;
}

export async function generateMetadata(){return (await getLanguage()) === "en" ? {...metadata,title:"Publications | UKM-F Riset",description:"Essays, articles, short stories and poetry from UKM-F Riset."} : metadata;}
