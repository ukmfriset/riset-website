import {publicationPath} from "@/lib/slug-utils.mjs";
import {getSettings} from "@/lib/settings";
import Hero from '../components/sections/Hero';
import AboutSection from '../components/sections/AboutSection';
import KaryaSection from '../components/sections/KaryaSection';
import NewsSection, {type NewsItem} from '../components/sections/NewsSection';
import BenefitSection from '../components/sections/BenefitSection';
import AchievementSection from '../components/sections/AchievementSection';
import TeamSection from '../components/sections/TeamSection';
import CtaSection from '../components/sections/CtaSection';



export const metadata = { alternates: { canonical: "/" } };

// 1. Import Sanity client
import { client } from '@/sanity/client'; 

// 2. Fungsi untuk menarik 4 berita terbaru dari Sanity (content ditambahkan agar excerpt otomatis bisa diekstrak jika kosong)
async function getLatestNews() {
  const query = `*[_type == "news" && defined(slug.current) && slug.current != ""] | order(date desc)[0...4] {
    "id": slug.current,
    "slug": slug.current,
    "title": coalesce(title,"Tanpa Judul"),
    "date": coalesce(date,""),
    "author": coalesce(author,"Tim Infokom"),
    "role": coalesce(role,"Media & Publikasi"),
    "category": coalesce(category,"Berita Acara"),
    "image": image.asset->url,
    "imageAlt": coalesce(image.alt, title),
    excerpt,
    "content": coalesce(pt::text(content[0...2]), ""),
    "link": "/berita/" + slug.current
  }`;
  
  const items = await client.fetch<(NewsItem & {id:string})[]>(query, {}, { next: { revalidate: 60, tags: ["content"] } });
  return items.map(item=>({...item,link:publicationPath("news",item.id)}));
}

// 3. Fungsi untuk menarik data prestasi dari Sanity
async function getPrestasiData() {
  const query = `*[_type == "prestasi"] | order(date desc) {
    _id,
    badge,
    title,
    name,
    info
  }`;
  return await client.fetch(query, {}, { next: { revalidate: 60, tags: ["content"] } });
}

// 4. Fungsi untuk menarik data pengurus (team) dari Sanity
async function getTeamData() {
  const query = `*[_type == "team"] {
    nama,
    jabatan,
    divisi,
    prodi,
    isCo
  }`;
  return await client.fetch(query, {}, { next: { revalidate: 60, tags: ["content"] } });
}

// 5. Komponen Home sebagai async component
export default async function Home() {
  // 6. Ambil semua data (Berita, Prestasi, Team) secara paralel agar cepat
  const [latestNews, prestasiData, teamData, settings] = await Promise.all([
    getLatestNews().catch(e=>{console.error("News unavailable",e);return []}),
    getPrestasiData().catch(e=>{console.error("Achievements unavailable",e);return []}),
    getTeamData().catch(e=>{console.error("Team unavailable",e);return []}),
    getSettings()
  ]);

  return (
    <>

      <main>
        <Hero />
        <AboutSection />
        
        {/* Masukkan data prestasi ke props */}
        <AchievementSection prestasiList={prestasiData} />
        
        <KaryaSection />
        
        {/* Masukkan data berita ke props */}
        <NewsSection newsList={latestNews} />
        
        <BenefitSection />
        
        {/* Masukkan data team ke props sanityTeam */}
        <TeamSection sanityTeam={teamData} />
        
        <CtaSection settings={settings} />
      </main>
    </>
  );
}