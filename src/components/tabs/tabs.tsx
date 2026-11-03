import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";

function TabsRoot(props: ComponentProps<typeof BaseTabs.Root>) {
  return <BaseTabs.Root {...props} />;
}

function TabsList({ className, ...props }: ComponentProps<typeof BaseTabs.List>) {
  return <BaseTabs.List {...props} className={cn("bg-muted inline-flex h-9 items-center justify-center rounded-ui-md p-1", className)} />;
}

function TabsTrigger({ className, ...props }: ComponentProps<typeof BaseTabs.Tab>) {
  return <BaseTabs.Tab {...props} className={cn("text-muted-foreground data-[active]:bg-background data-[active]:text-foreground data-[active]:shadow-sm focus-visible:ring-ring inline-flex items-center justify-center rounded-ui-sm px-3 py-1 text-sm font-medium whitespace-nowrap outline-none transition-[color,background-color,box-shadow,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] focus-visible:ring-2 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50", className)} />;
}

function TabsContent({ className, ...props }: ComponentProps<typeof BaseTabs.Panel>) {
  return <BaseTabs.Panel {...props} className={cn("focus-visible:ring-ring mt-2 rounded-ui-md outline-none focus-visible:ring-2", className)} />;
}

export const Tabs = Object.assign(TabsRoot, {
  List: TabsList,
  Trigger: TabsTrigger,
  Content: TabsContent,
});
