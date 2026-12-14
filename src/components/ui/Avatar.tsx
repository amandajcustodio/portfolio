// =============================================================
// Avatar: animated illustration of Amanda (blinks and smiles)
// - avatar.webp: animated WebP with transparent background (from the Gemini video)
// - avatar-still.webp: first frame, used when the user prefers reduced motion
// Offset so the face sits in the middle of the circle.
// =============================================================
export default function Avatar({ label }: { label: string }) {
  return (
    <div className="relative size-full overflow-hidden rounded-full bg-[linear-gradient(135deg,#f6eefc,#f3c8f1)]">
      <picture>
        <source srcSet="/images/avatar/avatar-still.webp" media="(prefers-reduced-motion: reduce)" />
        <img
          src="/images/avatar/avatar.webp"
          alt={label}
          width={480}
          height={524}
          fetchPriority="high"
          draggable={false}
          className="absolute bottom-0 left-[4%] w-[90%] max-w-none select-none"
        />
      </picture>
    </div>
  );
}
