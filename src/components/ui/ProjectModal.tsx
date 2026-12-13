"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useState } from "react";
import { createPortal } from "react-dom";
import {
  LuArrowLeft,
  LuArrowRight,
  LuExpand,
  LuGithub,
  LuGlobe,
  LuMoveDown,
  LuX,
} from "react-icons/lu";
import ProjectGallery from "@/components/ui/ProjectGallery";
import type { Project } from "@/data/portfolio";
import { format } from "@/i18n/dictionaries";
import { useLocale } from "@/lib/preferences";
import { useDialog } from "@/lib/useDialog";

type Props = {
  list: Project[]; // projects to navigate through (highlights, all or filtered)
  index: number;
  onNavigate: (index: number) => void;
  onClose: () => void;
};

export default function ProjectModal({
  list,
  index,
  onNavigate,
  onClose,
}: Props) {
  const { t, locale } = useLocale();
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [direction, setDirection] = useState(0);
  const ref = useDialog<HTMLDivElement>(onClose);

  const total = list.length;
  const project = list[index];
  const prev = list[(index - 1 + total) % total];
  const next = list[(index + 1) % total];
  const titleId = "project-modal-title";

  const go = (step: number) => {
    setDirection(step);
    onNavigate((index + step + total) % total);
  };

  // Portal: sections use `isolate`, which would keep the modal below the fixed header
  return createPortal(
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 overflow-y-auto p-3 backdrop-blur-sm sm:p-8"
        style={{ background: "var(--overlay)" }}
      >
        <div className="flex min-h-full items-center justify-center">
          <motion.div
            ref={ref}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            inert={galleryOpen}
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 260, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => {
              if (
                e.target instanceof HTMLElement &&
                e.target.closest("input, textarea")
              )
                return;
              if (total < 2) return;
              if (e.key === "ArrowRight") go(1);
              if (e.key === "ArrowLeft") go(-1);
            }}
            className="relative w-full max-w-5xl overflow-hidden rounded-3xl bg-surface text-foreground shadow-2xl"
          >
            <div className="flex items-center justify-between px-6 pt-5 sm:px-10 sm:pt-7">
              <p className="text-sm text-muted" aria-live="polite">
                {total > 1
                  ? format(t.projects.counter, { n: index + 1, total })
                  : ""}
              </p>
              <button
                type="button"
                onClick={onClose}
                aria-label={t.projects.close}
                className="rounded-full p-1 transition hover:rotate-90 hover:text-pink-150"
              >
                <LuX className="size-7" />
              </button>
            </div>

            <AnimatePresence mode="wait" initial={false} custom={direction}>
              <motion.div
                key={project.id}
                initial={{ opacity: 0, x: direction * 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -40 }}
                transition={{ duration: 0.22 }}
                className="px-6 pb-8 pt-4 sm:px-10 sm:pb-10"
              >
                <div className="grid gap-8 md:grid-cols-[1.4fr_1fr]">
                  <button
                    type="button"
                    onClick={() => setGalleryOpen(true)}
                    aria-label={`${t.projects.expand}: ${project.name}`}
                    className="group relative aspect-[2.1/1] cursor-zoom-in overflow-hidden rounded-3xl bg-black/30"
                  >
                    <Image
                      src={project.images[0]}
                      alt=""
                      fill
                      aria-hidden
                      className="scale-110 object-cover opacity-40 blur-xl"
                      sizes="60vw"
                    />
                    <Image
                      src={project.images[0]}
                      alt={project.name}
                      fill
                      sizes="(min-width: 1024px) 560px, 90vw"
                      className="object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute bottom-3 right-3 rounded-lg bg-black/40 p-1.5 text-white backdrop-blur transition group-hover:scale-110">
                      <LuExpand className="size-6" aria-hidden />
                    </span>
                  </button>

                  <div className="md:pt-2">
                    <h3
                      id={titleId}
                      className="font-display text-4xl font-bold sm:text-5xl"
                    >
                      {project.name}
                    </h3>
                    <p className="mt-1 flex items-center gap-1 text-sm text-muted">
                      <LuMoveDown className="size-4" aria-hidden />
                      {project.role[locale]}
                    </p>

                    <h4 className="mt-7 text-lg font-bold">
                      {t.projects.technologies}
                    </h4>
                    <ul className="mt-2 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-full px-4 py-1 text-sm"
                          style={{
                            background: "var(--chip-bg)",
                            color: "var(--chip-fg)",
                          }}
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>

                    {(project.repoUrl || project.siteUrl) && (
                      <div className="mt-6 flex flex-wrap gap-3">
                        {project.siteUrl && (
                          <a
                            href={project.siteUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="gradient-button inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold"
                          >
                            <LuGlobe className="size-4" aria-hidden />
                            {t.projects.website}
                          </a>
                        )}
                        {project.repoUrl && (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full border border-foreground/30 px-5 py-2 text-sm font-semibold transition hover:border-pink-150 hover:text-pink-150"
                          >
                            <LuGithub className="size-4" aria-hidden />
                            {t.projects.repository}
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                <p className="mt-8 max-w-3xl text-lg leading-relaxed sm:mt-10">
                  {project.description[locale]}
                </p>
              </motion.div>
            </AnimatePresence>

            {total > 1 && (
              <nav
                aria-label={t.projects.title}
                className="flex items-stretch border-t border-foreground/10 text-sm"
              >
                <button
                  type="button"
                  onClick={() => go(-1)}
                  className="group flex flex-1 items-center gap-3 px-6 py-4 text-left transition hover:bg-foreground/5 sm:px-10"
                >
                  <LuArrowLeft
                    className="size-5 shrink-0 transition group-hover:-translate-x-1 group-hover:text-pink-150"
                    aria-hidden
                  />
                  <span>
                    <span className="block text-xs text-muted">
                      {t.projects.previousProject}
                    </span>
                    <span className="font-display text-lg font-semibold">
                      {prev.name}
                    </span>
                  </span>
                </button>
                <span aria-hidden className="w-px bg-foreground/10" />
                <button
                  type="button"
                  onClick={() => go(1)}
                  className="group flex flex-1 items-center justify-end gap-3 px-6 py-4 text-right transition hover:bg-foreground/5 sm:px-10"
                >
                  <span>
                    <span className="block text-xs text-muted">
                      {t.projects.nextProject}
                    </span>
                    <span className="font-display text-lg font-semibold">
                      {next.name}
                    </span>
                  </span>
                  <LuArrowRight
                    className="size-5 shrink-0 transition group-hover:translate-x-1 group-hover:text-pink-150"
                    aria-hidden
                  />
                </button>
              </nav>
            )}
          </motion.div>
        </div>
      </motion.div>

      <AnimatePresence>
        {galleryOpen && (
          <ProjectGallery
            project={project}
            onClose={() => setGalleryOpen(false)}
          />
        )}
      </AnimatePresence>
    </>,
    document.body,
  );
}
