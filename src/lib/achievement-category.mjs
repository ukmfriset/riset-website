// Existing documents may have only a textual/emoji badge, with no category field.
export function achievementCategory(item) {
  const category = String(item.category ?? '').trim().toLowerCase();
  const badge = String(item.badge ?? '').toLowerCase();
  const classify = (value) => {
    if (/internasional|international/.test(value)) return 'Internasional';
    if (/\bnasional\b|\bnational\b/.test(value)) return 'Nasional';
    if (/regional|kampus|lokal|provinsi/.test(value)) return 'Regional';
    return '';
  };
  return classify(category) || classify(badge);
}
