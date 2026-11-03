import { ScrollArea as BaseScrollArea } from "@base-ui/react/scroll-area";
import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";

export function ScrollArea({ className, children, ...props }: ComponentProps<typeof BaseScrollArea.Root>) {
  return (
    <BaseScrollArea.Root {...props} className={cn("relative overflow-hidden", className)}>
      <BaseScrollArea.Viewport className="focus-visible:ring-ring size-full outline-none focus-visible:ring-2">
        <BaseScrollArea.Content>{children}</BaseScrollArea.Content>
      </BaseScrollArea.Viewport>
      <BaseScrollArea.Scrollbar className="bg-muted data-hovering:pointer-events-auto data-hovering:opacity-100 data-scrolling:pointer-events-auto data-scrolling:opacity-100 m-px flex w-2 justify-center rounded-full opacity-0 transition-opacity duration-150 ease-[cubic-bezier(0.23,1,0.32,1)]">
        <BaseScrollArea.Thumb className="bg-muted-foreground/40 w-full rounded-full" />
      </BaseScrollArea.Scrollbar>
      <BaseScrollArea.Scrollbar orientation="horizontal" className="bg-muted data-hovering:pointer-events-auto data-hovering:opacity-100 data-scrolling:pointer-events-auto data-scrolling:opacity-100 m-px flex h-2 flex-col justify-center rounded-full opacity-0 transition-opacity duration-150 ease-[cubic-bezier(0.23,1,0.32,1)]">
        <BaseScrollArea.Thumb className="bg-muted-foreground/40 h-full rounded-full" />
      </BaseScrollArea.Scrollbar>
      <BaseScrollArea.Corner />
    </BaseScrollArea.Root>
  );
}
