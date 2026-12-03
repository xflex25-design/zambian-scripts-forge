import { cn } from "@/lib/utils";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "default" | "outline" | "ghost" | "secondary";
type Size = "default" | "sm" | "lg";

const variants: Record<Variant, string> = {
  default: "bg-primary text-primary-foreground shadow-[0_6px_0_0_oklch(0.32_0.09_155)] hover:bg-primary/95 active:shadow-[0_0px_0_0_oklch(0.32_0.09_155)] active:translate-y-[6px]",
  outline: "border-2 border-border/95 bg-card shadow-[0_5px_0_0_var(--border)] hover:bg-secondary/75 active:shadow-[0_0px_0_0_var(--border)] active:translate-y-[5px]",
  ghost: "hover:bg-secondary active:translate-y-[2px]",
  secondary: "bg-secondary text-secondary-foreground shadow-[0_5px_0_0_oklch(0.85_0.03_150)] hover:bg-secondary/90 active:shadow-[0_0px_0_0_oklch(0.85_0.03_150)] active:translate-y-[5px]",
};

const sizes: Record<Size, string> = {
  default: "h-13 px-6 py-3 text-[15px]",
  sm: "h-10 px-4 text-sm",
  lg: "h-15 px-8 text-lg",
};

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
  children?: ReactNode;
};

export function Button({ variant = "default", size = "default", className, children, ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2.5 rounded-2xl font-bold transition-all duration-150 disabled:opacity-50 disabled:pointer-events-none disabled:shadow-none",
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
