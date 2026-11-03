import { Drawer as BaseDrawer } from "@base-ui/react/drawer";
import type { ComponentProps, ComponentPropsWithoutRef } from "react";
import { forwardRef } from "react";
import { cn } from "../../lib/cn";

const DrawerRoot = BaseDrawer.Root;
const DrawerTrigger = BaseDrawer.Trigger;
const DrawerClose = BaseDrawer.Close;

function DrawerContent({ className, children, ...props }: ComponentProps<typeof BaseDrawer.Popup>) {
  return (
    <BaseDrawer.Portal>
      <BaseDrawer.Backdrop className="fixed inset-0 z-40 bg-black/45 transition-opacity duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] data-ending-style:opacity-0 data-starting-style:opacity-0" />
      <BaseDrawer.Viewport className="pointer-events-none fixed inset-0 z-50 flex items-end justify-center p-3">
        <BaseDrawer.Popup {...props} className={cn("rounded-ui-lg bg-background text-foreground pointer-events-auto max-h-[85dvh] w-full max-w-lg overflow-y-auto p-6 shadow-ui-modal outline-none transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] data-ending-style:translate-y-full data-starting-style:translate-y-full", className)}>
          <BaseDrawer.Content className="mx-auto w-full max-w-2xl">{children}</BaseDrawer.Content>
        </BaseDrawer.Popup>
      </BaseDrawer.Viewport>
    </BaseDrawer.Portal>
  );
}

function DrawerTitle({ className, ...props }: ComponentProps<typeof BaseDrawer.Title>) {
  return <BaseDrawer.Title {...props} className={cn("text-foreground text-lg font-semibold tracking-tight", className)} />;
}

function DrawerDescription({ className, ...props }: ComponentProps<typeof BaseDrawer.Description>) {
  return <BaseDrawer.Description {...props} className={cn("text-muted-foreground mt-2 text-sm", className)} />;
}

const DrawerHeader = forwardRef<HTMLDivElement, ComponentPropsWithoutRef<"div">>(
  function DrawerHeader({ className, ...props }, ref) {
    return <div {...props} ref={ref} className={cn("flex flex-col gap-1", className)} />;
  },
);

const DrawerFooter = forwardRef<HTMLDivElement, ComponentPropsWithoutRef<"div">>(
  function DrawerFooter({ className, ...props }, ref) {
    return <div {...props} ref={ref} className={cn("mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", className)} />;
  },
);

export const Drawer = Object.assign(DrawerRoot, {
  Trigger: DrawerTrigger,
  Close: DrawerClose,
  Content: DrawerContent,
  Description: DrawerDescription,
  Footer: DrawerFooter,
  Header: DrawerHeader,
  Title: DrawerTitle,
});
