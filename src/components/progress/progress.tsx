import { Progress as BaseProgress } from "@base-ui/react/progress";
import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";

export function Progress({ className, ...props }: ComponentProps<typeof BaseProgress.Root>) {
  return (
    <BaseProgress.Root {...props} className={cn("bg-secondary relative h-2 w-full overflow-hidden rounded-full", className)}>
      <BaseProgress.Track className="size-full">
        <BaseProgress.Indicator className="bg-primary h-full w-(--progress) transition-[width]" />
      </BaseProgress.Track>
    </BaseProgress.Root>
  );
}
