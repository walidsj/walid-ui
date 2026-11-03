import { Menu as BaseMenu } from "@base-ui/react/menu";
import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";

const DropdownMenuRoot = BaseMenu.Root;
const DropdownMenuTrigger = BaseMenu.Trigger;

function DropdownMenuContent({ className, ...props }: ComponentProps<typeof BaseMenu.Popup>) {
  return <BaseMenu.Portal><BaseMenu.Positioner sideOffset={5}><BaseMenu.Popup {...props} className={cn("rounded-ui-lg bg-background text-foreground origin-[var(--transform-origin)] min-w-36 p-1 shadow-ui-menu outline-none transition-[transform,opacity] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] data-[ending-style]:scale-[0.95] data-[ending-style]:opacity-0 data-[starting-style]:scale-[0.95] data-[starting-style]:opacity-0", className)} /></BaseMenu.Positioner></BaseMenu.Portal>;
}

function DropdownMenuItem({ className, ...props }: ComponentProps<typeof BaseMenu.Item>) {
  return <BaseMenu.Item {...props} className={cn("focus:bg-muted focus:text-foreground relative flex cursor-default items-center rounded-ui-sm px-2 py-1.5 text-sm outline-none select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50", className)} />;
}

function DropdownMenuSeparator({ className, ...props }: ComponentProps<typeof BaseMenu.Separator>) {
  return <BaseMenu.Separator {...props} className={cn("bg-border -mx-1 my-1 h-px", className)} />;
}

export const DropdownMenu = Object.assign(DropdownMenuRoot, {
  Trigger: DropdownMenuTrigger,
  Content: DropdownMenuContent,
  Item: DropdownMenuItem,
  Separator: DropdownMenuSeparator,
});
