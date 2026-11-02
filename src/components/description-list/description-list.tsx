import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "../../lib/cn";

export const DescriptionList = forwardRef<HTMLDListElement, ComponentPropsWithoutRef<"dl">>(
  function DescriptionList({ className, ...props }, ref) {
    return <dl {...props} ref={ref} className={cn("grid gap-x-6 gap-y-4", className)} />;
  },
);

export const DescriptionTerm = forwardRef<HTMLSpanElement, ComponentPropsWithoutRef<"dt">>(
  function DescriptionTerm({ className, ...props }, ref) {
    return <dt {...props} ref={ref} className={cn("text-muted-foreground text-sm", className)} />;
  },
);

export const DescriptionDetails = forwardRef<HTMLSpanElement, ComponentPropsWithoutRef<"dd">>(
  function DescriptionDetails({ className, ...props }, ref) {
    return <dd {...props} ref={ref} className={cn("text-foreground m-0 text-sm font-medium", className)} />;
  },
);
