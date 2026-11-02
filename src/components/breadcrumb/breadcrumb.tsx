import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "../../lib/cn";

export function Breadcrumb({ ...props }: ComponentPropsWithoutRef<"nav">) {
  return <nav aria-label="breadcrumb" {...props} />;
}

export const BreadcrumbList = forwardRef<HTMLOListElement, ComponentPropsWithoutRef<"ol">>(
  function BreadcrumbList({ className, ...props }, ref) {
    return <ol {...props} ref={ref} className={cn("text-muted-foreground flex flex-wrap items-center gap-2 text-sm", className)} />;
  },
);

export const BreadcrumbItem = forwardRef<HTMLLIElement, ComponentPropsWithoutRef<"li">>(
  function BreadcrumbItem({ className, ...props }, ref) {
    return <li {...props} ref={ref} className={cn("inline-flex items-center gap-2", className)} />;
  },
);

export const BreadcrumbLink = forwardRef<HTMLAnchorElement, ComponentPropsWithoutRef<"a">>(
  function BreadcrumbLink({ className, ...props }, ref) {
    return <a {...props} ref={ref} className={cn("hover:text-foreground transition-colors", className)} />;
  },
);

export const BreadcrumbPage = forwardRef<HTMLSpanElement, ComponentPropsWithoutRef<"span">>(
  function BreadcrumbPage({ className, ...props }, ref) {
    return <span {...props} ref={ref} aria-current="page" className={cn("text-foreground font-normal", className)} />;
  },
);

export function BreadcrumbSeparator({ className, children = "/", ...props }: ComponentPropsWithoutRef<"li">) {
  return <li {...props} aria-hidden="true" className={cn("text-muted-foreground [&>svg]:size-3.5", className)}>{children}</li>;
}
