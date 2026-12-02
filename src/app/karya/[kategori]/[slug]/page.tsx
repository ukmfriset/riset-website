import {resolvePublicationSlug} from "@/sanity/lib/resolve-slug";
import {publicationPath} from "@/lib/slug-utils.mjs";
import JsonLd from "@/components/ui/JsonLd";
import RelatedContent from "@/components/ui/RelatedContent";
import {relatedContent} from "@/sanity/lib/content";
import {siteUrl} from "@/lib/site";
import { cache } from 'react';
import { notFound, permanentRedirect } from 'next/navigation';
import { client } from '@/sanity/client';
import KaryaDetailClient, {type KaryaData} from '@/components/KaryaDetailClient';

// Fungsi untuk menarik data dari Sanity berdasarkan kategori (schema) dan slug
const getSingleKarya = cache(async (kategori: string, slug: string) => {
  // Dalam Sanity, _type umumnya menggunakan huruf kecil (essay, puisi, artikel, cerpen)
  const schemaType = kategori.toLowerCase();
  if (!["essay", "artikel", "cerpen", "puisi"].includes(schemaType)) return null; 

  const resolvedSlug = await resolvePublicationSlug(schemaType, slug);
  if (!resolvedSlug) return null;
  const query = `*[_type == $schemaType && slug.current == $slug][0] {
    "id": slug.current,
    title,
    "author":coalesce(author,"Anonim"),
    date,
    editor,
    source,
    "category": _type, 
    "image": image.asset->url,
    "imageAlt": coalesce(image.alt, title),
    excerpt,
    seoTitle, seoDescription, "seoImage":seoImage.asset->url,
    "content":coalesce(content,[]),
    
    "link": "/karya/" + _type + "/" + slug.current
  }`;

  const rawData = await client.fetch<(KaryaData & {seoTitle?:string;seoDescription?:string;seoImage?:string}) | null>(query, { schemaType, slug: resolvedSlug }, {
    next: { revalidate: 60, tags: ["content"] }
  });

  if (!rawData) return null;

  // Format data sebelum dikirim agar sesuai interface Client
  return {
    ...rawData,
    link: publicationPath(schemaType, rawData.id),
    // Mengubah "puisi" menjadi "Puisi"
    category: rawData.category.charAt(0).toUpperCase() + rawData.category.slice(1), 
    role: "Penulis", // Atau kamu bisa menambahkan schema 'role' jika perlu
  };
});

// ✅ TAMBAHAN: generateStaticParams untuk static export / ISR
// Wajib jika pakai output: 'export' di next.config.js


// Metadata
export async function generateMetadata({ params }: { params: Promise<{ kategori: string, slug: string }> }) {
  const resolvedParams = await params;
  const karya = await getSingleKarya(resolvedParams.kategori, resolvedParams.slug);
  if (!karya) return { title: 'Karya Tidak Ditemukan' };

  return {
    title: karya.seoTitle || `${karya.title} - UKM-F Riset`,
    alternates: { canonical: karya.link },
    openGraph: { type: "article", title: karya.title, description: karya.seoDescription || karya.excerpt || `Karya ${karya.author} di UKM-F Riset.`, ...((karya.seoImage || karya.image) ? { images: [karya.seoImage || karya.image] } : {}) },
    description: karya.seoDescription || karya.excerpt || `Baca selengkapnya karya ${karya.author} di Etalase Karya UKM-F Riset.`,
  };
}

// Page Component
export default async function DetailKaryaPage({ params }: { params: Promise<{ kategori: string, slug: string }> }) {
  // Ambil dan await parameter dari URL dengan aman
  const resolvedParams = await params;
  const { kategori, slug } = resolvedParams;

  // Tarik data karya spesifik
  const dataKarya = await getSingleKarya(kategori, slug);

  // Lempar data ke Client Component
  if (!dataKarya) notFound();
  if ((slug !== dataKarya.id && encodeURIComponent(dataKarya.id) !== slug) || kategori !== kategori.toLowerCase()) permanentRedirect(dataKarya.link);
  const related=await relatedContent(kategori.toLowerCase(),dataKarya.id,dataKarya.category).catch(e=>{console.error('Related content unavailable',e);return []});
  return <><JsonLd data={{"@context":"https://schema.org","@type":"Article",headline:dataKarya.title,description:dataKarya.excerpt,author:{"@type":"Person",name:dataKarya.author},url:siteUrl+dataKarya.link,...(dataKarya.image?{image:[dataKarya.image]}:{})}}/><KaryaDetailClient karya={dataKarya}/><RelatedContent items={related}/></>;
}