import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
  {
    variants: {
      variant: {
        default:
          "border-border-soft bg-white text-ink-muted hover:border-[#d5d2ca] hover:text-ink",
        accent:
          "border-brand-orange/25 bg-brand-orange-soft text-brand-orange font-semibold",
        muted: "border-transparent bg-surface-soft text-ink-muted",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}
