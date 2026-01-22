import { createNavigation } from "next-intl/navigation";

export const { Link, useRouter, usePathname } = createNavigation({
  locales: ["en", "fa", "ps"],
  defaultLocale: "en",
});
