"use client";

import { motion } from "motion/react";
import { SiWhatsapp } from "react-icons/si";
import { profile } from "@/data/portfolio";
import { useLocale } from "@/lib/preferences";

export default function WhatsAppButton() {
  const { t } = useLocale();
  const href = `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(t.whatsapp.message)}`;

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.whatsapp.label}
      initial={{ opacity: 0, scale: 0.5, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1, type: "spring", stiffness: 260, damping: 18 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      className="group fixed bottom-5 right-5 z-30 flex items-center sm:bottom-8 sm:right-8"
    >
      <span className="pointer-events-none mr-3 hidden translate-x-2 whitespace-nowrap rounded-full bg-surface px-4 py-2 text-sm font-medium text-foreground opacity-0 shadow-lg ring-1 ring-foreground/10 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 sm:block">
        {t.whatsapp.tooltip}
      </span>

      <span className="relative grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgb(37_211_102/0.45)] sm:size-16">
        <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-[#25D366]/40 [animation-duration:2.8s]" />
        <SiWhatsapp className="relative size-7 sm:size-8" aria-hidden />
      </span>
    </motion.a>
  );
}
