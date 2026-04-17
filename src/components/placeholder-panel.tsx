import { Reveal } from "@/components/reveal";

type PlaceholderPanelProps = {
  title: string;
  subtitle: string;
  tone?: "blue" | "slate";
  className?: string;
};

export function PlaceholderPanel({
  title,
  subtitle,
  tone = "blue",
  className = "",
}: PlaceholderPanelProps) {
  const palette =
    tone === "blue"
      ? "bg-[radial-gradient(circle_at_top_left,rgba(124,156,255,0.18),transparent_38%),rgba(18,20,30,0.86)]"
      : "bg-[radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.05),transparent_24%),rgba(18,20,30,0.82)]";

  return (
    <Reveal className={`glass-card premium-hover relative overflow-hidden rounded-[2rem] p-6 ${palette} ${className}`}>
      <div className="absolute inset-x-8 top-8 h-px bg-white/8" />
      <div className="absolute left-8 top-5 flex gap-2">
        <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent)]" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
      </div>
      <div className="relative flex h-full min-h-[240px] flex-col justify-between rounded-[1.6rem] border border-dashed border-white/10 bg-black/20 p-6">
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--accent)]">
            Placeholder
          </p>
          <h3 className="text-3xl font-medium tracking-[-0.05em] text-[var(--foreground)]">
            {title}
          </h3>
        </div>
        <p className="max-w-md text-base leading-7 text-[var(--muted)]">{subtitle}</p>
      </div>
    </Reveal>
  );
}
