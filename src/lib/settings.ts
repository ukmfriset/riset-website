import {DEFAULT_PERIOD,normalizePeriod} from "./leadership.mjs";
import {cache} from 'react';
import {highlightDefaults,normalizeHighlight,type HighlightSettings} from './highlight-utils.mjs';
import {client} from '@/sanity/client';
import {safeHttps} from '@/lib/list-utils.mjs';
const defaults={activePeriod:DEFAULT_PERIOD as string,organization:'UKM-F RISET FISIB UTM',email:'halo@ukmfriset.or.id',whatsapp:'6285161153723',address:'',instagram:'https://www.instagram.com/ukmfriset',registration:'https://tongsis.ukmfriset.or.id',highlight:highlightDefaults as HighlightSettings};
export type SiteSettings=typeof defaults;
export const getSettings=cache(async ():Promise<SiteSettings>=>{
 try {const s=await client.fetch<Partial<SiteSettings>|null>(`*[_type=="siteSettings" && _id=="siteSettings"][0]{organization,email,whatsapp,address,instagram,registration,highlight,activePeriod}`,{},{next:{revalidate:60,tags:['settings']}});
 return {activePeriod:normalizePeriod(s?.activePeriod),organization:s?.organization||defaults.organization,email:s?.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s.email)?s.email:defaults.email,whatsapp:s?.whatsapp && /^62[0-9]{8,14}$/.test(s.whatsapp)?s.whatsapp:defaults.whatsapp,address:s?.address||'',instagram:safeHttps(s?.instagram,defaults.instagram),registration:safeHttps(s?.registration,defaults.registration),highlight:normalizeHighlight(s?.highlight)};
 }catch(e){console.error('Site settings unavailable',e);return defaults;}
});
