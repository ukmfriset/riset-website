export interface PrestasiItem {
  _id?: string;
  _createdAt?: string;
  badge: string;
  title: string;
  name: string;
  info: string;
  category?: string | null;
  date?: string | null;
}
export const STATIC_ACHIEVEMENTS: readonly Readonly<PrestasiItem>[];
export function achievementKey(item: {title?: unknown; name?: unknown}): string;
export function mergeAchievements(rows?: PrestasiItem[]): PrestasiItem[];
