import { Toggle as BaseToggle } from "@base-ui/react/toggle";
import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";

export function Toggle({ className, ...props }: ComponentProps<typeof BaseToggle>) {
  return <BaseToggle {...props} className={cn("bg-background text-muted-foreground data-[pressed]:bg-primary data-[pressed]:text-primary-foreground border-border focus-visible:ring-ring inline-flex h-9 min-w-9 items-center justify-center rounded-ui-md border px-3 text-sm font-medium outline-none transition-colors focus-visible:ring-2 disabled:pointer-events-none disabled:opacity-50", className)} />;
}
