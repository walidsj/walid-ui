import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "../../lib/cn";

const InputGroupRoot = forwardRef<HTMLDivElement, ComponentPropsWithoutRef<"div">>(
  function InputGroupRoot({ className, ...props }, ref) {
    return (
      <div
        {...props}
        ref={ref}
        className={cn(
          "rounded-ui-md border-border bg-background focus-within:border-ring focus-within:ring-ring/40 flex min-h-10 w-full items-center gap-2 border px-3 transition-colors focus-within:ring-2",
          className,
        )}
      />
    );
  },
);

const InputGroupAddon = forwardRef<HTMLSpanElement, ComponentPropsWithoutRef<"span">>(
  function InputGroupAddon({ className, ...props }, ref) {
    return (
      <span
        {...props}
        ref={ref}
        aria-hidden={props["aria-label"] ? undefined : true}
        className={cn("text-muted-foreground inline-flex shrink-0 items-center text-sm", className)}
      />
    );
  },
);

export const InputGroup = Object.assign(InputGroupRoot, { Addon: InputGroupAddon });
