import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import { cva, type VariantProps } from "class-variance-authority";
import { type ComponentProps, type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "../../lib/cn";

const sheetVariants = cva(
  "bg-background text-foreground border-border pointer-events-auto fixed z-50 flex flex-col gap-4 p-6 shadow-ui-modal outline-none transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]",
  {
    variants: {
      side: {
        right: "inset-y-0 right-0 h-full w-full max-w-md border-y-0 border-r-0 data-ending-style:translate-x-full data-starting-style:translate-x-full",
        left: "inset-y-0 left-0 h-full w-full max-w-md border-y-0 border-l-0 data-ending-style:-translate-x-full data-starting-style:-translate-x-full",
        top: "inset-x-0 top-0 max-h-[85vh] w-full border-x-0 border-t-0 data-ending-style:-translate-y-full data-starting-style:-translate-y-full",
        bottom: "inset-x-0 bottom-0 max-h-[85vh] w-full border-x-0 border-b-0 data-ending-style:translate-y-full data-starting-style:translate-y-full",
      },
    },
    defaultVariants: { side: "right" },
  },
);

export type SheetSide = NonNullable<VariantProps<typeof sheetVariants>["side"]>;

const SheetRoot = BaseDialog.Root;
const SheetTrigger = BaseDialog.Trigger;
const SheetClose = BaseDialog.Close;

export interface SheetContentProps extends ComponentProps<typeof BaseDialog.Popup> {
  side?: SheetSide;
}

function SheetContent({ className, children, side = "right", ...props }: SheetContentProps) {
  return (
    <BaseDialog.Portal>
      <BaseDialog.Backdrop className="fixed inset-0 z-40 bg-black/45 transition-opacity duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] data-ending-style:opacity-0 data-starting-style:opacity-0" />
      <BaseDialog.Viewport className="pointer-events-none fixed inset-0 z-50">
        <BaseDialog.Popup {...props} className={cn(sheetVariants({ side }), className)}>
          {children}
        </BaseDialog.Popup>
      </BaseDialog.Viewport>
    </BaseDialog.Portal>
  );
}

function SheetTitle({ className, ...props }: ComponentProps<typeof BaseDialog.Title>) {
  return <BaseDialog.Title {...props} className={cn("text-foreground text-lg font-semibold tracking-tight", className)} />;
}

function SheetDescription({ className, ...props }: ComponentProps<typeof BaseDialog.Description>) {
  return <BaseDialog.Description {...props} className={cn("text-muted-foreground text-sm", className)} />;
}

const SheetHeader = forwardRef<HTMLDivElement, ComponentPropsWithoutRef<"div">>(
  function SheetHeader({ className, ...props }, ref) {
    return <div {...props} ref={ref} className={cn("flex flex-col gap-1", className)} />;
  },
);

const SheetFooter = forwardRef<HTMLDivElement, ComponentPropsWithoutRef<"div">>(
  function SheetFooter({ className, ...props }, ref) {
    return <div {...props} ref={ref} className={cn("mt-auto flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", className)} />;
  },
);

export const Sheet = Object.assign(SheetRoot, {
  Trigger: SheetTrigger,
  Close: SheetClose,
  Content: SheetContent,
  Description: SheetDescription,
  Footer: SheetFooter,
  Header: SheetHeader,
  Title: SheetTitle,
});
