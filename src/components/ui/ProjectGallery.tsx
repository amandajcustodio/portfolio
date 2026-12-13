"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useState } from "react";
import { LuChevronLeft, LuChevronRight, LuCircleX } from "react-icons/lu";
import type { Project } from "@/data/portfolio";
import { format } from "@/i18n/dictionaries";
import { useLocale } from "@/lib/preferences";
import { useDialog } from "@/lib/useDialog";

export default function ProjectGallery({ project, onClose }: { project: Project; onClose: () => void }) {
  const { t } = useLocale();
  const ref = useDialog<HTMLDivElement>(onClose);
  const [[index, direction], setState] = useState([0, 0]);
  const total = project.images.length;

  const go = (step: number) => setState(([i]) => [(i + step + total) % total, step]);

  return (
    <motion.div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label={project.name}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onKeyDown={(e) => {
        if (total < 2) return;
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
      className="fixed inset-0 z-[60] flex flex-col items-center justify-center gap-6 bg-black/90 p-4 backdrop-blur-sm"
    >
      <div className="relative flex w-full max-w-6xl items-center gap-2 sm:gap-6">
        {total > 1 && (
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label={t.projects.previous}
            className="shrink-0 text-pink-200 transition hover:scale-110"
          >
            <LuChevronLeft className="size-10 stroke-[3] sm:size-14" />
          </button>
        )}

        <div className="relative aspect-[2.1/1] w-full overflow-hidden">
          <AnimatePresence initial={false} custom={direction} mode="popLayout">
            <motion.div
              key={index}
              custom={direction}
              initial={{ opacity: 0, x: direction * 80 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -80 }}
              transition={{ duration: 0.35 }}
              className="absolute inset-0"
            >
              <Image
                src={project.images[index]}
                alt={`${project.name} (${index + 1}/${total})`}
                fill
                sizes="(min-width: 1152px) 1152px, 100vw"
                className="object-contain"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {total > 1 && (
          <button
            type="button"
            onClick={() => go(1)}
            aria-label={t.projects.next}
            className="shrink-0 text-pink-200 transition hover:scale-110"
          >
            <LuChevronRight className="size-10 stroke-[3] sm:size-14" />
          </button>
        )}
      </div>

      {total > 1 && (
        <div className="flex items-center gap-5">
          {project.images.map((src, i) => (
            <button
              key={src}
              type="button"
              aria-label={format(t.projects.goToImage, { n: i + 1 })}
              aria-current={i === index}
              onClick={() => setState([i, i > index ? 1 : -1])}
              className={`grid size-5 place-items-center rounded-full border-2 border-pink-200 transition ${
                i === index ? "bg-pink-200" : ""
              }`}
            >
              {i !== index && <span className="size-1.5 rounded-full bg-pink-200" />}
            </button>
          ))}
        </div>
      )}

      <button
        type="button"
        onClick={onClose}
        aria-label={t.projects.close}
        className="text-pink-200 transition hover:rotate-90"
      >
        <LuCircleX className="size-11 stroke-[2.5]" />
      </button>
    </motion.div>
  );
}
