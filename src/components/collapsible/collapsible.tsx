import { Collapsible as BaseCollapsible } from "@base-ui/react/collapsible";
import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";

export const Collapsible = BaseCollapsible.Root;

export function CollapsibleTrigger({ className, ...props }: ComponentProps<typeof BaseCollapsible.Trigger>) {
  return <BaseCollapsible.Trigger {...props} className={cn("text-foreground focus-visible:ring-ring inline-flex items-center gap-2 text-sm font-medium outline-none focus-visible:ring-2", className)} />;
}

export function CollapsibleContent({ className, ...props }: ComponentProps<typeof BaseCollapsible.Panel>) {
  return <BaseCollapsible.Panel {...props} className={cn("overflow-hidden", className)} />;
}
