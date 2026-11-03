import { Popover as BasePopover } from "@base-ui/react/popover";
import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";

const PopoverRoot = BasePopover.Root;
const PopoverTrigger = BasePopover.Trigger;
const PopoverClose = BasePopover.Close;

function PopoverContent({ className, children, ...props }: ComponentProps<typeof BasePopover.Popup>) {
  return <BasePopover.Portal><BasePopover.Positioner sideOffset={6}><BasePopover.Popup {...props} className={cn("rounded-ui-lg border-border bg-background text-foreground w-72 border p-4 shadow-[0_8px_30px_rgb(0,0,0,0.12)] outline-none", className)}>{children}</BasePopover.Popup></BasePopover.Positioner></BasePopover.Portal>;
}

function PopoverTitle({ className, ...props }: ComponentProps<typeof BasePopover.Title>) {
  return <BasePopover.Title {...props} className={cn("text-foreground text-sm font-medium", className)} />;
}

function PopoverDescription({ className, ...props }: ComponentProps<typeof BasePopover.Description>) {
  return <BasePopover.Description {...props} className={cn("text-muted-foreground mt-1 text-sm", className)} />;
}

export const Popover = Object.assign(PopoverRoot, {
  Trigger: PopoverTrigger,
  Close: PopoverClose,
  Content: PopoverContent,
  Title: PopoverTitle,
  Description: PopoverDescription,
});
