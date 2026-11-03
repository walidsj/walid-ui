import { Field as BaseField } from "@base-ui/react/field";
import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";

const FieldRoot = BaseField.Root;

function FieldLabel({ className, ...props }: ComponentProps<typeof BaseField.Label>) {
  return <BaseField.Label {...props} className={cn("text-foreground text-sm font-medium", className)} />;
}

function FieldDescription({ className, ...props }: ComponentProps<typeof BaseField.Description>) {
  return <BaseField.Description {...props} className={cn("text-muted-foreground text-sm", className)} />;
}

function FieldError({ className, ...props }: ComponentProps<typeof BaseField.Error>) {
  return <BaseField.Error {...props} className={cn("text-danger text-sm", className)} />;
}

export const Field = Object.assign(FieldRoot, { Label: FieldLabel, Description: FieldDescription, Error: FieldError });
