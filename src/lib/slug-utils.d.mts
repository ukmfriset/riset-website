export function normalizeSlug(value: unknown): string;
export function publicationPath(kind: string, slug: string): string;
export function slugCandidates(value: unknown): string[];
export function matchLegacySlug(rows: {slug:string;aliases?:string[]}[], value:string): string|null;
