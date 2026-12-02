import {client} from '@/sanity/client';
import {slugCandidates,matchLegacySlug} from '@/lib/slug-utils.mjs';
const options={next:{revalidate:60,tags:['content']}};
export async function resolvePublicationSlug(kind:string,requested:string):Promise<string|null>{
  if(!['news','artikel','essay','cerpen','puisi'].includes(kind))return null;
  const candidates=slugCandidates(requested);
  for(const slug of candidates){
    const matches=await client.fetch<string[]>(`*[_type==$kind && slug.current==$slug][0...2].slug.current`,{kind,slug},options);
    if(matches.length===1)return matches[0];
    if(matches.length>1)return null;
  }
  if(!candidates.length)return null;
  const rows=await client.fetch<{slug:string;aliases?:string[]}[]>(`*[_type==$kind && defined(slug.current) && slug.current!='']{"slug":slug.current,"aliases":coalesce(slugAliases,[])}`,{kind},options);
  return matchLegacySlug(rows,requested);
}
