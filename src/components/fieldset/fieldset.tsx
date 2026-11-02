import { Fieldset as BaseFieldset } from "@base-ui/react/fieldset";
import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";

export function Fieldset({ className, ...props }: ComponentProps<typeof BaseFieldset.Root>) {
  return <BaseFieldset.Root {...props} className={cn("flex min-w-0 flex-col gap-4", className)} />;
}

export function FieldsetLegend({ className, ...props }: ComponentProps<typeof BaseFieldset.Legend>) {
  return <BaseFieldset.Legend {...props} className={cn("text-foreground mb-1 text-sm font-semibold", className)} />;
}
