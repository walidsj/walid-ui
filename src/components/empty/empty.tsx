import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "../../lib/cn";

const EmptyRoot = forwardRef<HTMLDivElement, ComponentPropsWithoutRef<"div">>(
  function EmptyRoot({ className, ...props }, ref) {
    return (
      <div
        {...props}
        ref={ref}
        className={cn("flex min-h-40 flex-col items-center justify-center gap-2 text-center", className)}
      />
    );
  },
);

const EmptyTitle = forwardRef<HTMLHeadingElement, ComponentPropsWithoutRef<"h3">>(
  function EmptyTitle({ className, ...props }, ref) {
    return <h3 {...props} ref={ref} className={cn("text-foreground text-base font-semibold", className)} />;
  },
);

const EmptyDescription = forwardRef<HTMLParagraphElement, ComponentPropsWithoutRef<"p">>(
  function EmptyDescription({ className, ...props }, ref) {
    return <p {...props} ref={ref} className={cn("text-muted-foreground max-w-sm text-sm", className)} />;
  },
);

export const Empty = Object.assign(EmptyRoot, { Title: EmptyTitle, Description: EmptyDescription });
