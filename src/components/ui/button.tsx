"use client";

import { forwardRef } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg" | "pill";
  asChild?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", asChild, ...props }, ref) => {
    const variants = {
      primary:
        "bg-gradient-to-r from-cyan-500 via-blue-500 to-fuchsia-500 text-white shadow-lg shadow-cyan-500/40 hover:from-cyan-400 hover:to-fuchsia-400",
      secondary:
        "bg-slate-900/60 text-slate-100 border border-slate-700/60 hover:border-cyan-400/60 hover:text-white",
      ghost:
        "bg-transparent text-slate-200 hover:text-white hover:bg-slate-900/40 border border-transparent",
    } as const;

    const sizes = {
      sm: "px-3 py-1.5 text-sm",
      md: "px-4 py-2 text-sm",
      lg: "px-5 py-3 text-base",
      pill: "px-6 py-3 text-base rounded-full",
    } as const;

    const Component = asChild ? Slot : "button";

    return (
      <Component
        ref={ref}
        className={cn(
          "relative inline-flex items-center justify-center overflow-hidden rounded-xl font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/80 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950",
          variants[variant],
          sizes[size],
          variant !== "ghost" && "glow-ring border border-transparent",
          className,
        )}
        {...props}
      />
    );
  },
);

Button.displayName = "Button";
