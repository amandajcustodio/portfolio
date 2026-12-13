"use client";

import { motion } from "motion/react";
import Reveal from "@/components/ui/Reveal";
import { skills } from "@/data/portfolio";
import { format } from "@/i18n/dictionaries";
import { useLocale } from "@/lib/preferences";

export default function Skills() {
  const { t } = useLocale();

  return (
    <section id="skills" className="relative isolate overflow-x-clip py-24 lg:py-32">
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="glow -left-60 top-1/4 size-[520px] opacity-70" style={{ background: "var(--glow-2)" }} />
        <div className="glow -left-20 bottom-0 size-[420px] opacity-70" style={{ background: "var(--glow-1)" }} />
      </div>

      <div className="mx-auto max-w-[1280px] px-6 lg:px-20">
        <Reveal>
          <h2 className="font-display text-6xl font-medium tracking-[0.06em] sm:text-7xl lg:text-[7.5rem] lg:leading-none">
            {t.skills.title}
          </h2>
        </Reveal>

        <ul className="mt-16 grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 lg:mt-24 lg:grid-cols-5 lg:gap-y-14">
          {skills.map(({ name, level, icon: Icon, color }, i) => (
            <motion.li
              key={name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: (i % 5) * 0.08 }}
              className="flex flex-col items-center"
            >
              <Icon
                aria-hidden
                className="size-14"
                style={{ color }}
              />
              <span className="mt-2 text-base text-muted">{name}</span>
              <div
                role="img"
                aria-label={format(t.skills.levelLabel, { level })}
                className="mt-4 flex gap-4"
              >
                {[1, 2, 3, 4, 5].map((dot) => (
                  <motion.span
                    key={dot}
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + dot * 0.06, type: "spring", stiffness: 400, damping: 18 }}
                    className={`size-4 rounded-full ${
                      dot <= level ? "bg-pink-200 shadow-[0_0_8px_rgb(255_0_255/0.6)]" : "bg-pink-250"
                    }`}
                  />
                ))}
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
