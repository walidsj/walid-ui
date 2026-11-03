import { IconChevronLeft, IconChevronRight, IconDots } from "@tabler/icons-react";
import { cva, type VariantProps } from "class-variance-authority";
import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "../../lib/cn";

const paginationLinkVariants = cva(
  "rounded-ui-md focus-visible:ring-ring focus-visible:ring-offset-background inline-flex items-center justify-center gap-1 text-sm font-medium whitespace-nowrap transition-[color,background-color,border-color,box-shadow,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] outline-none select-none focus-visible:ring-2 focus-visible:ring-offset-2 active:scale-[0.97]",
  {
    variants: {
      variant: {
        ghost: "text-muted-foreground hover:bg-muted hover:text-foreground",
        outline: "border-border bg-background text-foreground border",
      },
      size: {
        default: "h-9 min-w-9 px-3",
        sm: "h-8 min-w-8 px-2.5 text-xs",
        icon: "size-9",
      },
    },
    defaultVariants: { variant: "ghost", size: "default" },
  },
);

export type PaginationLinkSize = NonNullable<VariantProps<typeof paginationLinkVariants>["size"]>;

const PaginationRoot = forwardRef<HTMLElement, ComponentPropsWithoutRef<"nav">>(
  function Pagination({ className, "aria-label": ariaLabel = "pagination", ...props }, ref) {
    return <nav {...props} ref={ref} aria-label={ariaLabel} className={cn("mx-auto flex w-full justify-center", className)} />;
  },
);

const PaginationContent = forwardRef<HTMLUListElement, ComponentPropsWithoutRef<"ul">>(
  function PaginationContent({ className, ...props }, ref) {
    return <ul {...props} ref={ref} className={cn("flex flex-row items-center gap-1", className)} />;
  },
);

const PaginationItem = forwardRef<HTMLLIElement, ComponentPropsWithoutRef<"li">>(
  function PaginationItem({ className, ...props }, ref) {
    return <li {...props} ref={ref} className={cn("", className)} />;
  },
);

export interface PaginationLinkProps extends ComponentPropsWithoutRef<"a"> {
  isActive?: boolean;
  size?: PaginationLinkSize;
}

const PaginationLink = forwardRef<HTMLAnchorElement, PaginationLinkProps>(
  function PaginationLink({ className, isActive = false, size = "default", ...props }, ref) {
    return (
      <a
        {...props}
        ref={ref}
        aria-current={isActive ? "page" : undefined}
        data-active={isActive ? "" : undefined}
        className={cn(paginationLinkVariants({ variant: isActive ? "outline" : "ghost", size }), className)}
      />
    );
  },
);

function PaginationPrevious({ className, "aria-label": ariaLabel = "Go to previous page", ...props }: Omit<PaginationLinkProps, "children">) {
  return (
    <PaginationLink {...props} aria-label={ariaLabel} className={cn("gap-1 pl-2.5", className)}>
      <span aria-hidden="true" className="flex"><IconChevronLeft size={16} /></span>
      <span>Previous</span>
    </PaginationLink>
  );
}

function PaginationNext({ className, "aria-label": ariaLabel = "Go to next page", ...props }: Omit<PaginationLinkProps, "children">) {
  return (
    <PaginationLink {...props} aria-label={ariaLabel} className={cn("gap-1 pr-2.5", className)}>
      <span>Next</span>
      <span aria-hidden="true" className="flex"><IconChevronRight size={16} /></span>
    </PaginationLink>
  );
}

function PaginationEllipsis({ className, ...props }: ComponentPropsWithoutRef<"span">) {
  return (
    <span {...props} aria-hidden="true" className={cn("text-muted-foreground flex size-9 items-center justify-center", className)}>
      <IconDots size={16} aria-hidden="true" /><span className="sr-only">More pages</span>
    </span>
  );
}

export const Pagination = Object.assign(PaginationRoot, {
  Content: PaginationContent,
  Item: PaginationItem,
  Link: PaginationLink,
  Previous: PaginationPrevious,
  Next: PaginationNext,
  Ellipsis: PaginationEllipsis,
});
