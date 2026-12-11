import { getPartners } from "@/sanity/lib/partners";
import {canIndexPartner,partnerPath} from "@/lib/partner-policy.mjs";
import {publicationPath} from "@/lib/slug-utils.mjs";
import type { MetadataRoute } from "next";
import { client } from "@/sanity/client";
import { siteUrl } from "@/lib/site";
export const revalidate = 60;
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries = await client.fetch<{type: string; slug: string; updated: string}[]>(`*[_type in ["news","essay","artikel","cerpen","puisi"] && defined(slug.current) && slug.current != ""] {"type": _type, "slug": slug.current, "updated": _updatedAt}`, {}, {next: {revalidate: 60, tags: ["content"]}});
  const partners = (await getPartners().catch(error=>{console.error("Partner sitemap unavailable",error);return [];})).filter(row=>canIndexPartner(row));
  return [...["", "/tentang", "/karya", "/berita", "/prestasi", "/kontak", "/media-partner", "/media-partner/kegiatan", "/media-partner/rilis", "/media-partner/kerjasama"].map(path => ({url: siteUrl + path})), ...entries.map(entry => ({url: siteUrl + publicationPath(entry.type,entry.slug), lastModified: entry.updated})), ...partners.map(row=>({url:siteUrl+partnerPath(row.kind,row.slug),lastModified:row.updated}))];
}
