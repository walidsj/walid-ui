import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "../../lib/cn";

export const Link = forwardRef<HTMLAnchorElement, ComponentPropsWithoutRef<"a">>(
  function Link({ className, ...props }, ref) {
    return (
      <a
        {...props}
        ref={ref}
        className={cn(
          "text-link decoration-link/40 hover:text-link-foreground hover:decoration-link focus-visible:ring-ring rounded-sm underline underline-offset-4 outline-none focus-visible:ring-2",
          className,
        )}
      />
    );
  },
);
