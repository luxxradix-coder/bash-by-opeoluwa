import Link from "next/link";
import type { ReactNode } from "react";
import { Eyebrow } from "./Eyebrow";
import { Reveal } from "./Reveal";

/*
  Editorial section header: eyebrow + display title, with an optional
  trailing link (e.g. "View all"). Used across merchandising sections.
*/
export function SectionHeading({
  eyebrow,
  title,
  link,
  align = "left",
}: {
  eyebrow: string;
  title: ReactNode;
  link?: { label: string; href: string };
  align?: "left" | "center";
}) {
  return (
    <Reveal
      className={`flex flex-col gap-5 ${
        align === "center"
          ? "items-center text-center"
          : "sm:flex-row sm:items-end sm:justify-between"
      }`}
    >
      <div className={align === "center" ? "max-w-2xl" : ""}>
        <Eyebrow withRule>{eyebrow}</Eyebrow>
        <h2 className="font-display mt-4 text-3xl font-light leading-[1.05] tracking-[-0.015em] text-ink sm:text-4xl">
          {title}
        </h2>
      </div>
      {link &&
        (link.href.startsWith("http") ? (
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex shrink-0 items-center gap-2 text-eyebrow text-ink transition-colors hover:text-clay"
          >
            {link.label}
            <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </a>
        ) : (
          <Link
            href={link.href}
            className="group inline-flex shrink-0 items-center gap-2 text-eyebrow text-ink transition-colors hover:text-clay"
          >
            {link.label}
            <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </Link>
        ))}
    </Reveal>
  );
}
