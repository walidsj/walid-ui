import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";

const DialogRoot = BaseDialog.Root;
const DialogTrigger = BaseDialog.Trigger;
const DialogClose = BaseDialog.Close;

function DialogContent({ className, children, ...props }: ComponentProps<typeof BaseDialog.Popup>) {
  return (
    <BaseDialog.Portal>
      <BaseDialog.Backdrop className="fixed inset-0 bg-black/45 transition-opacity" />
      <BaseDialog.Viewport className="fixed inset-0 grid place-items-center overflow-y-auto p-4">
        <BaseDialog.Popup {...props} className={cn("rounded-ui-lg border-border bg-background text-foreground w-full max-w-lg border p-6 shadow-[0_1px_1px_rgb(0,0,0,0.02),0_8px_16px_-8px_rgb(0,0,0,0.08),0_24px_48px_-12px_rgb(0,0,0,0.18)] outline-none", className)}>
          {children}
        </BaseDialog.Popup>
      </BaseDialog.Viewport>
    </BaseDialog.Portal>
  );
}

function DialogTitle({ className, ...props }: ComponentProps<typeof BaseDialog.Title>) {
  return <BaseDialog.Title {...props} className={cn("text-foreground text-lg font-semibold tracking-tight", className)} />;
}

function DialogDescription({ className, ...props }: ComponentProps<typeof BaseDialog.Description>) {
  return <BaseDialog.Description {...props} className={cn("text-muted-foreground mt-2 text-sm", className)} />;
}

export const Dialog = Object.assign(DialogRoot, {
  Trigger: DialogTrigger,
  Close: DialogClose,
  Content: DialogContent,
  Title: DialogTitle,
  Description: DialogDescription,
});
