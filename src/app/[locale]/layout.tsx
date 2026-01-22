import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import Providers from "@/components/Providers";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LocaleBadge from "@/components/LocaleBadge";
import type { AppLocale } from "@/i18n/locales";

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: AppLocale }>;
}) {
  const { locale } = await params;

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
