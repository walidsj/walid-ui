import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "../../lib/cn";

const SidebarRoot = forwardRef<HTMLElement, ComponentPropsWithoutRef<"aside">>(
  function SidebarRoot({ className, ...props }, ref) {
    return (
      <aside
        {...props}
        ref={ref}
        className={cn("bg-background text-foreground flex h-full w-64 flex-col border-r border-border", className)}
      />
    );
  },
);

const SidebarHeader = forwardRef<HTMLDivElement, ComponentPropsWithoutRef<"div">>(
  function SidebarHeader({ className, ...props }, ref) {
    return <div {...props} ref={ref} className={cn("flex min-h-14 items-center gap-2 border-b border-border px-4", className)} />;
  },
);

const SidebarContent = forwardRef<HTMLDivElement, ComponentPropsWithoutRef<"div">>(
  function SidebarContent({ className, ...props }, ref) {
    return <div {...props} ref={ref} className={cn("flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto p-3", className)} />;
  },
);

const SidebarGroup = forwardRef<HTMLElement, ComponentPropsWithoutRef<"section">>(
  function SidebarGroup({ className, ...props }, ref) {
    return <section {...props} ref={ref} className={cn("flex flex-col gap-1", className)} />;
  },
);

const SidebarGroupLabel = forwardRef<HTMLHeadingElement, ComponentPropsWithoutRef<"h2">>(
  function SidebarGroupLabel({ className, ...props }, ref) {
    return <h2 {...props} ref={ref} className={cn("text-muted-foreground px-2 py-1 text-xs font-medium", className)} />;
  },
);

const SidebarMenu = forwardRef<HTMLUListElement, ComponentPropsWithoutRef<"ul">>(
  function SidebarMenu({ className, ...props }, ref) {
    return <ul {...props} ref={ref} className={cn("m-0 flex list-none flex-col gap-1 p-0", className)} />;
  },
);

const SidebarMenuItem = forwardRef<HTMLLIElement, ComponentPropsWithoutRef<"li">>(
  function SidebarMenuItem({ className, ...props }, ref) {
    return <li {...props} ref={ref} className={cn("min-w-0", className)} />;
  },
);

const SidebarMenuButton = forwardRef<HTMLAnchorElement, ComponentPropsWithoutRef<"a">>(
  function SidebarMenuButton({ className, "aria-current": ariaCurrent, ...props }, ref) {
    return (
      <a
        {...props}
        ref={ref}
        aria-current={ariaCurrent}
        data-active={ariaCurrent === "page" ? "" : undefined}
        className={cn(
          "rounded-ui-md text-foreground hover:bg-muted focus-visible:ring-ring flex min-h-9 items-center gap-2 px-2 text-sm outline-none focus-visible:ring-2 data-active:bg-muted data-active:font-medium",
          className,
        )}
      />
    );
  },
);

const SidebarFooter = forwardRef<HTMLDivElement, ComponentPropsWithoutRef<"div">>(
  function SidebarFooter({ className, ...props }, ref) {
    return <div {...props} ref={ref} className={cn("mt-auto border-t border-border p-3", className)} />;
  },
);

export const Sidebar = Object.assign(SidebarRoot, {
  Header: SidebarHeader,
  Content: SidebarContent,
  Footer: SidebarFooter,
  Group: SidebarGroup,
  GroupLabel: SidebarGroupLabel,
  Menu: SidebarMenu,
  MenuItem: SidebarMenuItem,
  MenuButton: SidebarMenuButton,
});
