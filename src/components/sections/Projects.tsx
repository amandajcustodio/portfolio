"use client";

import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import Image from "next/image";
import { useMemo, useState } from "react";
import { LuArrowRight, LuLayoutGrid, LuMousePointer2, LuSparkles } from "react-icons/lu";
import ProjectModal from "@/components/ui/ProjectModal";
import Reveal from "@/components/ui/Reveal";
import { featuredProjects, projects, type Project } from "@/data/portfolio";
import { format } from "@/i18n/dictionaries";
import { useLocale } from "@/lib/preferences";

// Positions of the highlights on large screens: left/width in %, top in px, aspect = width / height
const SLOTS = [
  { left: "17%", top: 30, width: "31%", aspect: 2.15, label: "right" },
  { left: "56%", top: 300, width: "18%", aspect: 1.03, label: "left" },
  { left: "18%", top: 560, width: "20%", aspect: 1.83, label: "right" },
  { left: "53.5%", top: 790, width: "30%", aspect: 2.14, label: "left" },
] as const;

const spring = { type: "spring", stiffness: 140, damping: 22 } as const;

// Most used first
const technologies = (() => {
  const count = new Map<string, number>();
  for (const p of projects) for (const tech of p.technologies) count.set(tech, (count.get(tech) ?? 0) + 1);
  return [...count.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([tech]) => tech);
})();

