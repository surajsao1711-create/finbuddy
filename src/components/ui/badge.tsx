"use client";

import { cn } from "@/lib/utils";
import { cva, type VariantProps } from "class-variance-authority";

const badgeVariants = cva(
  "inline-flex items-center gap-1 font-semibold transition-colors",
  {
    variants: {
      variant: {
        default: "bg-primary-container/10 text-primary-container",
        secondary: "bg-secondary-container/10 text-secondary",
        tertiary: "bg-tertiary-fixed/30 text-tertiary",
        success: "bg-emerald-500/10 text-emerald-600",
        warning: "bg-amber-300/20 text-amber-500",
        error: "bg-error/10 text-error",
        glass: "glass text-on-surface",
      },
      size: {
        sm: "px-2 py-0.5 text-xs rounded-full",
        default: "px-3 py-1 text-xs rounded-full",
        lg: "px-4 py-1.5 text-sm rounded-full",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, size, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant, size, className }))} {...props} />
  );
}
