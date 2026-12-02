export function normalizeSlug(value) {
  return typeof value === 'string' ? value.normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,200).replace(/-+$/g,'') : '';
}
export function publicationPath(kind,slug) {
  return (kind==='news'?'/berita/':`/karya/${kind}/`)+encodeURIComponent(slug);
}
export function slugCandidates(value) {
  if(typeof value!=='string'||!value||value.length>2000) return [];
  const out=[value];
  try { const decoded=decodeURIComponent(value); if(decoded!==value) out.push(decoded); } catch { /* literal percent */ }
  return out;
}
// Prefer literal matches; never guess when normalization matches multiple documents.
export function matchLegacySlug(rows, value) {
  const candidates=slugCandidates(value);
  const keys=new Set(candidates.map(normalizeSlug).filter(Boolean));
  const matches=rows.filter(row=>[row.slug,...(row.aliases||[])].some(s=>candidates.includes(s)||keys.has(normalizeSlug(s))));
  return matches.length===1?matches[0].slug:null;
}
