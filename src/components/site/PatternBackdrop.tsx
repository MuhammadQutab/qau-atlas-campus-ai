import { useId } from "react";

/** Faint eight-point-star line pattern used as quiet background decoration. */
export function PatternBackdrop({ className = "" }: { className?: string }) {
  const id = useId();
  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 size-full text-gold opacity-[0.16] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)] ${className}`}
    >
      <defs>
        <pattern id={id} width="72" height="72" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="currentColor" strokeWidth="0.8">
            <path d="M36 8 64 36 36 64 8 36Z" />
            <path d="M16.2 16.2h39.6v39.6H16.2Z" />
            <circle cx="36" cy="36" r="9" />
            <path d="M0 36h8M64 36h8M36 0v8M36 64v8" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
