import { Popover as BasePopover } from "@base-ui/react/popover";
import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";

export const Popover = BasePopover.Root;
export const PopoverTrigger = BasePopover.Trigger;
export const PopoverClose = BasePopover.Close;

export function PopoverContent({ className, children, ...props }: ComponentProps<typeof BasePopover.Popup>) {
  return <BasePopover.Portal><BasePopover.Positioner sideOffset={6}><BasePopover.Popup {...props} className={cn("rounded-ui-lg border-border bg-background text-foreground w-72 border p-4 shadow-[0_8px_30px_rgb(0,0,0,0.12)] outline-none", className)}>{children}</BasePopover.Popup></BasePopover.Positioner></BasePopover.Portal>;
}

export function PopoverTitle({ className, ...props }: ComponentProps<typeof BasePopover.Title>) {
  return <BasePopover.Title {...props} className={cn("text-foreground text-sm font-medium", className)} />;
}

export function PopoverDescription({ className, ...props }: ComponentProps<typeof BasePopover.Description>) {
  return <BasePopover.Description {...props} className={cn("text-muted-foreground mt-1 text-sm", className)} />;
}
