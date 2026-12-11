import {publicationPath} from "@/lib/slug-utils.mjs";
import { client } from '@/sanity/client';
import { pageBounds, parseList, type ListParams } from '@/lib/list-utils.mjs';
import { orderedPublicationPage, type PublicationIndexRow } from "@/lib/publication-order.mjs";
export type ContentCard = {id:string;slug:string;title:string;date:string;author:string;role:string;category:string;image:string;imageAlt:string;excerpt:string;content:string;link:string;kind:string};
const types = ['news','essay','artikel','cerpen','puisi'];
const projection = `{ "id":slug.current, "slug":slug.current, "kind":_type, "title":coalesce(title,"Tanpa Judul"), "date":coalesce(date,""), "author":coalesce(author,select(_type == "news" => "Tim Infokom", "Anonim")), "role":coalesce(role,"Media & Publikasi"), "category":select(_type == "news" => coalesce(category,"Berita Acara"), _type == "essay" => "Essay", _type == "artikel" => "Artikel", _type == "cerpen" => "Cerpen", "Puisi"), "image":coalesce(image.asset->url,""), "imageAlt":coalesce(image.alt,title,""), "excerpt":coalesce(excerpt,""), "content":coalesce(pt::text(content[0...2]),""), "link":select(_type == "news" => "/berita/"+slug.current, "/karya/"+_type+"/"+slug.current) }`;
const filter = `*[_type in $types && defined(slug.current) && slug.current != "" && ($category == "" || _type == $category) && ($q == "" || [title,author,excerpt,category,_type] match $pattern)]`;
const opts = {next:{revalidate:60,tags:['content']}};
export async function listContent(mode:'news'|'work'|'all',params:ListParams = {}) {
 const input = parseList(params,mode === 'work' ? 6 : 9);
 const args = {types:mode==='news'?['news']:mode==='work'?types.slice(1):types,category:mode==='work'?input.category:'',q:input.q,pattern:input.q.replace(/[*?]/g,' ').split(/\s+/).filter(Boolean).map(w=>w+'*').join(' ') || '__no_match__'};
 // Fetch only lightweight metadata before pagination; fetch full cards only for the selected page.
 const rows = await client.fetch<PublicationIndexRow[]>(`${filter}{"documentId":_id,"kind":_type,"slug":slug.current,"title":coalesce(title,"Tanpa Judul"),publishedAt,sortDate,date}`,args,opts);
 const total = rows.length;
 const bounds = pageBounds(input.page,total,input.size);
 const ids = orderedPublicationPage(rows,bounds.start,bounds.end);
 const cards = ids.length ? await client.fetch<(ContentCard & {documentId:string})[]>(`*[_id in $ids] ${projection.replace("{", '{ "documentId":_id,')}`,{ids},opts) : [];
 const byId = new Map(cards.map(({documentId,...card})=>[documentId,card]));
 const items = ids.flatMap(id=>{const card=byId.get(id);return card ? [card] : [];});
 return {items:items.map(item=>({...item,link:publicationPath(item.kind,item.slug),excerpt:item.excerpt?.trim() || (item.kind!=="news" && item.content ? item.content.slice(0,100)+(item.content.length>100?"...":"") : "")})),total,page:bounds.page,q:input.q,category:args.category,pages:bounds.pages};
}
export async function relatedContent(kind:string,slug:string,category:string) {
 const items = await client.fetch<ContentCard[]>(`*[_type == $kind && defined(slug.current) && slug.current != "" && slug.current != $slug] | order(select(category == $category => 1, 0) desc, _createdAt desc, _id asc)[0...3] ${projection}`,{kind,slug,category},opts);
 return items.map(item=>({...item,link:publicationPath(item.kind,item.slug)}));
}
