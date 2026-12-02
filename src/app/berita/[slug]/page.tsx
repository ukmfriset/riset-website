import {resolvePublicationSlug} from "@/sanity/lib/resolve-slug";
import {publicationPath} from "@/lib/slug-utils.mjs";
import JsonLd from "@/components/ui/JsonLd";
import RelatedContent from "@/components/ui/RelatedContent";
import {relatedContent} from "@/sanity/lib/content";
import {siteUrl} from "@/lib/site";
import { cache } from "react";
import { client } from "@/sanity/client";
import { notFound, permanentRedirect } from "next/navigation";
import NewsDetailClient, {type Article} from "@/components/NewsDetailClient";

// Fungsi untuk mengambil data satu berita berdasarkan slug dari Sanity
const getNewsDetail = cache(async (slug: string) => {
  const resolvedSlug = await resolvePublicationSlug("news", slug);
  if (!resolvedSlug) return null;
  const query = `*[_type == "news" && slug.current == $slug][0] {
    "id": slug.current,
    title,
    date,
    "author":coalesce(author,"Anonim"),
    "role":coalesce(role,"Media & Publikasi"),
    "category":coalesce(category,"Berita Acara"),
    "image": image.asset->url,
    "imageAlt": coalesce(image.alt, title),
    excerpt,
    seoTitle, seoDescription, "seoImage":seoImage.asset->url,
    "content":coalesce(content,[]),
    "link": "/berita/" + slug.current
  }`;
  const data = await client.fetch<(Article & {seoTitle?:string;seoDescription?:string;seoImage?:string}) | null>(query, { slug: resolvedSlug }, { next: { revalidate: 60, tags: ["content"] } });
  return data ? {...data, link: publicationPath("news", data.id)} : null;
});

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const news = await getNewsDetail(slug);
  if (!news) return { title: "Berita Tidak Ditemukan" };
  return { title: news.seoTitle || `${news.title} | UKM-F Riset`, description: news.seoDescription || news.excerpt || `Baca berita ${news.title} dari UKM-F Riset.`, alternates: { canonical: news.link }, openGraph: { type: "article", description: news.seoDescription || news.excerpt || `Baca berita ${news.title} dari UKM-F Riset.`, title: news.title, ...((news.seoImage || news.image) ? { images: [news.seoImage || news.image] } : {}) } };
}

export default async function NewsDetail({ 
  params 
}: { 
  params: Promise<{ slug: string }> 
}) {
  const resolvedParams = await params;
  const slug = resolvedParams?.slug;

  if (!slug) {
    notFound();
  }

  const news = await getNewsDetail(slug);

  if (!news) {
    notFound();
  }

  // Kirim data ke NewsDetailClient agar tampilannya kembali cantik dan interaktif
  if (slug !== news.id && encodeURIComponent(news.id) !== slug) permanentRedirect(news.link);
  const related=await relatedContent("news",news.id,news.category).catch(e=>{console.error('Related content unavailable',e);return []});
  return <><JsonLd data={{"@context":"https://schema.org","@type":"NewsArticle",headline:news.title,description:news.excerpt,author:{"@type":"Person",name:news.author},url:siteUrl+news.link,...(news.image?{image:[news.image]}:{})}}/><NewsDetailClient article={news}/><RelatedContent items={related}/></>;
}