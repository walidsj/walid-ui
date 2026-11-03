import { Collapsible as BaseCollapsible } from "@base-ui/react/collapsible";
import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";

const CollapsibleRoot = BaseCollapsible.Root;

function CollapsibleTrigger({ className, ...props }: ComponentProps<typeof BaseCollapsible.Trigger>) {
  return <BaseCollapsible.Trigger {...props} className={cn("text-foreground focus-visible:ring-ring inline-flex items-center gap-2 text-sm font-medium outline-none focus-visible:ring-2", className)} />;
}

function CollapsibleContent({ className, ...props }: ComponentProps<typeof BaseCollapsible.Panel>) {
  return <BaseCollapsible.Panel {...props} className={cn("h-[var(--collapsible-panel-height)] overflow-hidden transition-[height] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]", className)} />;
}

export const Collapsible = Object.assign(CollapsibleRoot, {
  Trigger: CollapsibleTrigger,
  Content: CollapsibleContent,
});
