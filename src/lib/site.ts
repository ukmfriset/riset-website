const configured = (process.env.NEXT_PUBLIC_SITE_URL || "https://ukmfriset.or.id").replace(/\/+$/, "");
const url = new URL(configured);
if (!['http:','https:'].includes(url.protocol) || url.username || url.password || url.pathname !== '/' || url.search || url.hash) throw new Error('NEXT_PUBLIC_SITE_URL must be an absolute HTTP(S) origin');
export const siteUrl = url.origin;
