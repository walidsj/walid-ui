import { PreviewCard as BasePreviewCard } from "@base-ui/react/preview-card";
import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";

export const PreviewCard = BasePreviewCard.Root;

export function PreviewCardTrigger({ className, ...props }: ComponentProps<typeof BasePreviewCard.Trigger>) {
  return <BasePreviewCard.Trigger {...props} className={cn("text-link underline decoration-link/40 underline-offset-2 hover:decoration-link focus-visible:ring-ring rounded-sm outline-none focus-visible:ring-2", className)} />;
}

export function PreviewCardContent({ className, children, ...props }: ComponentProps<typeof BasePreviewCard.Popup>) {
  return (
    <BasePreviewCard.Portal>
      <BasePreviewCard.Positioner sideOffset={8} className="z-50 outline-none">
        <BasePreviewCard.Popup {...props} className={cn("rounded-ui-lg border-border bg-background text-foreground w-64 border p-4 shadow-[0_8px_30px_rgb(0,0,0,0.12)] outline-none transition-[transform,opacity] data-ending-style:scale-[0.98] data-ending-style:opacity-0 data-starting-style:scale-[0.98] data-starting-style:opacity-0", className)}>
          {children}
        </BasePreviewCard.Popup>
      </BasePreviewCard.Positioner>
    </BasePreviewCard.Portal>
  );
}

export function PreviewCardArrow({ className, ...props }: ComponentProps<typeof BasePreviewCard.Arrow>) {
  return <BasePreviewCard.Arrow {...props} className={cn("fill-background", className)} />;
}