export default function Projects() {
  const { t } = useLocale();
  const [showAll, setShowAll] = useState(false);
  const [filter, setFilter] = useState<string | null>(null);
  // Keeps the list the project was opened from, so the modal navigates within it
  const [open, setOpen] = useState<{ list: Project[]; index: number } | null>(null);

  const filtered = useMemo(
    () => (filter ? projects.filter((p) => p.technologies.includes(filter)) : projects),
    [filter],
  );

  const toggleView = () => {
    setShowAll((v) => !v);
    setFilter(null);
    requestAnimationFrame(() =>
      document.getElementById("projects")?.scrollIntoView({ behavior: "smooth", block: "start" }),
    );
  };

  return (
    <section id="projects" className="relative isolate overflow-x-clip py-24 lg:py-32">
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="glow -left-40 top-1/3 size-[560px] opacity-70" style={{ background: "var(--glow-3)" }} />
        <div className="glow right-0 top-0 size-[460px] opacity-50" style={{ background: "var(--glow-1)" }} />
      </div>

      <div className="mx-auto max-w-[1440px] px-6 lg:px-0">
        <Reveal className="relative flex flex-col items-end lg:pr-36">
          <h2 className="font-display text-6xl font-medium tracking-[0.06em] sm:text-7xl lg:text-[7.5rem] lg:leading-none">
            {t.projects.title}
          </h2>
          <p className="mt-3 flex items-center gap-2 text-sm text-muted lg:mr-16">
            <LuMousePointer2 className="size-5" aria-hidden />
            {t.projects.clickToSeeMore}
          </p>
        </Reveal>

        <LayoutGroup>
          {!showAll && (
            <div className="relative mt-10 hidden h-[940px] lg:block">
              <Decorations />
              {featuredProjects.map((project, i) => {
                const slot = SLOTS[i];
                return (
                  <div key={project.id} className="absolute" style={{ left: slot.left, top: slot.top, width: slot.width }}>
                    <ProjectCard
                      project={project}
                      aspect={slot.aspect}
                      label={slot.label}
                      onOpen={() => setOpen({ list: featuredProjects, index: i })}
                    />
                  </div>
                );
              })}
            </div>
          )}

          {/* Always on small screens; on large ones only after "View all" */}
          <div className={showAll ? "" : "lg:hidden"}>
            <TechFilter value={filter} onChange={setFilter} />

            <motion.ul layout className="mx-auto mt-10 grid max-w-5xl gap-x-12 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence mode="popLayout" initial={false}>
                {filtered.map((project, i) => (
                  <motion.li
                    key={project.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.25 }}
                  >
                    <ProjectCard
                      project={project}
                      aspect={1.55}
                      label="below"
                      onOpen={() => setOpen({ list: filtered, index: i })}
                      // shared-layout animation only when switching from the highlights
                      layoutEnabled={showAll && !filter}
                    />
                  </motion.li>
                ))}
              </AnimatePresence>
            </motion.ul>
          </div>
        </LayoutGroup>

        <div className="mt-16 hidden items-center gap-4 lg:flex">
          <span aria-hidden className="h-px flex-1 bg-line" />
          <button
            type="button"
            onClick={toggleView}
            aria-pressed={showAll}
            className="group inline-flex items-center gap-2 rounded-full border border-foreground/30 px-5 py-2.5 text-sm font-semibold transition hover:border-pink-150 hover:text-pink-150"
          >
            {showAll ? <LuSparkles className="size-5" aria-hidden /> : <LuLayoutGrid className="size-5" aria-hidden />}
            {showAll ? t.projects.showLess : format(t.projects.showAll, { count: projects.length })}
          </button>
          <span aria-hidden className="h-px w-16 bg-line" />
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <ProjectModal
            list={open.list}
            index={open.index}
            onNavigate={(index) => setOpen((o) => (o ? { ...o, index } : o))}
            onClose={() => setOpen(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

function TechFilter({ value, onChange }: { value: string | null; onChange: (v: string | null) => void }) {
  const { t } = useLocale();
  const options: (string | null)[] = [null, ...technologies];

  return (
    <div role="group" aria-label={t.projects.filterLabel} className="mx-auto mt-10 flex max-w-5xl flex-wrap justify-center gap-2">
      {options.map((tech) => {
        const active = value === tech;
        const count = tech ? projects.filter((p) => p.technologies.includes(tech)).length : projects.length;
        return (
          <button
            key={tech ?? "all"}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(tech)}
            className={`rounded-full border px-4 py-1.5 text-sm transition ${
              active
                ? "border-transparent bg-pink-150 font-semibold text-white"
                : "border-foreground/20 hover:border-pink-150 hover:text-pink-150"
            }`}
          >
            {tech ?? t.projects.filterAll}
            <span className={`ml-1.5 text-xs ${active ? "text-white/80" : "text-muted"}`}>{count}</span>
          </button>
        );
      })}
    </div>
  );
}

type CardProps = {
  project: Project;
  aspect: number;
  label: "left" | "right" | "below";
  onOpen: () => void;
  layoutEnabled?: boolean;
};

function ProjectCard({ project, aspect, label, onOpen, layoutEnabled = true }: CardProps) {
  const { t, locale } = useLocale();
  const labelClass =
    label === "below"
      ? "mt-3 justify-center"
      : label === "right"
        ? "absolute left-full top-[45%] -ml-4"
        : "absolute right-full bottom-[12%] -mr-3";

  return (
    <motion.button
      type="button"
      layoutId={layoutEnabled ? `project-${project.id}` : undefined}
      transition={spring}
      onClick={onOpen}
      whileHover="hover"
      className="group relative block w-full text-left"
    >
      <motion.div
        variants={{ hover: { scale: 1.04, rotate: label === "left" ? 1 : -1 } }}
        className="relative overflow-hidden rounded-3xl bg-white shadow-[0_10px_40px_rgb(0_0_0/0.35)] transition-shadow group-hover:shadow-[0_0_40px_rgb(242_55_246/0.45)]"
        style={{ aspectRatio: aspect }}
      >
        <Image
          src={project.images[0]}
          alt=""
          fill
          sizes="(min-width: 1024px) 440px, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
        <span className="absolute inset-0 flex items-end bg-gradient-to-t from-black/75 via-black/20 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-sm font-semibold text-purple-650">
            {t.projects.viewDetails}
            <LuArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
          </span>
        </span>
      </motion.div>
      <span
        className={`flex items-center gap-1 whitespace-nowrap font-display text-3xl font-semibold drop-shadow-[0_2px_8px_rgb(0_0_0/0.5)] light:text-pink-250 light:drop-shadow-none ${labelClass}`}
      >
        {project.name}
        {label !== "below" && (
          <LuMousePointer2
            aria-hidden
            className="absolute -bottom-7 right-0 size-6 transition-transform group-hover:translate-x-1 group-hover:translate-y-1"
          />
        )}
      </span>
      {label === "below" && (
        <span className="mt-1 block text-center">
          <span className="block text-sm text-muted">{project.role[locale]}</span>
          <span className="mt-3 flex flex-wrap justify-center gap-1.5">
            {project.technologies.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="rounded-full px-3 py-0.5 text-xs"
                style={{ background: "var(--chip-bg)", color: "var(--chip-fg)" }}
              >
                {tech}
              </span>
            ))}
          </span>
        </span>
      )}
    </motion.button>
  );
}

// The design's X crosses were left out: they looked like close buttons
function Decorations() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <span className="absolute left-0 top-[156px] h-px w-[17%] bg-line" />
      <span className="absolute right-0 top-[86px] h-px w-[52%] bg-line" />
      <span className="dot-grid absolute right-[12%] top-[60px] h-36 w-[22%]" />
      <span className="dot-grid absolute left-[15%] top-[270px] h-28 w-[28%]" />
      <span className="dot-grid absolute right-[16%] top-[540px] h-48 w-[22%]" />
      <motion.svg
        viewBox="0 0 12 90"
        className="absolute left-[24%] top-[420px] h-24 text-pink-200"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <path d="M6 0v84M1 78l5 8 5-8" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="6 5" />
      </motion.svg>
    </div>
  );
}
