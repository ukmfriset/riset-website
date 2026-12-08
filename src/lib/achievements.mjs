export const STATIC_ACHIEVEMENTS = Object.freeze([
  { badge: "🌍 Internasional", title: "Google Student Ambassador 2026", name: "Lia Nur Khasanah", info: "UKM-F Riset FISIB UTM", category: "Internasional" },
  { badge: "🏅 Nasional", title: "Juara Harapan 1 Festival KOMPAS 2025", name: "Lia Nur Khasanah", info: "UKM-F Riset FISIB UTM", category: "Nasional" },
  { badge: "🥉 Nasional", title: "Bronze Medal at NESCO 2 Malang 2026", name: "Isni Hosiyah Robbi", info: "UKM-F Riset FISIB UTM", category: "Nasional" },
  { badge: "🥉 Nasional", title: "Bronze Medal at IGNITE FUTURE FEST National Essay 2026", name: "Sofiatun Kholifah", info: "UKM-F Riset FISIB UTM", category: "Nasional" },
  { badge: "🎓 Kampus", title: "Juara 2 Mawapres Kategori Pratama FISIB", name: "Lucky Tri Kusuma", info: "UKM-F Riset FISIB UTM", category: "Regional" },
  { badge: "🎓 Kampus", title: "Juara 3 Mawapres Kategori Utama FISIB", name: "Rangga Prashagi", info: "UKM-F Riset FISIB UTM", category: "Regional" },
  { badge: "🎓 Kampus", title: "Juara Harapan 1 Mawapres Kategori Utama FISIB", name: "Muhammad", info: "UKM-F Riset FISIB UTM", category: "Regional" },
  { badge: "🌍 Internasional", title: "Juara 1 Lomba Poster Tingkat Internasional (Gold Medal) - Olimpiade Bimbingan dan Konseling XII 2026", name: "Fitri Sugi Ayuni", info: "UKM-F Riset FISIB UTM", category: "Internasional" },
  { badge: "🌍 Internasional", title: "Juara 2 Lomba Essai Tingkat Internasional (Silver Medal) - Olimpiade Bimbingan dan Konseling XII 2026", name: "Fitri Sugi Ayuni", info: "UKM-F Riset FISIB UTM", category: "Internasional" },
  { badge: "🎓 Kampus", title: "Best Personality - Duta Kampus Putra Potre UTM 2026", name: "Thoyyibatul Insani", info: "UKM-F Riset FISIB UTM", category: "Regional" },
  { badge: "🏆 Nasional", title: "1st Kejuaraan Nasional Cheerleading Team Premier All Star Jawa Timur", name: "Ibra Kusuma Dandi", info: "UKM-F Riset FISIB UTM", category: "Nasional" },
  { badge: "🏆 Nasional", title: "Lolos Pendanaan Simbelmawa 2026", name: "Margaretha Diah A.T & Rangga Prashagi", info: "UKM-F Riset FISIB UTM", category: "Nasional" }
].map(Object.freeze));
export function achievementKey(item) {
  const normalize = value => String(value ?? '').normalize('NFC').trim().replace(/\s+/g, ' ').toLowerCase();
  return JSON.stringify([normalize(item.title), normalize(item.name)]);
}
function timestamp(value) {
  const parsed = typeof value === 'string' ? Date.parse(value) : NaN;
  return Number.isFinite(parsed) ? parsed : -Infinity;
}
export function mergeAchievements(rows = []) {
  const seen = new Set();
  const sorted = rows.filter(item => item && typeof item.title === 'string' && item.title.trim() && typeof item.name === 'string' && item.name.trim() && !String(item._id ?? '').startsWith('drafts.') && !String(item._id ?? '').startsWith('versions.')).slice().sort((a,b) => {
    const ad = timestamp(a.date), bd = timestamp(b.date);
    if (ad !== bd) return ad > bd ? -1 : 1;
    const ac = timestamp(a._createdAt), bc = timestamp(b._createdAt);
    if (ac !== bc) return ac > bc ? -1 : 1;
    return String(a._id ?? '').localeCompare(String(b._id ?? ''));
  });
  return [...sorted, ...STATIC_ACHIEVEMENTS].filter(item => {
    const key = achievementKey(item);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  }).map(item => ({...item, badge: item.badge || '', info: item.info || 'UKM-F Riset FISIB UTM'}));
}
