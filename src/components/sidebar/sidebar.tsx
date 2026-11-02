import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "../../lib/cn";

export const Sidebar = forwardRef<HTMLElement, ComponentPropsWithoutRef<"aside">>(
  function Sidebar({ className, ...props }, ref) {
    return (
      <aside
        {...props}
        ref={ref}
        className={cn("bg-background text-foreground flex h-full w-64 flex-col border-r border-border", className)}
      />
    );
  },
);

export const SidebarHeader = forwardRef<HTMLDivElement, ComponentPropsWithoutRef<"div">>(
  function SidebarHeader({ className, ...props }, ref) {
    return <div {...props} ref={ref} className={cn("flex min-h-14 items-center gap-2 border-b border-border px-4", className)} />;
  },
);

export const SidebarContent = forwardRef<HTMLDivElement, ComponentPropsWithoutRef<"div">>(
  function SidebarContent({ className, ...props }, ref) {
    return <div {...props} ref={ref} className={cn("flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto p-3", className)} />;
  },
);

export const SidebarGroup = forwardRef<HTMLElement, ComponentPropsWithoutRef<"section">>(
  function SidebarGroup({ className, ...props }, ref) {
    return <section {...props} ref={ref} className={cn("flex flex-col gap-1", className)} />;
  },
);

export const SidebarGroupLabel = forwardRef<HTMLHeadingElement, ComponentPropsWithoutRef<"h2">>(
  function SidebarGroupLabel({ className, ...props }, ref) {
    return <h2 {...props} ref={ref} className={cn("text-muted-foreground px-2 py-1 text-xs font-medium", className)} />;
  },
);

export const SidebarMenu = forwardRef<HTMLUListElement, ComponentPropsWithoutRef<"ul">>(
  function SidebarMenu({ className, ...props }, ref) {
    return <ul {...props} ref={ref} className={cn("m-0 flex list-none flex-col gap-1 p-0", className)} />;
  },
);

export const SidebarMenuItem = forwardRef<HTMLLIElement, ComponentPropsWithoutRef<"li">>(
  function SidebarMenuItem({ className, ...props }, ref) {
    return <li {...props} ref={ref} className={cn("min-w-0", className)} />;
  },
);

export const SidebarMenuButton = forwardRef<HTMLAnchorElement, ComponentPropsWithoutRef<"a">>(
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

export const SidebarFooter = forwardRef<HTMLDivElement, ComponentPropsWithoutRef<"div">>(
  function SidebarFooter({ className, ...props }, ref) {
    return <div {...props} ref={ref} className={cn("mt-auto border-t border-border p-3", className)} />;
  },
);
