import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "../../lib/cn";

const TableRoot = forwardRef<HTMLTableElement, ComponentPropsWithoutRef<"table">>(
  function Table({ className, ...props }, ref) {
    return <div className="relative w-full overflow-auto"><table {...props} ref={ref} className={cn("w-full caption-bottom text-sm", className)} /></div>;
  },
);

const TableHeader = forwardRef<HTMLTableSectionElement, ComponentPropsWithoutRef<"thead">>(
  function TableHeader({ className, ...props }, ref) {
    return <thead {...props} ref={ref} className={cn("[&_tr]:border-b-border [&_tr]:border-b", className)} />;
  },
);

const TableBody = forwardRef<HTMLTableSectionElement, ComponentPropsWithoutRef<"tbody">>(
  function TableBody({ className, ...props }, ref) {
    return <tbody {...props} ref={ref} className={cn("[&_tr:last-child]:border-0", className)} />;
  },
);

const TableFooter = forwardRef<HTMLTableSectionElement, ComponentPropsWithoutRef<"tfoot">>(
  function TableFooter({ className, ...props }, ref) {
    return <tfoot {...props} ref={ref} className={cn("bg-muted/50 border-t-border font-medium [&>tr]:last:border-b-0", className)} />;
  },
);

const TableRow = forwardRef<HTMLTableRowElement, ComponentPropsWithoutRef<"tr">>(
  function TableRow({ className, ...props }, ref) {
    return <tr {...props} ref={ref} className={cn("border-b-border hover:bg-muted/50 data-[state=selected]:bg-muted border-b transition-[background-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)]", className)} />;
  },
);

const TableHead = forwardRef<HTMLTableCellElement, ComponentPropsWithoutRef<"th">>(
  function TableHead({ className, ...props }, ref) {
    return <th {...props} ref={ref} className={cn("text-muted-foreground h-10 px-3 text-left align-middle text-xs font-medium", className)} />;
  },
);

const TableCell = forwardRef<HTMLTableCellElement, ComponentPropsWithoutRef<"td">>(
  function TableCell({ className, ...props }, ref) {
    return <td {...props} ref={ref} className={cn("text-foreground px-3 py-3 align-middle", className)} />;
  },
);

const TableCaption = forwardRef<HTMLTableCaptionElement, ComponentPropsWithoutRef<"caption">>(
  function TableCaption({ className, ...props }, ref) {
    return <caption {...props} ref={ref} className={cn("text-muted-foreground mt-4 text-sm", className)} />;
  },
);

export const Table = Object.assign(TableRoot, {
  Header: TableHeader,
  Body: TableBody,
  Footer: TableFooter,
  Row: TableRow,
  Head: TableHead,
  Cell: TableCell,
  Caption: TableCaption,
});
