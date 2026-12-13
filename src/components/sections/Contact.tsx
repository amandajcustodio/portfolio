"use client";

import { motion } from "motion/react";
import { useState, type FormEvent } from "react";
import { LuGithub, LuLinkedin, LuMail, LuPhone, LuSend } from "react-icons/lu";
import CopyButton from "@/components/ui/CopyButton";
import Reveal from "@/components/ui/Reveal";
import { profile } from "@/data/portfolio";
import { useLocale } from "@/lib/preferences";

type Field = "name" | "company" | "email" | "message";
type Errors = Partial<Record<Field, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const { t } = useLocale();
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  // No server: the form opens the visitor's email app with the message filled in.
  // To send straight from the site, swap this for an API route or a service (e.g. Resend, Formspree).
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<Field, string>;
    const next: Errors = {};
    if (!data.name.trim()) next.name = t.contact.required;
    if (!data.email.trim()) next.email = t.contact.required;
    else if (!EMAIL_RE.test(data.email.trim())) next.email = t.contact.invalidEmail;
    if (!data.message.trim()) next.message = t.contact.required;
    setErrors(next);
    if (Object.keys(next).length > 0) {
      e.currentTarget.querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`)?.focus();
      return;
    }

    const body = [
      `${t.contact.name}: ${data.name}`,
      data.company && `${t.contact.company}: ${data.company}`,
      `${t.contact.email}: ${data.email}`,
      "",
      data.message,
    ]
      .filter((line) => line !== "")
      .join("\n");
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
      `${t.contact.mailSubject}: ${data.name}`,
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
    e.currentTarget.reset();
  };

  return (
    <section id="contact" className="relative isolate overflow-x-clip pb-20 pt-24 lg:pt-32">
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute -left-[17rem] top-24 size-[40rem] rounded-full bg-[conic-gradient(from_200deg,transparent_0deg,rgb(200_0_200/0.55)_70deg,rgb(120_20_160/0.35)_150deg,transparent_220deg)] [mask:radial-gradient(circle,transparent_44%,#000_45%,#000_70%,transparent_71%)]" />
        <div className="absolute -left-40 top-20 size-[30rem] rounded-full border-[5rem] border-[var(--glow-4)] opacity-60" />
        <div className="absolute left-[12%] top-40 hidden size-48 rounded-full bg-[conic-gradient(from_270deg,var(--color-pink-200)_0deg,rgb(160_20_200/0.6)_90deg,transparent_91deg)] [mask:radial-gradient(circle,transparent_42%,#000_43%)] lg:block" />
        <div className="glow bottom-0 left-1/4 size-[400px] opacity-40" style={{ background: "var(--glow-1)" }} />
        <div className="dot-grid absolute right-0 top-[22rem] hidden h-[26rem] w-24 lg:block" />
        <motion.svg
          viewBox="0 0 150 80"
          className="absolute right-0 top-56 hidden w-32 text-pink-200 lg:block"
          animate={{ x: [0, -14, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        >
          <path d="M150 40H10M50 8 10 40l40 32" fill="none" stroke="currentColor" strokeWidth="10" />
        </motion.svg>
      </div>

      <div className="mx-auto max-w-[1280px] px-6">
        <Reveal>
          <h2 className="text-center font-display text-6xl font-medium tracking-[0.06em] sm:text-7xl lg:text-[6.5rem] lg:leading-none">
            {t.contact.title}
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <form noValidate onSubmit={onSubmit} className="mx-auto mt-10 max-w-[520px] space-y-5">
            <Input name="name" label={t.contact.name} placeholder={t.contact.namePlaceholder} required error={errors.name} autoComplete="name" />
            <Input name="company" label={t.contact.company} placeholder={t.contact.companyPlaceholder} autoComplete="organization" />
            <Input name="email" type="email" label={t.contact.email} placeholder={t.contact.emailPlaceholder} required error={errors.email} autoComplete="email" />
            <Input name="message" label={t.contact.message} placeholder={t.contact.messagePlaceholder} required error={errors.message} multiline />

            <div className="flex flex-col items-center gap-3 pt-2">
              <button type="submit" className="gradient-button inline-flex items-center gap-2 rounded-full px-8 py-3 text-lg font-semibold">
                {t.contact.send}
                <LuSend className="size-5" aria-hidden />
              </button>
              <p aria-live="polite" className="text-center text-sm text-green-500">
                {sent ? t.contact.sent : ""}
              </p>
            </div>
          </form>
        </Reveal>

        <Reveal delay={0.15} className="mt-10 flex flex-col items-center gap-4">
          <p className="text-muted">{t.contact.findMe}</p>
          <div className="flex items-center gap-3 text-lg font-medium sm:text-2xl">
            <LuMail className="size-6 shrink-0 text-muted" aria-hidden />
            <a href={`mailto:${profile.email}`} className="break-all hover:text-pink-150">
              {profile.email}
            </a>
            <CopyButton value={profile.email} />
          </div>
          <div className="flex items-center gap-3 text-lg font-medium sm:text-2xl">
            <LuPhone className="size-6 shrink-0 text-muted" aria-hidden />
            <a href={profile.phoneHref} className="hover:text-pink-150">
              {profile.phone}
            </a>
            <CopyButton value={profile.phone} />
          </div>
          <div className="mt-4 flex items-center gap-4">
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="transition hover:-translate-y-0.5 hover:text-pink-150">
              <LuLinkedin className="size-6" />
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="transition hover:-translate-y-0.5 hover:text-pink-150">
              <LuGithub className="size-6" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

type InputProps = {
  name: Field;
  label: string;
  placeholder: string;
  required?: boolean;
  error?: string;
  type?: string;
  multiline?: boolean;
  autoComplete?: string;
};

function Input({ name, label, placeholder, required, error, type = "text", multiline, autoComplete }: InputProps) {
  const id = `contact-${name}`;
  const common = {
    id,
    name,
    placeholder,
    required,
    autoComplete,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `${id}-error` : undefined,
    className: `gradient-border w-full px-5 text-base text-foreground outline-none transition placeholder:text-muted/70 focus:shadow-[0_0_18px_rgb(242_55_246/0.35)] ${
      multiline ? "h-40 resize-none rounded-3xl py-4" : "h-12 rounded-full"
    }`,
  };

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 ml-5 block text-lg font-medium">
        {label}
        {required && <span aria-hidden> *</span>}
      </label>
      {multiline ? <textarea {...common} /> : <input type={type} {...common} />}
      {error && (
        <p id={`${id}-error`} className="ml-5 mt-1 text-sm text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}
