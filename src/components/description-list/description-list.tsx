import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "../../lib/cn";

const DescriptionListRoot = forwardRef<HTMLDListElement, ComponentPropsWithoutRef<"dl">>(
  function DescriptionListRoot({ className, ...props }, ref) {
    return <dl {...props} ref={ref} className={cn("grid gap-x-6 gap-y-4", className)} />;
  },
);

const DescriptionTerm = forwardRef<HTMLSpanElement, ComponentPropsWithoutRef<"dt">>(
  function DescriptionTerm({ className, ...props }, ref) {
    return <dt {...props} ref={ref} className={cn("text-muted-foreground text-sm", className)} />;
  },
);

const DescriptionDetails = forwardRef<HTMLSpanElement, ComponentPropsWithoutRef<"dd">>(
  function DescriptionDetails({ className, ...props }, ref) {
    return <dd {...props} ref={ref} className={cn("text-foreground m-0 text-sm font-medium", className)} />;
  },
);

export const DescriptionList = Object.assign(DescriptionListRoot, { Term: DescriptionTerm, Details: DescriptionDetails });
