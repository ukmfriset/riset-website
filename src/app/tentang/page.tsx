import {getLanguage} from "@/lib/i18n/server";
import { client } from '@/sanity/client';
import TentangKamiClient from '@/components/TentangKamiClient';

const metadata = {
  alternates: { canonical: "/tentang" },
  title: 'Tentang Kami | UKM-F Riset',
  description: 'Kenali lebih dekat sejarah, filosofi logo, visi misi, dan daftar Ketua Umum UKM-F Riset.',
};

async function getKetuaUmumData() {
  // Mengambil data ketua umum dari Sanity dan diurutkan berdasarkan tahun
  const query = `*[_type == "ketuaUmum"] | order(tahun asc, _createdAt asc, _id asc) {
    _id,
    tahun,
    nama,
    prodi
  }`;
  return await client.fetch(query, {}, { next: { revalidate: 60, tags: ["content"] } });
}

export default async function TentangKamiPage() {
  const sanityKetua = await getKetuaUmumData().catch(e=>{console.error("Chairpersons unavailable",e);return []});

  return <TentangKamiClient sanityKetua={sanityKetua} />;
}
export async function generateMetadata(){return (await getLanguage()) === "en" ? {...metadata,title:"About Us | UKM-F Riset",description:"Learn about the history, logo, vision, mission and chairpersons of UKM-F Riset."} : metadata;}
