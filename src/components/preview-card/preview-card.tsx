import { PreviewCard as BasePreviewCard } from "@base-ui/react/preview-card";
import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";

const PreviewCardRoot = BasePreviewCard.Root;

function PreviewCardTrigger({ className, ...props }: ComponentProps<typeof BasePreviewCard.Trigger>) {
  return <BasePreviewCard.Trigger {...props} className={cn("text-link underline decoration-link/40 underline-offset-2 hover:decoration-link focus-visible:ring-ring rounded-sm outline-none focus-visible:ring-2", className)} />;
}

function PreviewCardContent({ className, children, ...props }: ComponentProps<typeof BasePreviewCard.Popup>) {
  return (
    <BasePreviewCard.Portal>
      <BasePreviewCard.Positioner sideOffset={8} className="z-50 outline-none">
        <BasePreviewCard.Popup {...props} className={cn("rounded-ui-lg bg-background text-foreground origin-[var(--transform-origin)] w-64 p-4 shadow-ui-menu outline-none transition-[transform,opacity] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] data-ending-style:scale-[0.95] data-ending-style:opacity-0 data-starting-style:scale-[0.95] data-starting-style:opacity-0 data-[instant]:duration-0", className)}>
          {children}
        </BasePreviewCard.Popup>
      </BasePreviewCard.Positioner>
    </BasePreviewCard.Portal>
  );
}

function PreviewCardArrow({ className, ...props }: ComponentProps<typeof BasePreviewCard.Arrow>) {
  return <BasePreviewCard.Arrow {...props} className={cn("fill-background", className)} />;
}

export const PreviewCard = Object.assign(PreviewCardRoot, {
  Trigger: PreviewCardTrigger,
  Content: PreviewCardContent,
  Arrow: PreviewCardArrow,
});
