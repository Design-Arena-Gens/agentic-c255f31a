import { cn } from "@/lib/utils";

interface AuthCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  description: string;
}

export function AuthCard({ title, description, className, children, ...props }: AuthCardProps) {
  return (
    <div
      className={cn(
        "glass-panel relative mx-auto w-full max-w-md overflow-hidden rounded-3xl border border-slate-700/50 bg-slate-900/70 p-10 shadow-[0_35px_80px_rgba(14,116,144,0.35)]",
        className,
      )}
      {...props}
    >
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-cyan-500/20 via-transparent to-transparent blur-2xl" />
      <div className="relative space-y-8">
        <header className="space-y-3 text-center">
          <h1 className="text-3xl font-semibold tracking-tight text-white drop-shadow-lg">{title}</h1>
          <p className="text-sm text-slate-300">{description}</p>
        </header>
        {children}
      </div>
    </div>
  );
}
