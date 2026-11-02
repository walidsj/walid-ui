import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "../../lib/cn";

export interface AspectRatioProps extends ComponentPropsWithoutRef<"div"> {
  /** Width-to-height ratio. Defaults to 16:9. */
  ratio?: number;
}

export const AspectRatio = forwardRef<HTMLDivElement, AspectRatioProps>(
  function AspectRatio({ className, ratio = 16 / 9, style, ...props }, ref) {
    return (
      <div
        {...props}
        ref={ref}
        style={{ ...style, aspectRatio: ratio }}
        className={cn("relative w-full overflow-hidden", className)}
      />
    );
  },
);
