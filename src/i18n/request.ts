import { getRequestConfig } from "next-intl/server";

const locales = ["en", "fa", "ps"] as const;
type AppLocale = (typeof locales)[number];

export default getRequestConfig(async ({ locale }) => {
  const safeLocale: AppLocale = locales.includes(locale as AppLocale)
    ? (locale as AppLocale)
    : "en";

  return {
    locale: safeLocale,
    messages: (await import(`../messages/${safeLocale}.json`)).default,
  };
});
