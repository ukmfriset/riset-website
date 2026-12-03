export type Language = 'id' | 'en';
export const dictionary: Readonly<Record<string,string>>;
export function translate(language: Language, text: string): string;
export function normalizeLanguage(value: unknown): Language;
