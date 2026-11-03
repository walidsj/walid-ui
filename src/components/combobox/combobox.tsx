import { Combobox as BaseCombobox } from "@base-ui/react/combobox";
import { IconCheck, IconChevronDown, IconX } from "@tabler/icons-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "../../lib/cn";

const ComboboxRoot = BaseCombobox.Root;
const ComboboxLabel = BaseCombobox.Label;
const ComboboxValue = BaseCombobox.Value;
const ComboboxGroup = BaseCombobox.Group;
const ComboboxItemIndicator = BaseCombobox.ItemIndicator;
const ComboboxSeparator = BaseCombobox.Separator;

function ComboboxInputGroup({ className, ...props }: ComponentProps<typeof BaseCombobox.InputGroup>) {
  return (
    <BaseCombobox.InputGroup
      {...props}
      className={cn(
        "rounded-ui-md bg-background shadow-ui-border focus-within:shadow-none focus-within:outline-1 focus-within:outline-link-foreground relative flex h-10 w-full items-center outline-none",
        className,
      )}
    />
  );
}

function ComboboxInput({ className, ...props }: ComponentProps<typeof BaseCombobox.Input>) {
  return (
    <BaseCombobox.Input
      {...props}
      className={cn("text-foreground placeholder:text-muted-foreground h-full min-w-0 flex-1 bg-transparent px-3 text-sm outline-none", className)}
    />
  );
}

function ComboboxClear({ className, ...props }: ComponentProps<typeof BaseCombobox.Clear>) {
  return (
    <BaseCombobox.Clear
      {...props}
      aria-label="Clear selection"
      className={cn("text-muted-foreground hover:text-foreground flex h-full w-8 shrink-0 items-center justify-center text-sm outline-none", className)}
    >
      <IconX size={16} aria-hidden="true" />
    </BaseCombobox.Clear>
  );
}

function ComboboxTrigger({ className, ...props }: ComponentProps<typeof BaseCombobox.Trigger>) {
  return (
    <BaseCombobox.Trigger
      {...props}
      aria-label="Open options"
      className={cn("text-muted-foreground hover:text-foreground flex h-full w-8 shrink-0 items-center justify-center text-sm outline-none", className)}
    >
      <IconChevronDown size={16} aria-hidden="true" />
    </BaseCombobox.Trigger>
  );
}

export interface ComboboxContentProps extends Omit<ComponentProps<typeof BaseCombobox.Popup>, "children"> {
  children?: ComponentProps<typeof BaseCombobox.List>["children"];
  empty?: ReactNode;
  listClassName?: string;
}

function ComboboxContent({ className, children, empty = "No results found.", listClassName, ...props }: ComboboxContentProps) {
  return (
    <BaseCombobox.Portal>
      <BaseCombobox.Positioner sideOffset={4} className="outline-none">
        <BaseCombobox.Popup
          {...props}
          className={cn(
            "rounded-ui-lg bg-background text-foreground origin-[var(--transform-origin)] max-h-72 min-w-[var(--anchor-width)] overflow-hidden p-1 shadow-ui-menu outline-none transition-[transform,opacity] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] data-ending-style:scale-[0.95] data-ending-style:opacity-0 data-starting-style:scale-[0.95] data-starting-style:opacity-0",
            className,
          )}
        >
          <BaseCombobox.Empty className="text-muted-foreground px-2 py-3 text-sm">{empty}</BaseCombobox.Empty>
          <BaseCombobox.List className={cn("max-h-64 overflow-y-auto overscroll-contain outline-none data-empty:p-0", listClassName)}>
            {children}
          </BaseCombobox.List>
        </BaseCombobox.Popup>
      </BaseCombobox.Positioner>
    </BaseCombobox.Portal>
  );
}

function ComboboxGroupLabel({ className, ...props }: ComponentProps<typeof BaseCombobox.GroupLabel>) {
  return <BaseCombobox.GroupLabel {...props} className={cn("text-muted-foreground px-2 py-1.5 text-xs font-medium", className)} />;
}

function ComboboxItem({ className, children, ...props }: ComponentProps<typeof BaseCombobox.Item>) {
  return (
    <BaseCombobox.Item
      {...props}
      className={cn(
        "data-highlighted:bg-muted rounded-ui-sm relative flex cursor-default items-center gap-2 py-1.5 pr-8 pl-2 text-sm outline-none select-none data-disabled:pointer-events-none data-disabled:opacity-50",
        className,
      )}
    >
      {children}
      <BaseCombobox.ItemIndicator className="absolute right-2 flex"><IconCheck size={16} aria-hidden="true" /></BaseCombobox.ItemIndicator>
    </BaseCombobox.Item>
  );
}

export const Combobox = Object.assign(ComboboxRoot, {
  Trigger: ComboboxTrigger,
  Value: ComboboxValue,
  Input: ComboboxInput,
  InputGroup: ComboboxInputGroup,
  Content: ComboboxContent,
  Group: ComboboxGroup,
  GroupLabel: ComboboxGroupLabel,
  Item: ComboboxItem,
  ItemIndicator: ComboboxItemIndicator,
  Label: ComboboxLabel,
  Separator: ComboboxSeparator,
  Clear: ComboboxClear,
});
