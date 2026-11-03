import { NumberField as BaseNumberField } from "@base-ui/react/number-field";
import { IconMinus, IconPlus } from "@tabler/icons-react";
import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";

const NumberFieldRoot = BaseNumberField.Root;

function NumberFieldGroup({ className, ...props }: ComponentProps<typeof BaseNumberField.Group>) {
  return <BaseNumberField.Group {...props} className={cn("rounded-ui-md border-border bg-background focus-within:border-ring focus-within:ring-ring/40 flex h-10 items-center border outline-none focus-within:ring-2", className)} />;
}

function NumberFieldInput({ className, ...props }: ComponentProps<typeof BaseNumberField.Input>) {
  return <BaseNumberField.Input {...props} className={cn("text-foreground min-w-0 flex-1 bg-transparent px-3 text-sm outline-none", className)} />;
}

function NumberFieldIncrement({ className, ...props }: ComponentProps<typeof BaseNumberField.Increment>) {
  return <BaseNumberField.Increment {...props} className={cn("border-border text-muted-foreground hover:bg-muted flex h-full items-center justify-center border-l px-3", className)}><IconPlus size={16} aria-hidden="true" /></BaseNumberField.Increment>;
}

function NumberFieldDecrement({ className, ...props }: ComponentProps<typeof BaseNumberField.Decrement>) {
  return <BaseNumberField.Decrement {...props} className={cn("border-border text-muted-foreground hover:bg-muted flex h-full items-center justify-center border-r px-3", className)}><IconMinus size={16} aria-hidden="true" /></BaseNumberField.Decrement>;
}

export const NumberField = Object.assign(NumberFieldRoot, {
  Group: NumberFieldGroup,
  Input: NumberFieldInput,
  Increment: NumberFieldIncrement,
  Decrement: NumberFieldDecrement,
});
