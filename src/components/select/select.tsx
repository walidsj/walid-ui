import { Select as BaseSelect } from "@base-ui/react/select";
import { IconChevronDown, IconCheck } from "@tabler/icons-react";
import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";

const SelectRoot = BaseSelect.Root;
const SelectGroup = BaseSelect.Group;
const SelectValue = BaseSelect.Value;

function SelectTrigger({ className, children, ...props }: ComponentProps<typeof BaseSelect.Trigger>) {
  return <BaseSelect.Trigger {...props} className={cn("rounded-ui-md border-border bg-background text-foreground aria-invalid:border-danger focus-visible:border-ring focus-visible:ring-ring/40 flex h-10 w-full items-center justify-between gap-2 border px-3 text-sm outline-none focus-visible:ring-2 disabled:cursor-not-allowed disabled:opacity-50", className)}>{children}<BaseSelect.Icon className="text-muted-foreground flex"><IconChevronDown size={16} aria-hidden="true" /></BaseSelect.Icon></BaseSelect.Trigger>;
}

function SelectContent({ className, children, ...props }: ComponentProps<typeof BaseSelect.Popup>) {
  return <BaseSelect.Portal><BaseSelect.Positioner sideOffset={4}><BaseSelect.Popup {...props} className={cn("rounded-ui-lg border-border bg-background text-foreground max-h-72 min-w-32 overflow-y-auto border p-1 shadow-[0_8px_30px_rgb(0,0,0,0.12)] outline-none", className)}><BaseSelect.List>{children}</BaseSelect.List></BaseSelect.Popup></BaseSelect.Positioner></BaseSelect.Portal>;
}

function SelectItem({ className, children, ...props }: ComponentProps<typeof BaseSelect.Item>) {
  return <BaseSelect.Item {...props} className={cn("focus:bg-muted data-[highlighted]:bg-muted relative flex cursor-default items-center rounded-ui-sm py-1.5 pr-8 pl-2 text-sm outline-none select-none", className)}><BaseSelect.ItemText>{children}</BaseSelect.ItemText><BaseSelect.ItemIndicator className="absolute right-2 flex"><IconCheck size={16} aria-hidden="true" /></BaseSelect.ItemIndicator></BaseSelect.Item>;
}

export const Select = Object.assign(SelectRoot, {
  Trigger: SelectTrigger,
  Value: SelectValue,
  Content: SelectContent,
  Group: SelectGroup,
  Item: SelectItem,
});
