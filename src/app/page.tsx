import {getPrestasiData} from "@/sanity/lib/achievements";
import type {TeamMember} from "@/lib/leadership.mjs";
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


// 4. Fungsi untuk menarik data pengurus (team) dari Sanity
async function getTeamData(period: string) {
  const query = `*[_type == "team" && select(!defined(periode) || periode == "" => "2026", periode) == $period] | order(_createdAt asc, _id asc) {
    _id,
    periode,
    nama,
    jabatan,
    divisi,
    prodi,
    isCo
  }`;
  return await client.fetch<TeamMember[]>(query, {period}, { next: { revalidate: 60, tags: ["content"] } });
}

// 5. Komponen Home sebagai async component
export default async function Home() {
  // 6. Ambil semua data (Berita, Prestasi, Team) secara paralel agar cepat
  const settingsPromise = getSettings();
  const [latestNews, prestasiData, teamData, settings] = await Promise.all([
    getLatestNews().catch(e=>{console.error("News unavailable",e);return []}),
    getPrestasiData(),
    settingsPromise.then(settings=>getTeamData(settings.activePeriod)).catch(e=>{console.error("Team unavailable",e);return []}),
    settingsPromise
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
        <TeamSection sanityTeam={teamData} activePeriod={settings.activePeriod} />
        
        <CtaSection settings={settings} />
      </main>
    </>
  );
}