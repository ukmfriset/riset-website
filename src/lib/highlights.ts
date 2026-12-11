import {getPartnerHighlights} from "@/sanity/lib/partners";
import {partnerPath} from "@/lib/partner-policy.mjs";
import {dateDay,isRecent} from "./highlight-utils.mjs";
import { client } from '@/sanity/client';
import { selectHighlights, type HighlightSettings, type PublicationRow } from './highlight-utils.mjs';

export async function getHighlights(settings:HighlightSettings, now:number) {
  try {
    // Only lightweight metadata; legacy Indonesian dates are normalized in JS.
    const rows = await client.fetch<PublicationRow[]>(`*[_type in ["news","artikel","essay","cerpen","puisi"] && defined(slug.current) && slug.current != "" && !(_id in path("drafts.**"))]{"kind":_type,"slug":slug.current,title,publishedAt,sortDate,date}`,{}, {next:{revalidate:60,tags:['content']}});
    return selectHighlights(rows,now,Math.max(settings.announcementDays,settings.badgeDays));
  } catch (error) {
    console.error('Publication highlights unavailable',error);
    return [];
  }
}

// Keep the request timestamp and publication selection in the same server snapshot.
export async function getHighlightSnapshot(settings: HighlightSettings) {
  const generatedAt = Date.now();
  const [official,partners] = await Promise.all([getHighlights(settings, generatedAt),getPartnerHighlights(generatedAt,settings.badgeDays).catch(error=>{console.error('Partner highlights unavailable',error);return []})]);
  const highlights = [...official,...partners.flatMap(row=>{const day=dateDay(row.publishedAt);return day!==null&&isRecent(day,generatedAt,settings.badgeDays)?[{day,kind:row.kind,title:row.title,label:'Media Partner',link:partnerPath(row.kind,row.slug)}]:[]})];
  return { generatedAt, highlights };
}
