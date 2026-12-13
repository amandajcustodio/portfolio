"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { LuCircleArrowDown, LuDownload, LuGithub, LuLinkedin, LuMail, LuMapPin, LuPhone } from "react-icons/lu";
import { cvFileName, profile } from "@/data/portfolio";
import { useLocale } from "@/lib/preferences";

export default function Home({ hasCv }: { hasCv: boolean }) {
  const { t, locale } = useLocale();

  const socials = [
    { href: profile.github, label: "GitHub", icon: LuGithub, external: true },
    { href: profile.linkedin, label: "LinkedIn", icon: LuLinkedin, external: true },
    { href: `mailto:${profile.email}`, label: profile.email, icon: LuMail },
    { href: profile.phoneHref, label: profile.phone, icon: LuPhone },
  ];

  return (
    <section id="home" className="relative isolate flex min-h-svh items-center overflow-x-clip pb-28 pt-32 lg:pt-40">
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="glow -right-40 -top-40 size-[640px]" style={{ background: "var(--glow-1)" }} />
        <div className="glow right-0 top-1/3 size-[560px]" style={{ background: "var(--glow-2)" }} />
        <div className="glow -bottom-40 right-20 size-[480px]" style={{ background: "var(--glow-4)" }} />
        <div className="glow -left-60 top-0 size-[520px] opacity-60" style={{ background: "var(--glow-3)" }} />
      </div>

      <div className="mx-auto grid w-full max-w-[1360px] items-center gap-16 px-6 lg:grid-cols-[1.45fr_1fr] lg:px-[5.5rem]">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="order-2 lg:order-1"
        >
          <h1 className="font-display text-5xl font-extrabold leading-tight tracking-wide sm:text-6xl lg:text-[4.4rem] xl:text-[5.1rem]">
            {t.hero.greeting} {profile.firstName}
          </h1>
          <p className="mt-8 max-w-[45rem] text-lg leading-snug lg:mt-14 lg:text-[1.4rem]">{t.hero.intro}</p>

          <div className="mt-12 border-l-2 border-line py-0.5 pl-4 lg:mt-24">
            <p className="flex items-center gap-2 text-lg">
              <LuMapPin className="size-5" aria-hidden />
              {t.hero.location}
            </p>
            <p className="mt-1 flex items-center gap-2 text-lg">
              <span className="relative ml-1.5 mr-1 flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-green-500 opacity-70" />
                <span className="relative inline-flex size-2 rounded-full bg-green-500" />
              </span>
              {t.hero.available}
            </p>
            <ul className="mt-3 flex items-center gap-3">
              {socials.map(({ href, label, icon: Icon, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    aria-label={label}
                    title={label}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="block transition hover:-translate-y-0.5 hover:text-pink-150"
                  >
                    <Icon className="size-6" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative order-1 mx-auto size-[280px] sm:size-[360px] lg:order-2 lg:size-[410px]"
        >
          <svg
            aria-hidden
            viewBox="0 0 500 500"
            className="absolute -inset-[22%] size-[144%] overflow-visible"
          >
            <defs>
              <linearGradient id="arc-gradient" x1="0" x2="1" y1="0" y2="1">
                <stop offset="0" stopColor="#F237F6" stopOpacity="0.2" />
                <stop offset="0.5" stopColor="#F237F6" />
                <stop offset="1" stopColor="#F237F6" stopOpacity="0.3" />
              </linearGradient>
            </defs>
            <path d="M330 22 A240 240 0 0 1 455 340" fill="none" stroke="url(#arc-gradient)" strokeWidth="3" strokeLinecap="round" />
            <path d="M40 140 A240 240 0 0 0 90 410" fill="none" stroke="url(#arc-gradient)" strokeWidth="3" strokeLinecap="round" />
            <path d="M300 470 A240 240 0 0 1 200 476" fill="none" stroke="#F237F6" strokeWidth="3" strokeLinecap="round" />
          </svg>

          <div className="relative size-full overflow-hidden rounded-full shadow-[0_0_60px_rgb(242_55_246/0.35)]">
            <Image
              src="/images/profile.jpg"
              alt={t.hero.photoAlt}
              fill
              priority
              sizes="(min-width: 1024px) 410px, (min-width: 640px) 360px, 280px"
              className="object-cover object-[50%_35%]"
            />
          </div>

          {hasCv && (
          <a
            href={profile.cv[locale]}
            download={cvFileName(locale)}
            aria-label={t.header.downloadCv}
            title={t.header.downloadCv}
            className="group absolute -bottom-4 left-0 grid size-24 place-items-center rounded-full bg-pink-150/25 sm:size-28 lg:-bottom-6 lg:size-32"
          >
            <span className="absolute inset-0 animate-ping rounded-full bg-pink-150/20 [animation-duration:2.6s]" />
            <span className="absolute inset-2.5 rounded-full bg-pink-150/30" />
            <span className="relative flex size-16 items-center justify-center gap-0.5 rounded-full bg-pink-150 font-display text-2xl font-extrabold text-white transition-transform group-hover:scale-110 sm:size-20 sm:text-3xl lg:size-[5.25rem] lg:text-4xl">
              <LuDownload className="size-5 lg:size-6" aria-hidden />
              CV
            </span>
          </a>
          )}
        </motion.div>
      </div>

      <a
        href="#about"
        aria-label={t.hero.scrollDown}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce transition-colors hover:text-pink-150 lg:bottom-12"
      >
        <LuCircleArrowDown className="size-14 stroke-[1.5]" />
      </a>
    </section>
  );
}
