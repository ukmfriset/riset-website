export type Language = 'id' | 'en' | 'mad' | 'jv';
export const dictionary: Readonly<Record<string,string>>;
export function translate(language: Language, text: string): string;
export function normalizeLanguage(value: unknown): Language;
