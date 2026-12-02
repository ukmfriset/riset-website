import {publicationPath} from "@/lib/slug-utils.mjs";
import { client } from '@/sanity/client';

export async function getNewsData() {
  const query = `*[_type == "news" && defined(slug.current) && slug.current != ""] | order(date desc) {
    "id": slug.current,
    title,
    date,
    author,
    role,
    category,
    "image": image.asset->url,
    excerpt,
    "content": coalesce(pt::text(content[0...2]), ""),
    tagBg,
    tagText,
    "link": "/berita/" + slug.current
  }`;
  
  const items = await client.fetch(query, {}, { next: { revalidate: 60 } });
  return items.map((item: {id:string; [key:string]:unknown})=>({...item,link:publicationPath("news",item.id)}));
}