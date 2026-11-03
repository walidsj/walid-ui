import { Meter as BaseMeter } from "@base-ui/react/meter";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "../../lib/cn";

const meterIndicatorVariants = cva("h-full rounded-full transition-[width] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)]", {
  variants: {
    variant: {
      primary: "bg-primary",
      success: "bg-success-foreground",
      warning: "bg-warning-foreground",
      danger: "bg-danger",
    },
  },
  defaultVariants: { variant: "primary" },
});

export type MeterVariant = NonNullable<VariantProps<typeof meterIndicatorVariants>["variant"]>;

export interface MeterProps extends ComponentProps<typeof BaseMeter.Root> {
  label?: ReactNode;
  variant?: MeterVariant;
}

export function Meter({ className, label, variant = "primary", ...props }: MeterProps) {
  return (
    <BaseMeter.Root {...props} className={cn("flex w-full flex-col gap-2", className)}>
      <div className="flex items-baseline justify-between gap-3">
        {label === undefined ? <span /> : <BaseMeter.Label className="text-foreground text-sm font-medium">{label}</BaseMeter.Label>}
        <BaseMeter.Value className="text-muted-foreground text-sm tabular-nums" />
      </div>
      <BaseMeter.Track className="bg-muted h-2 overflow-hidden rounded-full">
        <BaseMeter.Indicator className={cn(meterIndicatorVariants({ variant }))} />
      </BaseMeter.Track>
    </BaseMeter.Root>
  );
}
