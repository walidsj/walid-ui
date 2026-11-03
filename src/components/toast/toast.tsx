import { Toast as BaseToast } from "@base-ui/react/toast";
import { IconX } from "@tabler/icons-react";
import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";

export const ToastProvider = BaseToast.Provider;
export const useToastManager = BaseToast.useToastManager;
const ToastRoot = BaseToast.Root;
const ToastClose = BaseToast.Close;
const ToastAction = BaseToast.Action;
const ToastTitle = BaseToast.Title;
const ToastDescription = BaseToast.Description;
const ToastViewport = BaseToast.Viewport;

function ToastContent({ className, ...props }: ComponentProps<typeof BaseToast.Content>) {
  return <BaseToast.Content {...props} className={cn("flex items-start gap-3 p-4", className)} />;
}

export const Toast = Object.assign(ToastRoot, {
  Title: ToastTitle,
  Description: ToastDescription,
  Action: ToastAction,
  Close: ToastClose,
  Content: ToastContent,
  Viewport: ToastViewport,
});

export function Toaster() {
  const { toasts } = BaseToast.useToastManager();

  return (
    <BaseToast.Portal>
      <BaseToast.Viewport className="fixed right-4 bottom-4 z-50 flex w-[min(22rem,calc(100vw-2rem))] flex-col gap-2 outline-none">
        {toasts.map((toast) => (
          <BaseToast.Root
            key={toast.id}
            toast={toast}
            swipeDirection={["down", "right"]}
            className="rounded-ui-lg bg-background text-foreground w-full p-0 shadow-ui-menu transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] data-ending-style:translate-y-2 data-ending-style:opacity-0 data-limited:hidden data-starting-style:translate-y-2 data-starting-style:opacity-0"
          >
            <ToastContent>
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <BaseToast.Title className="text-sm font-medium" />
                <BaseToast.Description className="text-muted-foreground text-sm" />
              </div>
              <BaseToast.Action className="text-link focus-visible:ring-ring shrink-0 rounded-ui-sm px-1 text-sm font-medium outline-none focus-visible:ring-2" />
              <BaseToast.Close
                aria-label="Dismiss notification"
                className="text-muted-foreground hover:bg-muted focus-visible:ring-ring -m-1 shrink-0 rounded-ui-sm p-1 leading-none outline-none focus-visible:ring-2"
              >
                <IconX size={16} aria-hidden="true" />
              </BaseToast.Close>
            </ToastContent>
          </BaseToast.Root>
        ))}
      </BaseToast.Viewport>
    </BaseToast.Portal>
  );
}
