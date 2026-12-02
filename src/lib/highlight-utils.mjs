import {publicationPath} from "./slug-utils.mjs";
const months = ['januari','februari','maret','april','mei','juni','juli','agustus','september','oktober','november','desember'];
const DAY = 86400000;
export const highlightDefaults = Object.freeze({enabled:true, announcementDays:30, badgeDays:7, limit:5, intervalSeconds:5});
export function normalizeHighlight(value) {
  const number = (key,min,max) => Number.isInteger(value?.[key]) && value[key]>=min && value[key]<=max ? value[key] : highlightDefaults[key];
  return {enabled: value?.enabled !== false, announcementDays:number('announcementDays',1,90), badgeDays:number('badgeDays',1,30), limit:number('limit',1,10), intervalSeconds:number('intervalSeconds',3,30)};
}
export function dateDay(value) {
  if (typeof value !== 'string') return null;
  const text=value.trim().toLowerCase();
  const iso=/^(\d{4})-(\d{2})-(\d{2})$/.exec(text);
  const legacy=/^(\d{1,2})\s+([a-z]+)\s+(\d{4})$/.exec(text);
  let y,m,d;
  if (iso) {y=+iso[1];m=+iso[2];d=+iso[3];}
  else if (legacy) {y=+legacy[3];m=months.indexOf(legacy[2])+1;d=+legacy[1];}
  else return null;
  if (y<1900 || y>9999 || m<1 || m>12 || d<1 || d>31) return null;
  const date=new Date(Date.UTC(y,m-1,d));
  return date.getUTCFullYear()===y && date.getUTCMonth()===m-1 && date.getUTCDate()===d ? date.getTime()/DAY : null;
}
export function jakartaDay(now) { return Math.floor((now+7*3600000)/DAY); }
export function publicationDay(row) { return dateDay(row.publishedAt) ?? dateDay(row.sortDate) ?? dateDay(row.date); }
export function isRecent(day,now,days) { return day!==null && day<=jakartaDay(now) && jakartaDay(now)-day<=days; }
export function selectHighlights(rows,now,days) {
  const labels={news:'Berita',artikel:'Artikel',essay:'Essay',cerpen:'Cerpen',puisi:'Puisi'};
  return rows.flatMap(row=>{
    const day=publicationDay(row);
    if (!Object.hasOwn(labels,row.kind) || typeof row.slug!=='string' || !row.slug.trim() || /[\/\\]/.test(row.slug) || typeof row.title!=='string' || !row.title.trim() || !isRecent(day,now,days)) return [];
    return [{day,kind:row.kind,title:row.title.trim(),label:labels[row.kind],link:publicationPath(row.kind,row.slug)}];
  }).sort((a,b)=>b.day-a.day || a.link.localeCompare(b.link));
}
