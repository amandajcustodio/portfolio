// =============================================================
// Avatar: animated illustration of Amanda waving
// - wave.webp: animated WebP with transparent background (from the GIF)
// - wave-still.webp: first frame, used when the user prefers reduced motion
// Sized to fill the circle: face slightly left, waving hand fully visible on the right.
// =============================================================
export default function Avatar({ label }: { label: string }) {
  return (
    <div className="relative size-full overflow-hidden rounded-full bg-[linear-gradient(135deg,#f6eefc,#f3c8f1)]">
      <picture>
        <source srcSet="/images/avatar/wave-still.webp" media="(prefers-reduced-motion: reduce)" />
        <img
          src="/images/avatar/wave.webp"
          alt={label}
          width={474}
          height={360}
          fetchPriority="high"
          draggable={false}
          className="absolute bottom-0 left-[-2%] w-[110%] max-w-none select-none"
        />
      </picture>
    </div>
  );
}
