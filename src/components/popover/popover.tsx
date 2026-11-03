import { Popover as BasePopover } from "@base-ui/react/popover";
import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";

const PopoverRoot = BasePopover.Root;
const PopoverTrigger = BasePopover.Trigger;
const PopoverClose = BasePopover.Close;

function PopoverContent({ className, children, ...props }: ComponentProps<typeof BasePopover.Popup>) {
  return <BasePopover.Portal><BasePopover.Positioner sideOffset={6}><BasePopover.Popup {...props} className={cn("rounded-ui-lg bg-background text-foreground origin-[var(--transform-origin)] w-72 p-4 shadow-ui-menu outline-none transition-[transform,opacity] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] data-[ending-style]:scale-[0.95] data-[ending-style]:opacity-0 data-[starting-style]:scale-[0.95] data-[starting-style]:opacity-0", className)}>{children}</BasePopover.Popup></BasePopover.Positioner></BasePopover.Portal>;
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
