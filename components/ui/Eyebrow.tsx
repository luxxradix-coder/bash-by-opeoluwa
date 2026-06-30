import type { ReactNode } from "react";

/** Uppercase, wide-tracked label used above section headings. */
export function Eyebrow({
  children,
  className = "",
  withRule = false,
}: {
  children: ReactNode;
  className?: string;
  withRule?: boolean;
}) {
  return (
    <span className={`text-eyebrow inline-flex items-center gap-3 text-stone ${className}`}>
      {withRule && <span aria-hidden className="h-px w-8 bg-clay" />}
      {children}
    </span>
  );
}
