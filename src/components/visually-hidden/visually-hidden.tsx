import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "../../lib/cn";

export interface VisuallyHiddenProps extends ComponentPropsWithoutRef<"span"> {
  /** Reveal the content when it receives keyboard focus, for skip links. */
  focusable?: boolean;
}

export const VisuallyHidden = forwardRef<HTMLSpanElement, VisuallyHiddenProps>(
  function VisuallyHidden({ className, focusable = false, ...props }, ref) {
    return (
      <span
        {...props}
        ref={ref}
        className={cn(
          "sr-only",
          focusable && "focus:not-sr-only focus:absolute focus:z-50 focus:outline-ring focus:outline-2",
          className,
        )}
      />
    );
  },
);
