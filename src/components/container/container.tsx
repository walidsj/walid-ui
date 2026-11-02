import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "../../lib/cn";

export const Container = forwardRef<HTMLDivElement, ComponentPropsWithoutRef<"div">>(
  function Container({ className, ...props }, ref) {
    return (
      <div
        {...props}
        ref={ref}
        className={cn("mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8", className)}
      />
    );
  },
);
