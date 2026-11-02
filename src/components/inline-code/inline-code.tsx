import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "../../lib/cn";

export const InlineCode = forwardRef<HTMLElement, ComponentPropsWithoutRef<"code">>(
  function InlineCode({ className, ...props }, ref) {
    return (
      <code
        {...props}
        ref={ref}
        className={cn(
          "border-border bg-muted text-foreground rounded-ui-sm border px-1.5 py-0.5 font-mono text-[0.875em]",
          className,
        )}
      />
    );
  },
);
