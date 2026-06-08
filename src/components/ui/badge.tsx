import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[0.65rem] uppercase tracking-[0.18em] font-mono",
  {
    variants: {
      variant: {
        default: "bg-cocoa-600 text-cream-50",
        terra: "bg-terra-500 text-cream-50",
        turmeric: "bg-turmeric-500 text-cocoa-700",
        outline: "border border-cocoa-600/30 text-cocoa-600",
        soft: "bg-cream-200 text-cocoa-600",
      },
    },
    defaultVariants: { variant: "default" },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
