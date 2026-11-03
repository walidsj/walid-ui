import { cva, type VariantProps } from "class-variance-authority";
import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "../../lib/cn";

const alertVariants = cva("rounded-ui-lg border p-4 text-sm", {
  variants: {
    variant: {
      default: "border-border bg-background text-foreground",
      danger: "border-danger/40 bg-danger/10 text-foreground [&>svg]:text-danger",
      success: "border-success-foreground/30 bg-success text-success-foreground",
      warning: "border-warning-foreground/30 bg-warning text-warning-foreground",
    },
  },
  defaultVariants: { variant: "default" },
});

export interface AlertProps extends ComponentPropsWithoutRef<"div">, VariantProps<typeof alertVariants> {}

const AlertRoot = forwardRef<HTMLDivElement, AlertProps>(function AlertRoot(
  { className, variant = "default", ...props }, ref,
) {
  return <div {...props} ref={ref} role="alert" className={cn(alertVariants({ variant }), className)} />;
});

const AlertTitle = forwardRef<HTMLHeadingElement, ComponentPropsWithoutRef<"h5">>(
  function AlertTitle({ className, ...props }, ref) {
    return <h5 {...props} ref={ref} className={cn("mb-1 font-medium leading-none tracking-tight", className)} />;
  },
);

const AlertDescription = forwardRef<HTMLParagraphElement, ComponentPropsWithoutRef<"div">>(
  function AlertDescription({ className, ...props }, ref) {
    return <div {...props} ref={ref} className={cn("text-sm opacity-90 [&_p]:leading-relaxed", className)} />;
  },
);

export const Alert = Object.assign(AlertRoot, {
  Title: AlertTitle,
  Description: AlertDescription,
});
