export function parseList(params = {}, size = 9) {
  const first = v => Array.isArray(v) ? v[0] : v;
  const q = String(first(params.q) || '').trim().slice(0, 120);
  const raw = Number(first(params.page));
  const page = Number.isSafeInteger(raw) && raw > 0 ? Math.min(raw, 10000) : 1;
  const category = ['essay','artikel','cerpen','puisi'].includes(first(params.category)) ? first(params.category) : '';
  return {q, page, category, size};
}
export function pageBounds(page, total, size) {
  const pages = Math.max(1, Math.ceil(total / size));
  const current = Math.min(page, pages);
  return {page: current, pages, start: (current-1)*size, end: current*size};
}
export function listUrl(path, q, page, category = '') {
  const p = new URLSearchParams();
  const query = q.trim().slice(0, 120);
  if (query) p.set('q', query);
  if (category) p.set('category', category);
  if (page > 1) p.set('page', String(page));
  return path + (p.size ? '?' + p.toString() : '');
}
export function xmlEscape(value) { return String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c])); }
export function safeHttps(value, fallback) { try { const u = new URL(value); return u.protocol === 'https:' && !u.username && !u.password ? u.href : fallback; } catch { return fallback; } }
