import { getPrestasiData } from "@/sanity/lib/achievements";
import { listContent } from "@/sanity/lib/content";
import { getSettings } from "@/lib/settings";
import { officialProfiles } from "@/lib/organization-identity.mjs";

// Public, read-only projection of the same data used by the official website.
export const revalidate = 60;
export async function GET() {
  const [achievements, works, settings] = await Promise.allSettled([
    getPrestasiData(), listContent("work"), getSettings(),
  ]);
  if (achievements.status === "rejected" || works.status === "rejected" || settings.status === "rejected") {
    return Response.json({ error: "Public content temporarily unavailable" }, { status: 503, headers: { "Cache-Control": "no-store" } });
  }
  const { organization, email, whatsapp, address, instagram } = settings.value;
  return Response.json({
    version: 1,
    achievements: achievements.value.map(({ title, name, badge, info, category, date }) => ({ title, name, badge, info, category, date })),
    works: works.value.items.map(({ title, author, category, kind, slug, date, excerpt }) => ({ title, author, category, kind, slug, date, excerpt })),
    organization: { name: organization, email, whatsapp, address, profiles: [instagram, ...officialProfiles.filter(url => !url.includes("instagram.com/"))] },
  });
}
