import { Toggle } from "@base-ui/react/toggle";
import { ToggleGroup as BaseToggleGroup } from "@base-ui/react/toggle-group";
import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";

function ToggleGroupRoot({ className, ...props }: ComponentProps<typeof BaseToggleGroup>) {
  return <BaseToggleGroup {...props} className={cn("bg-muted inline-flex w-fit items-center rounded-ui-md p-1", className)} />;
}

function ToggleGroupItem({ className, ...props }: ComponentProps<typeof Toggle>) {
  return <Toggle {...props} className={cn("text-muted-foreground data-[pressed]:bg-background data-[pressed]:text-foreground data-[pressed]:shadow-sm focus-visible:ring-ring inline-flex h-8 min-w-8 items-center justify-center rounded-ui-sm px-2 text-sm outline-none transition-[color,background-color,box-shadow,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] focus-visible:ring-2 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50", className)} />;
}

export const ToggleGroup = Object.assign(ToggleGroupRoot, { Item: ToggleGroupItem });
