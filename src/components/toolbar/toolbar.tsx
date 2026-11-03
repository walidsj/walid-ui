import { Toolbar as BaseToolbar } from "@base-ui/react/toolbar";
import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";

function ToolbarRoot({ className, ...props }: ComponentProps<typeof BaseToolbar.Root>) {
  return <BaseToolbar.Root {...props} className={cn("rounded-ui-md border-border bg-background flex w-fit items-center gap-1 border p-1", className)} />;
}

function ToolbarGroup({ className, ...props }: ComponentProps<typeof BaseToolbar.Group>) {
  return <BaseToolbar.Group {...props} className={cn("flex items-center gap-1", className)} />;
}

function ToolbarButton({ className, ...props }: ComponentProps<typeof BaseToolbar.Button>) {
  return <BaseToolbar.Button {...props} className={cn("rounded-ui-sm text-foreground data-[pressed]:bg-muted hover:bg-muted focus-visible:ring-ring inline-flex h-8 min-w-8 items-center justify-center px-2 text-sm outline-none transition-[color,background-color,box-shadow,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] focus-visible:ring-2 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50", className)} />;
}

function ToolbarLink({ className, ...props }: ComponentProps<typeof BaseToolbar.Link>) {
  return <BaseToolbar.Link {...props} className={cn("rounded-ui-sm text-foreground hover:bg-muted focus-visible:ring-ring inline-flex h-8 items-center px-2 text-sm outline-none transition-[color,background-color,box-shadow] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] focus-visible:ring-2", className)} />;
}

function ToolbarInput({ className, ...props }: ComponentProps<typeof BaseToolbar.Input>) {
  return <BaseToolbar.Input {...props} className={cn("rounded-ui-sm border-border bg-background text-foreground focus-visible:ring-ring h-8 min-w-0 border px-2 text-sm outline-none focus-visible:ring-2", className)} />;
}

function ToolbarSeparator({ className, ...props }: ComponentProps<typeof BaseToolbar.Separator>) {
  return <BaseToolbar.Separator {...props} className={cn("bg-border mx-1 h-5 w-px", className)} />;
}

export const Toolbar = Object.assign(ToolbarRoot, {
  Button: ToolbarButton,
  Group: ToolbarGroup,
  Input: ToolbarInput,
  Link: ToolbarLink,
  Separator: ToolbarSeparator,
});
