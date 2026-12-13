"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { LuChevronUp } from "react-icons/lu";
import Flag from "@/components/ui/Flag";
import { dictionaries, locales } from "@/i18n/dictionaries";
import { useLocale } from "@/lib/preferences";

export default function LanguageSelect() {
  const { locale, setLocale, t } = useLocale();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${t.header.language}: ${t.languageName}`}
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-1 rounded-full p-1"
      >
        <Flag locale={locale} />
        <LuChevronUp
          aria-hidden
          className={`size-4 transition-transform duration-300 ${open ? "" : "rotate-180"}`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            aria-label={t.header.language}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="absolute right-0 top-[calc(100%+0.75rem)] w-36 overflow-hidden rounded-lg border text-sm text-white shadow-xl"
            style={{ background: "var(--menu-bg)", borderColor: "var(--menu-border)" }}
          >
            {locales.map((l) => (
              <li key={l} role="option" aria-selected={l === locale}>
                <button
                  type="button"
                  onClick={() => {
                    setLocale(l);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center gap-2 border-b px-3 py-2 text-left transition-colors last:border-b-0 hover:bg-white/10 ${
                    l === locale ? "bg-white/15 font-semibold" : ""
                  }`}
                  style={{ borderColor: "var(--menu-border)" }}
                >
                  <Flag locale={l} className="size-5" />
                  {dictionaries[l].languageName}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
