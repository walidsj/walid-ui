import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "../../lib/cn";

export type ButtonGroupOrientation = "horizontal" | "vertical";

export interface ButtonGroupProps extends ComponentPropsWithoutRef<"div"> {
  orientation?: ButtonGroupOrientation;
}

export const ButtonGroup = forwardRef<HTMLDivElement, ButtonGroupProps>(
  function ButtonGroup({ className, orientation = "horizontal", role = "group", ...props }, ref) {
    return (
      <div
        {...props}
        ref={ref}
        role={role}
        data-orientation={orientation}
        className={cn(
          "inline-flex w-fit items-center gap-2",
          orientation === "vertical" && "flex-col items-stretch",
          className,
        )}
      />
    );
  },
);
