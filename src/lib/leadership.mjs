export const DEFAULT_PERIOD = '2026';
export const DEPARTMENTS = Object.freeze(['BPH','POSDM','LITBANG','EDUKASI','INFOKOM','KWU','PR']);
export function validPeriod(value) { return typeof value === 'string' && /^[1-9][0-9]{3}$/.test(value); }
export function normalizePeriod(value) { return validPeriod(value) ? value : DEFAULT_PERIOD; }
const clean = value => typeof value === 'string' ? value.trim() : '';
const nameKey = value => clean(value).normalize('NFC').replace(/\s+/g,' ').toLowerCase();
export function selectTeam(staticTeam, rows, period) {
  const active = normalizePeriod(period);
  const groups = Object.fromEntries(DEPARTMENTS.map(div => [div, []]));
  const seen = new Set();
  for (const row of rows ?? []) {
    if (!row || (row.periode == null || row.periode === '' ? DEFAULT_PERIOD : row.periode) !== active) continue;
    const div = clean(row.divisi);
    if (!DEPARTMENTS.includes(div) || !clean(row.nama) || !clean(row.jabatan)) continue;
    const key = `${div}:${nameKey(row.nama)}`;
    if (seen.has(key)) continue;
    seen.add(key);
    groups[div].push({...row, nama:clean(row.nama), jabatan:clean(row.jabatan), prodi:clean(row.prodi), divisi:div});
  }
  if (active === DEFAULT_PERIOD && seen.size === 0) {
    for (const div of DEPARTMENTS) groups[div] = (staticTeam[div] ?? []).map(member => ({...member}));
  }
  const roles = ['ketua umum','wakil ketua umum','sekretaris umum 1','sekretaris umum 2','bendahara umum 1','bendahara umum 2'];
  const rank = (member, div) => {
    const role = nameKey(member.jabatan);
    const index = div === 'BPH' ? roles.indexOf(role) : -1;
    return index >= 0 ? index : member.isCo || /^co\b/.test(role) ? 10 : 20;
  };
  for (const div of DEPARTMENTS) groups[div].sort((a,b)=>rank(a,div)-rank(b,div));
  return groups;
}
export function mergeChairpersons(history, rows) {
  const years = new Map();
  for (const row of history) if (validPeriod(row.tahun) && clean(row.nama)) years.set(row.tahun,{...row});
  const seen = new Set();
  for (const row of rows ?? []) {
    if (!row || !validPeriod(row.tahun) || Number(row.tahun) < 2027 || !clean(row.nama) || seen.has(row.tahun)) continue;
    seen.add(row.tahun);
    // Historical hardcoded years remain authoritative; CMS adds later years.
    if (!years.has(row.tahun)) years.set(row.tahun,{...row, nama:clean(row.nama), prodi:clean(row.prodi)});
  }
  return [...years.values()].sort((a,b)=>Number(a.tahun)-Number(b.tahun));
}
