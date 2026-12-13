"use client";

import { LuCode } from "react-icons/lu";
import { profile } from "@/data/portfolio";
import { useLocale } from "@/lib/preferences";

export default function Footer() {
  const { t } = useLocale();

  return (
    <footer className="border-t border-foreground/10 py-8 text-center text-xs">
      <p className="flex items-center justify-center gap-1">
        <LuCode className="size-3.5 text-pink-150" aria-hidden />
        <span className="text-pink-150">{t.footer.codedBy}</span> {profile.name}
      </p>
    </footer>
  );
}
