import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "../../lib/cn";

export type StatusIndicatorVariant = "default" | "success" | "warning" | "danger";

export interface StatusIndicatorProps extends ComponentPropsWithoutRef<"span"> {
  variant?: StatusIndicatorVariant;
}

const dotClasses: Record<StatusIndicatorVariant, string> = {
  default: "bg-muted-foreground",
  success: "bg-success-foreground",
  warning: "bg-warning-foreground",
  danger: "bg-danger",
};

export const StatusIndicator = forwardRef<HTMLSpanElement, StatusIndicatorProps>(
  function StatusIndicator({ className, variant = "default", children, ...props }, ref) {
    return (
      <span
        {...props}
        ref={ref}
        className={cn("text-foreground inline-flex items-center gap-2 text-sm", className)}
      >
        <span aria-hidden="true" className={cn("size-2 shrink-0 rounded-full", dotClasses[variant])} />
        {children}
      </span>
    );
  },
);
