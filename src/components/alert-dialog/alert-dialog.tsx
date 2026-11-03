import { AlertDialog as BaseAlertDialog } from "@base-ui/react/alert-dialog";
import { type ComponentProps, type ComponentPropsWithoutRef, forwardRef } from "react";
import { buttonVariants } from "../button/button";
import { cn } from "../../lib/cn";

const AlertDialogRoot = BaseAlertDialog.Root;
const AlertDialogTrigger = BaseAlertDialog.Trigger;

function AlertDialogContent({ className, children, ...props }: ComponentProps<typeof BaseAlertDialog.Popup>) {
  return (
    <BaseAlertDialog.Portal>
      <BaseAlertDialog.Backdrop className="fixed inset-0 z-40 bg-black/45 transition-opacity data-ending-style:opacity-0 data-starting-style:opacity-0" />
      <BaseAlertDialog.Viewport className="fixed inset-0 z-50 grid place-items-center overflow-y-auto p-4">
        <BaseAlertDialog.Popup
          {...props}
          className={cn(
            "rounded-ui-lg border-border bg-background text-foreground w-full max-w-md border p-6 shadow-[0_8px_30px_rgb(0,0,0,0.12)] outline-none transition-[transform,opacity] data-ending-style:scale-[0.98] data-ending-style:opacity-0 data-starting-style:scale-[0.98] data-starting-style:opacity-0",
            className,
          )}
        >
          {children}
        </BaseAlertDialog.Popup>
      </BaseAlertDialog.Viewport>
    </BaseAlertDialog.Portal>
  );
}

function AlertDialogTitle({ className, ...props }: ComponentProps<typeof BaseAlertDialog.Title>) {
  return <BaseAlertDialog.Title {...props} className={cn("text-foreground text-lg font-semibold tracking-tight", className)} />;
}

function AlertDialogDescription({ className, ...props }: ComponentProps<typeof BaseAlertDialog.Description>) {
  return <BaseAlertDialog.Description {...props} className={cn("text-muted-foreground mt-2 text-sm", className)} />;
}

const AlertDialogHeader = forwardRef<HTMLDivElement, ComponentPropsWithoutRef<"div">>(
  function AlertDialogHeader({ className, ...props }, ref) {
    return <div {...props} ref={ref} className={cn("flex flex-col", className)} />;
  },
);

const AlertDialogFooter = forwardRef<HTMLDivElement, ComponentPropsWithoutRef<"div">>(
  function AlertDialogFooter({ className, ...props }, ref) {
    return <div {...props} ref={ref} className={cn("mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", className)} />;
  },
);

export interface AlertDialogActionProps extends ComponentProps<typeof BaseAlertDialog.Close> {
  variant?: "primary" | "danger";
}

function AlertDialogAction({ className, variant = "primary", ...props }: AlertDialogActionProps) {
  return <BaseAlertDialog.Close {...props} className={cn(buttonVariants({ variant, size: "md" }), className)} />;
}

function AlertDialogCancel({ className, ...props }: ComponentProps<typeof BaseAlertDialog.Close>) {
  return <BaseAlertDialog.Close {...props} className={cn(buttonVariants({ variant: "outline", size: "md" }), className)} />;
}

export const AlertDialog = Object.assign(AlertDialogRoot, {
  Trigger: AlertDialogTrigger,
  Action: AlertDialogAction,
  Cancel: AlertDialogCancel,
  Content: AlertDialogContent,
  Description: AlertDialogDescription,
  Footer: AlertDialogFooter,
  Header: AlertDialogHeader,
  Title: AlertDialogTitle,
});
