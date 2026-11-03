import { Select as BaseSelect } from "@base-ui/react/select";
import { IconChevronDown, IconCheck } from "@tabler/icons-react";
import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";

const SelectRoot = BaseSelect.Root;
const SelectGroup = BaseSelect.Group;
const SelectValue = BaseSelect.Value;

function SelectTrigger({ className, children, ...props }: ComponentProps<typeof BaseSelect.Trigger>) {
  return <BaseSelect.Trigger {...props} className={cn("rounded-ui-md bg-background text-foreground shadow-ui-border aria-invalid:shadow-[0_0_0_1px_var(--ui-danger)] flex h-10 w-full items-center justify-between gap-2 px-3 text-sm outline-none transition-[color,background-color,box-shadow] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] focus-visible:shadow-none focus-visible:outline-1 focus-visible:outline-link-foreground disabled:cursor-not-allowed disabled:opacity-50", className)}>{children}<BaseSelect.Icon className="text-muted-foreground flex transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] data-[popup-open]:rotate-180"><IconChevronDown size={16} aria-hidden="true" /></BaseSelect.Icon></BaseSelect.Trigger>;
}

function SelectContent({ className, children, ...props }: ComponentProps<typeof BaseSelect.Popup>) {
  return <BaseSelect.Portal><BaseSelect.Positioner sideOffset={4}><BaseSelect.Popup {...props} className={cn("rounded-ui-lg bg-background text-foreground origin-[var(--transform-origin)] max-h-72 min-w-32 overflow-y-auto p-1 shadow-ui-menu outline-none transition-[transform,opacity] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] data-[ending-style]:scale-[0.95] data-[ending-style]:opacity-0 data-[starting-style]:scale-[0.95] data-[starting-style]:opacity-0", className)}><BaseSelect.List>{children}</BaseSelect.List></BaseSelect.Popup></BaseSelect.Positioner></BaseSelect.Portal>;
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
