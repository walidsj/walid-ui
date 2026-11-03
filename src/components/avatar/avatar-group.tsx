import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "../../lib/cn";

const AvatarGroupRoot = forwardRef<HTMLDivElement, ComponentPropsWithoutRef<"div">>(
  function AvatarGroupRoot({ className, role = "group", ...props }, ref) {
    return (
      <div
        {...props}
        ref={ref}
        role={role}
        className={cn("flex w-fit items-center -space-x-3 [&>*]:ring-2 [&>*]:ring-background", className)}
      />
    );
  },
);

const AvatarGroupCount = forwardRef<HTMLSpanElement, ComponentPropsWithoutRef<"span">>(
  function AvatarGroupCount({ className, ...props }, ref) {
    return (
      <span
        {...props}
        ref={ref}
        className={cn("bg-muted text-muted-foreground inline-flex size-10 shrink-0 items-center justify-center rounded-full text-xs font-medium", className)}
      />
    );
  },
);

export const AvatarGroup = Object.assign(AvatarGroupRoot, { Count: AvatarGroupCount });
