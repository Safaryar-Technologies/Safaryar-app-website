import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";

import Providers from "@/components/Providers";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LocaleBadge from "@/components/LocaleBadge";

import { locales, type AppLocale } from "@/i18n/locales";

// ✅ Required for static export (output: "export")
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

function isAppLocale(locale: string): locale is AppLocale {
  return (locales as readonly string[]).includes(locale);
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isAppLocale(locale)) {
    notFound();
  }

  const messages = await getMessages({ locale });
  const dir = locale === "en" ? "ltr" : "rtl";

  return (
    <Providers>
      <NextIntlClientProvider locale={locale} messages={messages}>
        <div lang={locale} dir={dir} className="min-h-dvh">
          <Navbar locale={locale} />
          <LocaleBadge />
          {children}
          <Footer locale={locale} />
        </div>
      </NextIntlClientProvider>
    </Providers>
  );
}
