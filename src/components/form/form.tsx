import { Form as BaseForm } from "@base-ui/react/form";
import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";

export function Form<FormValues extends Record<string, any> = Record<string, any>>({ className, ...props }: ComponentProps<typeof BaseForm<FormValues>>) {
  return <BaseForm<FormValues> {...props} className={cn("flex w-full flex-col gap-4", className)} />;
}
