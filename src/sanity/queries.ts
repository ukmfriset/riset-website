import {publicationPath} from "@/lib/slug-utils.mjs";
// Lokasi: src/sanity/queries.ts

import { client } from './client';

export async function getPuisiData() {
  const query = `*[_type == "puisi" && defined(slug.current) && slug.current != ""] | order(date desc) {
    "id": slug.current,
    title,
    author,
    editor,
    date,
    source,
    excerpt,
    content,
    "link": "/puisi/" + slug.current
  }`;
  
  const items = await client.fetch(query, {}, {
    next: { revalidate: 60 }
  });
  return items.map((item: {id:string; [key:string]:unknown})=>({...item,link:publicationPath("puisi",item.id)}));
}

// Nanti kamu juga bisa menambahkan getNewsData(), getCerpenData(), dll di file ini.