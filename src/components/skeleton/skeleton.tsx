import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "../../lib/cn";

export const Skeleton = forwardRef<HTMLDivElement, ComponentPropsWithoutRef<"div">>(
  function Skeleton({ className, ...props }, ref) {
    return <div {...props} ref={ref} aria-hidden="true" className={cn("bg-muted animate-pulse rounded-ui-md", className)} />;
  },
);
