import { CheckboxGroup as BaseCheckboxGroup } from "@base-ui/react/checkbox-group";
import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";

export function CheckboxGroup({ className, ...props }: ComponentProps<typeof BaseCheckboxGroup>) {
  return <BaseCheckboxGroup {...props} className={cn("flex flex-col items-start gap-3", className)} />;
}
