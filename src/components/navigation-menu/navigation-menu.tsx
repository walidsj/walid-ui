import { NavigationMenu as BaseNavigationMenu } from "@base-ui/react/navigation-menu";
import { IconChevronDown } from "@tabler/icons-react";
import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";

function NavigationMenuRoot({ className, ...props }: ComponentProps<typeof BaseNavigationMenu.Root>) {
  return <BaseNavigationMenu.Root {...props} className={cn("relative z-10 flex w-max items-center", className)} />;
}

function NavigationMenuList({ className, ...props }: ComponentProps<typeof BaseNavigationMenu.List>) {
  return <BaseNavigationMenu.List {...props} className={cn("flex items-center gap-1", className)} />;
}

const NavigationMenuItem = BaseNavigationMenu.Item;

function NavigationMenuTrigger({ className, children, ...props }: ComponentProps<typeof BaseNavigationMenu.Trigger>) {
  return <BaseNavigationMenu.Trigger {...props} className={cn("rounded-ui-md text-foreground data-[popup-open]:bg-muted hover:bg-muted focus-visible:ring-ring inline-flex h-9 items-center gap-2 px-3 text-sm font-medium outline-none focus-visible:ring-2", className)}>{children}<BaseNavigationMenu.Icon className="text-muted-foreground flex transition-transform data-[popup-open]:rotate-180"><IconChevronDown size={16} aria-hidden="true" /></BaseNavigationMenu.Icon></BaseNavigationMenu.Trigger>;
}

function NavigationMenuContent({ className, ...props }: ComponentProps<typeof BaseNavigationMenu.Content>) {
  return <BaseNavigationMenu.Content {...props} className={cn("rounded-ui-md bg-background text-foreground p-4", className)} />;
}

function NavigationMenuLink({ className, ...props }: ComponentProps<typeof BaseNavigationMenu.Link>) {
  return <BaseNavigationMenu.Link {...props} className={cn("rounded-ui-sm text-foreground hover:bg-muted focus-visible:ring-ring block p-3 text-sm outline-none focus-visible:ring-2", className)} />;
}

function NavigationMenuPopup({ className, ...props }: ComponentProps<typeof BaseNavigationMenu.Popup>) {
  return <BaseNavigationMenu.Popup {...props} className={cn("rounded-ui-lg border-border bg-background min-w-56 border shadow-[0_8px_30px_rgb(0,0,0,0.12)] outline-none", className)} />;
}

function NavigationMenuViewport({ className, ...props }: ComponentProps<typeof BaseNavigationMenu.Viewport>) {
  return <BaseNavigationMenu.Viewport {...props} className={cn("relative h-full w-full overflow-hidden", className)} />;
}

const NavigationMenuPortal = BaseNavigationMenu.Portal;
const NavigationMenuPositioner = BaseNavigationMenu.Positioner;

export const NavigationMenu = Object.assign(NavigationMenuRoot, {
  List: NavigationMenuList,
  Item: NavigationMenuItem,
  Trigger: NavigationMenuTrigger,
  Content: NavigationMenuContent,
  Link: NavigationMenuLink,
  Viewport: NavigationMenuViewport,
  Portal: NavigationMenuPortal,
  Positioner: NavigationMenuPositioner,
  Popup: NavigationMenuPopup,
});
