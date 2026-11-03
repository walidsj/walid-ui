import { Tooltip as BaseTooltip } from "@base-ui/react/tooltip";
import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";

const TooltipProvider = BaseTooltip.Provider;
const TooltipRoot = BaseTooltip.Root;
const TooltipTrigger = BaseTooltip.Trigger;

function TooltipContent({ className, ...props }: ComponentProps<typeof BaseTooltip.Popup>) {
  return <BaseTooltip.Portal><BaseTooltip.Positioner sideOffset={6}><BaseTooltip.Popup {...props} className={cn("rounded-ui-sm bg-foreground text-background origin-[var(--transform-origin)] px-3 py-1.5 text-xs shadow-ui-menu transition-[transform,opacity] duration-125 ease-[cubic-bezier(0.23,1,0.32,1)] data-[ending-style]:scale-[0.97] data-[ending-style]:opacity-0 data-[starting-style]:scale-[0.97] data-[starting-style]:opacity-0 data-[instant]:duration-0", className)} /></BaseTooltip.Positioner></BaseTooltip.Portal>;
}

export const Tooltip = Object.assign(TooltipRoot, {
  Trigger: TooltipTrigger,
  Content: TooltipContent,
  Provider: TooltipProvider,
});
