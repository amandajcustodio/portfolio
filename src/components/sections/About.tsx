"use client";

import { motion } from "motion/react";
import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import RichText from "@/components/ui/RichText";
import { useLocale, useTheme } from "@/lib/preferences";

export default function About() {
  const { t } = useLocale();
  const { theme } = useTheme();
  const [first, ...rest] = t.about.title.split(" ");

  return (
    <section id="about" className="relative isolate overflow-x-clip py-24 lg:py-32">
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="glow -left-40 bottom-0 size-[480px] opacity-60" style={{ background: "var(--glow-4)" }} />
        <div className="glow -right-40 top-1/3 size-[560px]" style={{ background: "var(--glow-2)" }} />
        <div className="dot-grid absolute bottom-24 right-0 h-36 w-72 opacity-80" />
      </div>

      <div className="relative mx-auto grid max-w-[1280px] items-center gap-12 px-6 lg:grid-cols-[1fr_1.05fr] lg:px-20">
        <Reveal from="left" className="relative mx-auto w-full max-w-[540px] lg:mt-20">
          <div className="relative aspect-square overflow-hidden rounded-full shadow-[0_0_80px_rgb(61_76_255/0.35)]">
            <Image
              src={theme === "light" ? "/images/about-light.jpg" : "/images/about-dark.jpg"}
              alt={t.about.imageAlt}
              fill
              sizes="(min-width: 1024px) 540px, 90vw"
              className="object-cover"
            />
          </div>
          <motion.div
            aria-hidden
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="glass-sphere absolute bottom-0 left-0 size-20 rounded-full sm:size-28"
          />
        </Reveal>

        <div className="lg:-ml-48">
          <Reveal className="relative z-10 flex items-start gap-10">
            <h2 className="font-display text-7xl font-medium leading-[0.82] tracking-[0.06em] sm:text-8xl lg:text-[9rem]">
              {first}
              {rest.length > 0 && (
                <>
                  <br />
                  {rest.join(" ")}
                </>
              )}
            </h2>
            <motion.svg
              aria-hidden
              viewBox="0 0 150 80"
              className="mt-6 hidden w-36 shrink-0 text-pink-200 sm:block lg:mt-14 lg:ml-12"
              animate={{ x: [0, 14, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            >
              <path d="M0 40h140M100 8l40 32-40 32" fill="none" stroke="currentColor" strokeWidth="10" />
            </motion.svg>
          </Reveal>

          <Reveal delay={0.15} className="mt-10 lg:ml-[13.5rem] lg:mt-16">
            <div className="space-y-4 text-base leading-[1.95] tracking-wide lg:text-lg">
              {t.about.text.map((paragraph) => (
                <p key={paragraph}>
                  <RichText text={paragraph} />
                </p>
              ))}
            </div>
            <a
              href="#contact"
              className="gradient-button mt-12 inline-block rounded-full px-8 py-3 text-xl font-semibold"
            >
              {t.about.contactMe}
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
