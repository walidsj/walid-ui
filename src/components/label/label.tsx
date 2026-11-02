import { cva, type VariantProps } from "class-variance-authority";
import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "../../lib/cn";

const labelVariants = cva(
  "text-foreground inline-flex items-center gap-2 text-sm leading-none font-medium select-none peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
);

export type LabelProps = ComponentPropsWithoutRef<"label"> &
  VariantProps<typeof labelVariants>;

export const Label = forwardRef<HTMLLabelElement, LabelProps>(
  function Label({ className, ...props }, ref) {
    return <label {...props} ref={ref} className={cn(labelVariants(), className)} />;
  },
);
