import { Tooltip as BaseTooltip } from "@base-ui/react/tooltip";
import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";

export const TooltipProvider = BaseTooltip.Provider;
export const Tooltip = BaseTooltip.Root;
export const TooltipTrigger = BaseTooltip.Trigger;

export function TooltipContent({ className, ...props }: ComponentProps<typeof BaseTooltip.Popup>) {
  return <BaseTooltip.Portal><BaseTooltip.Positioner sideOffset={6}><BaseTooltip.Popup {...props} className={cn("rounded-ui-sm bg-foreground text-background px-3 py-1.5 text-xs shadow-[0_4px_12px_rgb(0,0,0,0.12)]", className)} /></BaseTooltip.Positioner></BaseTooltip.Portal>;
}
