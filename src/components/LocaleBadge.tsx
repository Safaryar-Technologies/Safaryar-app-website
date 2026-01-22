import { getLocale } from "next-intl/server";

export default async function LocaleBadge() {
  const locale = await getLocale();
  return (
    <div className="fixed bottom-4 right-4 z-50 rounded-xl border border-app bg-card px-3 py-2 text-xs font-semibold">
      locale = <span className="text-[rgb(var(--primary))]">{locale}</span>
    </div>
  );
}
