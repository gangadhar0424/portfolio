import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

interface SectionProps extends HTMLAttributes<HTMLElement> {
  id?: string;
  eyebrow?: string;
  title?: string;
  subtitle?: string;
}

export function Section({
  id,
  eyebrow,
  title,
  subtitle,
  className,
  children,
  ...rest
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "relative w-full px-6 py-24 sm:py-32 md:px-12 lg:px-20",
        className,
      )}
      {...rest}
    >
      <div className="mx-auto w-full max-w-6xl">
        {(eyebrow || title || subtitle) && (
          <div className="mb-14 flex flex-col gap-3">
            {eyebrow && (
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                {eyebrow}
              </span>
            )}
            {title && (
              <h2 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="max-w-2xl text-base text-muted-foreground sm:text-lg">
                {subtitle}
              </p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
