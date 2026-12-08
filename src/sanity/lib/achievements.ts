import { client } from '@/sanity/client';
import { mergeAchievements, type PrestasiItem } from '@/lib/achievements.mjs';

export async function getPrestasiData(): Promise<PrestasiItem[]> {
  try {
    const rows = await client.fetch<PrestasiItem[]>(`*[_type == "prestasi"] | order(date desc, _createdAt desc, _id asc) {
      _id, _createdAt, date, badge, title, name, info, category
    }`, {}, { next: { revalidate: 60, tags: ["content"] } });
    return mergeAchievements(rows);
  } catch (error) {
    console.error("Achievements unavailable", error);
    return mergeAchievements();
  }
}
