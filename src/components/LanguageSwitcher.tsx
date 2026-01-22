"use client";

const locales = [
  { code: "ps", label: "PS" },
  { code: "fa", label: "DR" },
  { code: "en", label: "EN" },
] as const;

export default function LanguageSwitcher({ locale }: { locale: string }) {
  return (
    <div className="inline-flex overflow-hidden rounded-xl border border-app bg-card">
      {locales.map((l) => {
        const active = l.code === locale;
        return (
          <a
            key={l.code}
            href={`/${l.code}`}
            className={[
              "px-3 py-2 text-sm font-semibold transition",
              active
                ? "bg-[rgb(var(--primary))] text-white"
                : "hover:bg-black/5 dark:hover:bg-white/10",
            ].join(" ")}
          >
            {l.label}
          </a>
        );
      })}
    </div>
  );
}
