import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "../../lib/cn";

export type SpinnerSize = "sm" | "md" | "lg";

export interface SpinnerProps extends Omit<ComponentPropsWithoutRef<"span">, "aria-label"> {
  size?: SpinnerSize;
  label?: string;
}

const sizeClasses: Record<SpinnerSize, string> = {
  sm: "size-4 border-2",
  md: "size-5 border-2",
  lg: "size-7 border-[3px]",
};

export const Spinner = forwardRef<HTMLSpanElement, SpinnerProps>(
  function Spinner({ className, size = "md", label = "Loading", ...props }, ref) {
    return (
      <span
        {...props}
        ref={ref}
        role="status"
        aria-label={label}
        className={cn(
          "border-primary/25 border-t-primary inline-block animate-spin rounded-full",
          sizeClasses[size],
          className,
        )}
      />
    );
  },
);
