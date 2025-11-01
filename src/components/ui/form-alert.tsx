import { cn } from "@/lib/utils";

interface FormAlertProps extends React.HTMLAttributes<HTMLDivElement> {
  tone?: "error" | "success" | "info";
}

const toneStyles = {
  error: "bg-rose-500/10 text-rose-200 border border-rose-400/40",
  success: "bg-emerald-500/10 text-emerald-200 border border-emerald-400/40",
  info: "bg-cyan-500/10 text-cyan-200 border border-cyan-400/40",
} as const;

export function FormAlert({ tone = "info", className, ...props }: FormAlertProps) {
  return (
    <div
      className={cn(
        "rounded-xl px-4 py-3 text-sm font-medium",
        toneStyles[tone],
        className,
      )}
      {...props}
    />
  );
}
