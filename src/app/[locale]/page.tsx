import Container from "@/components/Container";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import type { AppLocale } from "@/i18n/locales";
import ServicesCarousel from "@/components/ServicesCarousel";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: AppLocale }>;
}) {
  const { locale } = await params;

  // ✅ Works regardless of next-intl version
  const t = await getTranslations({ locale, namespace: "home" });

  // ✅ Play Store URL comes from translations (add "playStoreUrl" to en/fa/ps home)
  const playStoreUrl = t("playStoreUrl");

  return (
    <main className="bg-app">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-app">
        <div
          className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full opacity-30 blur-3xl"
          style={{ background: "rgb(var(--primary))" }}
        />
        <div
          className="pointer-events-none absolute -top-10 left-1/3 h-56 w-56 rounded-full opacity-25 blur-3xl"
          style={{ background: "rgb(var(--accent))" }}
        />

        <Container className="py-14 md:py-20">
          <div className="grid gap-10 md:grid-cols-2 md:items-center">
            <div className="space-y-6">
              <span
                className="inline-flex items-center rounded-full px-4 py-1 text-sm font-semibold"
                style={{ background: "rgb(var(--accent))", color: "#000" }}
              >
                {t("badge")}
              </span>

              <h1 className="text-4xl font-extrabold leading-tight md:text-6xl">
                {t("title")}
              </h1>

              <p className="text-base leading-relaxed text-muted md:text-lg">
                {t("subtitle")}
              </p>

              <div className="flex flex-col gap-3 sm:flex-row">
                {/* ✅ Download now opens Play Store */}
                <a
                  href={playStoreUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center rounded-2xl px-6 py-3 font-bold text-white hover:opacity-95"
                  style={{ background: "rgb(var(--primary))" }}
                >
                  {t("ctaPrimary")}
                </a>

                <a
                  href="#how"
                  className="inline-flex items-center justify-center rounded-2xl border border-app bg-card px-6 py-3 font-bold hover:opacity-90"
                >
                  {t("ctaSecondary")}
                </a>
              </div>
            </div>

            {/* Right preview card */}
            <div className="rounded-2xl border border-app bg-card p-6 shadow-sm">
              <div className="flex items-center gap-4">
                <Image
                  src="/brand/icon.png"
                  alt="App Icon"
                  width={64}
                  height={64}
                  className="rounded-2xl"
                />
                <div>
                  <div className="text-lg font-extrabold">
                    {t("previewTitle")}
                  </div>
                  <div className="text-sm text-muted">
                    {t("previewSubtitle")}
                  </div>
                </div>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-app bg-app p-4">
                  <div className="text-sm font-bold">{t("kpi1Title")}</div>
                  <div className="mt-1 text-sm text-muted">{t("kpi1Text")}</div>
                </div>
                <div className="rounded-2xl border border-app bg-app p-4">
                  <div className="text-sm font-bold">{t("kpi2Title")}</div>
                  <div className="mt-1 text-sm text-muted">{t("kpi2Text")}</div>
                </div>
                <div className="rounded-2xl border border-app bg-app p-4">
                  <div className="text-sm font-bold">{t("kpi3Title")}</div>
                  <div className="mt-1 text-sm text-muted">{t("kpi3Text")}</div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* SERVICES */}
      <section id="services" className="border-b border-app">
        <Container className="py-12 md:py-16">
          <h2 className="text-2xl font-extrabold md:text-3xl">
            {t("servicesTitle")}
          </h2>
          <p className="mt-3 max-w-2xl text-muted">{t("servicesSubtitle")}</p>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              { title: t("svcFlightsTitle"), text: t("svcFlightsText") },
              { title: t("svcBusTitle"), text: t("svcBusText") },
              { title: t("svcHotelsTitle"), text: t("svcHotelsText") },
            ].map((card) => (
              <div
                key={card.title}
                className="rounded-2xl border border-app bg-card p-6 hover:shadow-sm transition"
              >
                <div className="text-lg font-extrabold">{card.title}</div>
                <div className="mt-2 text-sm leading-relaxed text-muted">
                  {card.text}
                </div>
              </div>
            ))}
          </div>

          {/* NEW: Services images carousel */}
          <ServicesCarousel />
        </Container>
      </section>

      {/* HOW */}
      <section id="how" className="border-b border-app">
        <Container className="py-12 md:py-16">
          <h2 className="text-2xl font-extrabold md:text-3xl">
            {t("howTitle")}
          </h2>
          <p className="mt-3 max-w-2xl text-muted">{t("howSubtitle")}</p>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              {
                step: "01",
                title: t("how1Title"),
                text: t("how1Text"),
                img: "/screens/how-1.jpeg",
              },
              {
                step: "02",
                title: t("how2Title"),
                text: t("how2Text"),
                img: "/screens/how-2.jpeg",
              },
              {
                step: "03",
                title: t("how3Title"),
                text: t("how3Text"),
                img: "/screens/how-3.jpeg",
              },
            ].map((s) => (
              <div
                key={s.step}
                className="rounded-2xl border border-app bg-card p-6"
              >
                <div
                  className="text-sm font-extrabold"
                  style={{ color: "rgb(var(--accent))" }}
                >
                  {s.step}
                </div>

                <div className="mt-2 text-lg font-extrabold">{s.title}</div>

                <div className="mt-2 text-sm leading-relaxed text-muted">
                  {s.text}
                </div>

                {/* Screenshot */}
                <div className="mt-5 overflow-hidden rounded-2xl border border-app bg-app">
                  <div className="relative aspect-[9/16] w-full">
                    <Image
                      src={s.img}
                      alt={s.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 420px"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ABOUT */}
      <section id="about" className="border-b border-app">
        <Container className="py-12 md:py-16">
          <div className="grid gap-8 md:grid-cols-[auto,1fr] md:items-center">
            {/* Logo */}
            <div className="mx-auto md:mx-0">
              <div className="flex h-28 w-28 items-center justify-center rounded-2xl border border-app bg-card shadow-sm">
                <Image
                  src="/brand/icon.png"
                  alt="Quick Prime Logistics Logo"
                  width={80}
                  height={80}
                  className="rounded-xl"
                />
              </div>
            </div>

            {/* Text */}
            <div>
              <h2 className="text-2xl font-extrabold md:text-3xl">
                {t("aboutTitle")}
              </h2>
              <p className="mt-3 max-w-3xl text-muted leading-relaxed">
                {t("aboutText")}
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* DOWNLOAD */}
      <section id="download">
        <Container className="py-12 md:py-16">
          <div className="rounded-2xl border border-app bg-card p-8">
            <h2 className="text-2xl font-extrabold md:text-3xl">
              {t("downloadTitle")}
            </h2>
            <p className="mt-3 max-w-2xl text-muted">{t("downloadSubtitle")}</p>

            {/* ✅ Download button opens Play Store */}
            <a
              href={playStoreUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex rounded-2xl px-6 py-3 font-extrabold text-black hover:opacity-95"
              style={{ background: "rgb(var(--accent))" }}
            >
              {t("downloadCta")}
            </a>
          </div>
        </Container>
      </section>
    </main>
  );
}
