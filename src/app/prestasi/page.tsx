import {getLanguage} from "@/lib/i18n/server";
import { client } from '@/sanity/client';
import PrestasiClient from '@/components/PrestasiClient';

const metadata = {
  alternates: { canonical: "/prestasi" },
  title: 'Hall of Fame & Prestasi | UKM-F Riset',
  description: 'Rekam jejak perjuangan, dedikasi, dan karya gemilang dari para anggota UKM-F Riset.',
};

async function getPrestasiData() {
  const query = `*[_type == "prestasi"] | order(date desc) {
    _id,
    badge,
    title,
    name,
    info,
    category
  }`;
  
  return await client.fetch(query, {}, { next: { revalidate: 60, tags: ["content"] } });
}

export default async function PrestasiPage() {
  const prestasiData = await getPrestasiData();

  return <PrestasiClient initialPrestasi={prestasiData} />;
}
export async function generateMetadata(){return (await getLanguage()) === "en" ? {...metadata,title:"Hall of Fame & Awards | UKM-F Riset",description:"A record of dedication and outstanding achievements by UKM-F Riset members."} : metadata;}
