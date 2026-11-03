import { Radio as BaseRadio } from "@base-ui/react/radio";
import { RadioGroup as BaseRadioGroup } from "@base-ui/react/radio-group";
import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";

function RadioGroupRoot({ className, ...props }: ComponentProps<typeof BaseRadioGroup>) {
  return <BaseRadioGroup {...props} className={cn("grid gap-2", className)} />;
}

function RadioGroupItem({ className, ...props }: ComponentProps<typeof BaseRadio.Root>) {
  return <BaseRadio.Root {...props} className={cn("rounded-full border-border text-primary focus-visible:border-ring focus-visible:ring-ring/40 size-4 shrink-0 border outline-none focus-visible:ring-2 disabled:cursor-not-allowed disabled:opacity-50", className)}><BaseRadio.Indicator className="flex items-center justify-center"><span className="bg-current size-2 rounded-full" /></BaseRadio.Indicator></BaseRadio.Root>;
}

export const RadioGroup = Object.assign(RadioGroupRoot, { Item: RadioGroupItem });
