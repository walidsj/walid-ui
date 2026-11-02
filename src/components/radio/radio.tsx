import { Radio as BaseRadio } from "@base-ui/react/radio";
import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";

export function Radio({ className, children, ...props }: ComponentProps<typeof BaseRadio.Root>) {
  return (
    <BaseRadio.Root
      {...props}
      className={cn(
        "border-border text-primary focus-visible:border-ring focus-visible:ring-ring/40 data-[checked]:border-primary inline-flex size-4 shrink-0 items-center justify-center rounded-full border outline-none focus-visible:ring-2 disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
    >
      <BaseRadio.Indicator className="flex items-center justify-center">
        <span className="bg-current size-2 rounded-full" />
      </BaseRadio.Indicator>
      {children}
    </BaseRadio.Root>
  );
}
