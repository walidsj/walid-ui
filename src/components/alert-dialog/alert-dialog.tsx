import { AlertDialog as BaseAlertDialog } from "@base-ui/react/alert-dialog";
import { type ComponentProps, type ComponentPropsWithoutRef, forwardRef } from "react";
import { buttonVariants } from "../button/button";
import { cn } from "../../lib/cn";

export const AlertDialog = BaseAlertDialog.Root;
export const AlertDialogTrigger = BaseAlertDialog.Trigger;

export function AlertDialogContent({ className, children, ...props }: ComponentProps<typeof BaseAlertDialog.Popup>) {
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

export function AlertDialogTitle({ className, ...props }: ComponentProps<typeof BaseAlertDialog.Title>) {
  return <BaseAlertDialog.Title {...props} className={cn("text-foreground text-lg font-semibold tracking-tight", className)} />;
}

export function AlertDialogDescription({ className, ...props }: ComponentProps<typeof BaseAlertDialog.Description>) {
  return <BaseAlertDialog.Description {...props} className={cn("text-muted-foreground mt-2 text-sm", className)} />;
}

export const AlertDialogHeader = forwardRef<HTMLDivElement, ComponentPropsWithoutRef<"div">>(
  function AlertDialogHeader({ className, ...props }, ref) {
    return <div {...props} ref={ref} className={cn("flex flex-col", className)} />;
  },
);

export const AlertDialogFooter = forwardRef<HTMLDivElement, ComponentPropsWithoutRef<"div">>(
  function AlertDialogFooter({ className, ...props }, ref) {
    return <div {...props} ref={ref} className={cn("mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", className)} />;
  },
);

export interface AlertDialogActionProps extends ComponentProps<typeof BaseAlertDialog.Close> {
  variant?: "primary" | "danger";
}

export function AlertDialogAction({ className, variant = "primary", ...props }: AlertDialogActionProps) {
  return <BaseAlertDialog.Close {...props} className={cn(buttonVariants({ variant, size: "md" }), className)} />;
}

export function AlertDialogCancel({ className, ...props }: ComponentProps<typeof BaseAlertDialog.Close>) {
  return <BaseAlertDialog.Close {...props} className={cn(buttonVariants({ variant: "outline", size: "md" }), className)} />;
}
