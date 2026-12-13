import type { Locale } from "@/i18n/dictionaries";

// Simplified round flags (emoji flags don't show on Windows)
export default function Flag({ locale, className = "size-7" }: { locale: Locale; className?: string }) {
  return (
    <svg viewBox="0 0 30 30" className={`${className} shrink-0 rounded-full`} aria-hidden="true">
      <defs>
        <clipPath id={`flag-${locale}`}>
          <circle cx="15" cy="15" r="15" />
        </clipPath>
      </defs>
      <g clipPath={`url(#flag-${locale})`}>{flags[locale]}</g>
      <circle cx="15" cy="15" r="14.5" fill="none" stroke="rgb(0 0 0 / 0.12)" />
    </svg>
  );
}

const flags: Record<Locale, React.ReactNode> = {
  en: (
    <>
      <rect width="30" height="30" fill="#fff" />
      {[0, 2, 4, 6, 8, 10, 12].map((i) => (
        <rect key={i} y={i * 2.32} width="30" height="2.32" fill="#D22F27" />
      ))}
      <rect width="15" height="16.2" fill="#1E50A0" />
      {[3, 7.5, 12].map((x) =>
        [3.5, 8, 12.5].map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r="1.1" fill="#fff" />),
      )}
    </>
  ),
  pt: (
    <>
      <rect width="30" height="30" fill="#009B3A" />
      <path d="M15 4 28 15 15 26 2 15Z" fill="#FEDF00" />
      <circle cx="15" cy="15" r="6.5" fill="#002776" />
      <path d="M8.7 13.6c4-1.2 8.8-.6 12.4 1.6" stroke="#fff" strokeWidth="1.2" fill="none" />
    </>
  ),
  es: (
    <>
      <rect width="30" height="30" fill="#AA151B" />
      <rect y="7.5" width="30" height="15" fill="#F1BF00" />
    </>
  ),
  fr: (
    <>
      <rect width="10" height="30" fill="#002395" />
      <rect x="10" width="10" height="30" fill="#fff" />
      <rect x="20" width="10" height="30" fill="#ED2939" />
    </>
  ),
};
