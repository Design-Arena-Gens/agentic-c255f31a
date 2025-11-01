import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: "cyan" | "fuchsia" | "amber" | "slate";
}

const tones = {
  cyan: "bg-cyan-500/15 text-cyan-300 border border-cyan-400/30",
  fuchsia: "bg-fuchsia-500/15 text-fuchsia-300 border border-fuchsia-400/30",
  amber: "bg-amber-500/15 text-amber-200 border border-amber-400/30",
  slate: "bg-slate-500/15 text-slate-200 border border-slate-400/30",
} as const;

export function Badge({ tone = "cyan", className, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium uppercase tracking-wide",
        tones[tone],
        className,
      )}
      {...props}
    />
  );
}
