import { Slider as BaseSlider } from "@base-ui/react/slider";
import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";

export function Slider({ className, ...props }: ComponentProps<typeof BaseSlider.Root>) {
  return (
    <BaseSlider.Root {...props} className={cn("relative flex w-full touch-none items-center py-2", className)}>
      <BaseSlider.Control className="relative flex h-5 w-full items-center">
        <BaseSlider.Track className="bg-secondary relative h-1.5 w-full grow overflow-hidden rounded-full">
          <BaseSlider.Indicator className="bg-primary absolute h-full" />
        </BaseSlider.Track>
        <BaseSlider.Thumb className="border-primary bg-background focus-visible:border-ring focus-visible:ring-ring/40 absolute size-4 rounded-full border-2 shadow-sm outline-none focus-visible:ring-2 disabled:pointer-events-none disabled:opacity-50" />
      </BaseSlider.Control>
    </BaseSlider.Root>
  );
}
