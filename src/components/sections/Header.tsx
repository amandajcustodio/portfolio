"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { LuMenu, LuX } from "react-icons/lu";
import LanguageSelect from "@/components/ui/LanguageSelect";
import Logo from "@/components/ui/Logo";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { cvFileName, profile } from "@/data/portfolio";
import { useLocale } from "@/lib/preferences";

const sections = ["home", "about", "skills", "projects", "contact"] as const;
type SectionId = (typeof sections)[number];

export default function Header({ hasCv }: { hasCv: boolean }) {
  const { t, locale } = useLocale();
  const [active, setActive] = useState<SectionId>("home");
  const [menuOpen, setMenuOpen] = useState(false);

  // Active item = section in the middle of the screen; also on resize, since sections change height
  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const middle = window.innerHeight / 2;
        let current: SectionId = "home";
        for (const id of sections) {
          const top = document.getElementById(id)?.getBoundingClientRect().top;
          if (top !== undefined && top <= middle) current = id;
        }
        setActive(current);
      });
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", update);
    };
  }, []);

  const links = sections.map((id) => ({ id, label: t.nav[id] }));

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-5 lg:px-10 lg:pt-12">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-[1360px] items-center justify-between gap-4 rounded-full border border-white/5 px-5 py-2.5 backdrop-blur-xl sm:px-8 lg:px-14 lg:py-3.5"
        style={{ background: "var(--nav-bg)" }}
      >
        <div className="flex items-center gap-10 lg:gap-20">
        <a href="#home" aria-label={profile.name} className="transition-opacity hover:opacity-80">
          <Logo className="h-8 w-auto overflow-visible lg:h-10" />
        </a>

        <ul className="hidden items-center gap-8 text-sm uppercase md:flex lg:gap-10">
          {links.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active === id ? "true" : undefined}
                className={`relative py-2 transition-colors hover:text-pink-150 ${
                  active === id ? "text-foreground light:text-pink-150" : ""
                }`}
              >
                {label}
                {active === id && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute -bottom-2 left-1/2 h-[3px] w-9 -translate-x-1/2 rounded-full bg-pink-150"
                  />
                )}
              </a>
            </li>
          ))}
        </ul>
        </div>

        <div className="flex items-center gap-2 sm:gap-4">
          <div className="hidden sm:block">
            <ThemeToggle />
          </div>
          {hasCv && (
          <a
            href={profile.cv[locale]}
            download={cvFileName(locale)}
            className="hidden rounded-full bg-[var(--button-dark)] px-5 py-2.5 text-lg font-semibold text-white transition hover:shadow-[0_0_20px_rgb(242_55_246/0.45)] sm:block lg:text-xl"
          >
            {t.header.downloadCv}
          </a>
          )}
          <LanguageSelect />
          <button
            type="button"
            className="rounded-full p-2 md:hidden"
            aria-label={menuOpen ? t.header.closeMenu : t.header.openMenu}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? <LuX className="size-6" /> : <LuMenu className="size-6" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="mx-auto mt-2 max-w-[1360px] rounded-3xl border border-white/10 p-5 backdrop-blur-xl md:hidden"
            style={{ background: "var(--nav-bg)" }}
          >
            <ul className="flex flex-col gap-1 text-lg">
              {links.map(({ id, label }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={() => setMenuOpen(false)}
                    className={`block rounded-xl px-3 py-2 uppercase ${
                      active === id ? "text-pink-150" : ""
                    }`}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4">
              <ThemeToggle />
              {hasCv && (
                <a
                  href={profile.cv[locale]}
                  download={cvFileName(locale)}
                  className="rounded-full bg-[var(--button-dark)] px-5 py-2 font-semibold text-white"
                >
                  {t.header.downloadCv}
                </a>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
