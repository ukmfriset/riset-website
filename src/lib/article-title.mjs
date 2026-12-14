// Count Unicode code points after trimming and collapsing whitespace.
export function articleTitleTier(title) {
  const length = Array.from(title.trim().replace(/\s+/gu, ' ')).length;
  return length <= 40 ? 'short' : length <= 80 ? 'medium' : length <= 120 ? 'long' : 'extra-long';
}
