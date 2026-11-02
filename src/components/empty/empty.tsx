import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "../../lib/cn";

export const Empty = forwardRef<HTMLDivElement, ComponentPropsWithoutRef<"div">>(
  function Empty({ className, ...props }, ref) {
    return (
      <div
        {...props}
        ref={ref}
        className={cn("flex min-h-40 flex-col items-center justify-center gap-2 text-center", className)}
      />
    );
  },
);

export const EmptyTitle = forwardRef<HTMLHeadingElement, ComponentPropsWithoutRef<"h3">>(
  function EmptyTitle({ className, ...props }, ref) {
    return <h3 {...props} ref={ref} className={cn("text-foreground text-base font-semibold", className)} />;
  },
);

export const EmptyDescription = forwardRef<HTMLParagraphElement, ComponentPropsWithoutRef<"p">>(
  function EmptyDescription({ className, ...props }, ref) {
    return <p {...props} ref={ref} className={cn("text-muted-foreground max-w-sm text-sm", className)} />;
  },
);
