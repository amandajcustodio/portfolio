"use client";

import { LuMoon, LuSun } from "react-icons/lu";
import { useLocale, useTheme } from "@/lib/preferences";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const { t } = useLocale();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={t.header.toggleTheme}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="flex items-center gap-1.5 rounded-full p-1 text-foreground"
    >
      <LuSun className="size-4" aria-hidden />
      <span className="relative h-4 w-8 rounded-full border-2 border-current">
        <span
          className={`absolute top-1/2 size-2 -translate-y-1/2 rounded-full bg-current transition-all duration-300 ${
            isDark ? "left-[calc(100%-0.6rem)]" : "left-0.5"
          }`}
        />
      </span>
      <LuMoon className="size-4" aria-hidden />
    </button>
  );
}
