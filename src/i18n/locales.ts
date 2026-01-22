export const locales = ["en", "fa", "ps"] as const;
export type AppLocale = (typeof locales)[number];
