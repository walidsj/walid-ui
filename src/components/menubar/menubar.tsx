import { Menu } from "@base-ui/react/menu";
import { Menubar as BaseMenubar } from "@base-ui/react/menubar";
import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";

function MenubarRoot({ className, ...props }: ComponentProps<typeof BaseMenubar>) {
  return <BaseMenubar {...props} className={cn("rounded-ui-md border-border bg-background flex w-fit items-center gap-1 border p-1", className)} />;
}

const MenubarMenu = Menu.Root;

function MenubarTrigger({ className, ...props }: ComponentProps<typeof Menu.Trigger>) {
  return <Menu.Trigger {...props} className={cn("rounded-ui-sm text-foreground data-[pressed]:bg-muted hover:bg-muted focus-visible:ring-ring h-8 px-3 text-sm outline-none transition-[color,background-color,box-shadow] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] focus-visible:ring-2", className)} />;
}

function MenubarContent({ className, ...props }: ComponentProps<typeof Menu.Popup>) {
  return <Menu.Portal><Menu.Positioner sideOffset={4} className="z-50 outline-none"><Menu.Popup {...props} className={cn("rounded-ui-lg bg-background text-foreground origin-[var(--transform-origin)] min-w-40 p-1 shadow-ui-menu outline-none transition-[transform,opacity] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] data-[ending-style]:scale-[0.95] data-[ending-style]:opacity-0 data-[starting-style]:scale-[0.95] data-[starting-style]:opacity-0", className)} /></Menu.Positioner></Menu.Portal>;
}

function MenubarItem({ className, ...props }: ComponentProps<typeof Menu.Item>) {
  return <Menu.Item {...props} className={cn("rounded-ui-sm focus:bg-muted focus:text-foreground relative flex cursor-default items-center gap-2 px-2 py-1.5 text-sm outline-none select-none data-disabled:pointer-events-none data-disabled:opacity-50", className)} />;
}

function MenubarSeparator({ className, ...props }: ComponentProps<typeof Menu.Separator>) {
  return <Menu.Separator {...props} className={cn("bg-border -mx-1 my-1 h-px", className)} />;
}

export const Menubar = Object.assign(MenubarRoot, {
  Menu: MenubarMenu,
  Trigger: MenubarTrigger,
  Content: MenubarContent,
  Item: MenubarItem,
  Separator: MenubarSeparator,
});
