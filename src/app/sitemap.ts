import {publicationPath} from "@/lib/slug-utils.mjs";
import type { MetadataRoute } from "next";
import { client } from "@/sanity/client";
import { siteUrl } from "@/lib/site";
export const revalidate = 60;
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries = await client.fetch<{type: string; slug: string; updated: string}[]>(`*[_type in ["news","essay","artikel","cerpen","puisi"] && defined(slug.current) && slug.current != ""] {"type": _type, "slug": slug.current, "updated": _updatedAt}`, {}, {next: {revalidate: 60, tags: ["content"]}});
  return [...["", "/tentang", "/karya", "/berita", "/prestasi", "/kontak", "/media-partner"].map(path => ({url: siteUrl + path})), ...entries.map(entry => ({url: siteUrl + publicationPath(entry.type,entry.slug), lastModified: entry.updated}))];
}
