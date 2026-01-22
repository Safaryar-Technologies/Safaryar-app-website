import Container from "./Container";
import { getTranslations } from "next-intl/server";
import type { AppLocale } from "@/i18n/locales";

export default async function Footer({ locale }: { locale: AppLocale }) {
  const t = await getTranslations({ locale, namespace: "footer" });

  return (
    <footer className="mt-16 border-t border-app">
      <Container className="py-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="text-sm font-extrabold">{t("brand")}</div>
            <div className="mt-2 text-sm text-muted">{t("text")}</div>
          </div>

          <div className="text-sm text-muted">
            © {new Date().getFullYear()} {t("brand")} — {t("rights")}
          </div>
        </div>
      </Container>
    </footer>
  );
}
