"use client";

import { useTheme } from "next-themes";

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  // During SSR/first render resolvedTheme can be undefined.
  // Render a stable button that still works when clicked.
  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="rounded-xl border border-app bg-card px-3 py-2 text-sm font-semibold hover:opacity-90"
      aria-label="Toggle theme"
      suppressHydrationWarning
    >
      {/* Render both icons; only CSS decides which is visible to avoid mismatch */}
      <span className="hidden dark:inline">☀️</span>
      <span className="inline dark:hidden">🌙</span>
    </button>
  );
}
