import { ReactNode } from "react";
import { Reveal } from "@/components/reveal";
import { SignalLine } from "@/components/signal-line";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  aside?: ReactNode;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  aside,
}: SectionHeadingProps) {
  const alignment = align === "center" ? "text-center items-center mx-auto" : "text-left items-start";

  return (
    <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
      <Reveal className={`flex max-w-4xl flex-col gap-4 ${alignment}`}>
        <span className="inline-flex rounded-full border border-white/10 bg-white/[0.02] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.28em] text-[var(--muted)]">
          {eyebrow}
        </span>
        <div className="space-y-4">
          <h2 className="max-w-5xl text-4xl font-bold leading-[0.98] tracking-[-0.06em] text-[var(--foreground)] sm:text-5xl lg:text-6xl">
            {title}
          </h2>
          {description ? (
            <p className="max-w-3xl text-lg leading-8 text-[var(--muted)] sm:text-xl">
              {description}
            </p>
          ) : null}
        </div>
      </Reveal>
      <Reveal delay={120} className="hidden w-40 lg:block">
        {aside ?? <SignalLine />}
      </Reveal>
    </div>
  );
}
