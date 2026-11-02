import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox";
import { IconCheck } from "@tabler/icons-react";
import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";

export function Checkbox({ className, ...props }: ComponentProps<typeof BaseCheckbox.Root>) {
  return (
    <BaseCheckbox.Root {...props} className={cn("rounded-ui-sm border-border data-[checked]:bg-primary data-[checked]:border-primary data-[checked]:text-primary-foreground focus-visible:border-ring focus-visible:ring-ring/40 size-4 shrink-0 border bg-background outline-none focus-visible:ring-2 disabled:cursor-not-allowed disabled:opacity-50", className)}>
      <BaseCheckbox.Indicator className="flex items-center justify-center text-current">
        <IconCheck size={12} stroke={3} aria-hidden="true" />
      </BaseCheckbox.Indicator>
    </BaseCheckbox.Root>
  );
}
