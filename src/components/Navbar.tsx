import Image from "next/image";
import Container from "./Container";
import ThemeToggle from "./ThemeToggle";
import LanguageSwitcher from "./LanguageSwitcher";
import { getTranslations } from "next-intl/server";
import type { AppLocale } from "@/i18n/locales";

export default async function Navbar({ locale }: { locale: AppLocale }) {
  const t = await getTranslations({ locale, namespace: "nav" });

  return (
    <header className="sticky top-0 z-50 border-b border-app bg-app/80 backdrop-blur">
      <Container className="flex items-center justify-between py-3">
        {/* Brand */}
        <a href={`/${locale}`} className="flex items-center gap-3">
          <Image
            src="/brand/icon.png"
            alt="Logo"
            width={38}
            height={38}
            className="rounded-xl"
            priority
          />
          <div className="leading-tight">
            <div className="text-sm font-extrabold">{t("brand")}</div>
            <div className="text-xs text-muted">{t("tagline")}</div>
          </div>
        </a>

        {/* Navigation */}
        <nav className="hidden items-center gap-6 md:flex">
          <a
            className="text-sm text-muted hover:text-[rgb(var(--primary))]"
            href="#services"
          >
            {t("services")}
          </a>

          <a
            className="text-sm text-muted hover:text-[rgb(var(--primary))]"
            href="#how"
          >
            {t("how")}
          </a>

          <a
            className="text-sm text-muted hover:text-[rgb(var(--primary))]"
            href="#about"
          >
            {t("about")}
          </a>

          {/* ✅ Scroll to download section */}
          <a
            href="#download"
            className="text-sm font-semibold text-[rgb(var(--accent))] hover:opacity-90"
          >
            {t("download")}
          </a>
        </nav>

        {/* Controls */}
        <div className="flex items-center gap-2">
          <LanguageSwitcher locale={locale} />
          <ThemeToggle />
        </div>
      </Container>
    </header>
  );
}
