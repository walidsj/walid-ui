import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "../../lib/cn";

export const Kbd = forwardRef<HTMLElement, ComponentPropsWithoutRef<"kbd">>(
  function Kbd({ className, ...props }, ref) {
    return (
      <kbd
        {...props}
        ref={ref}
        className={cn(
          "border-border bg-muted text-muted-foreground inline-flex min-h-5 items-center justify-center rounded-ui-sm border px-1.5 font-mono text-xs leading-none font-medium",
          className,
        )}
      />
    );
  },
);
