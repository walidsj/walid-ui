import { Autocomplete as BaseAutocomplete } from "@base-ui/react/autocomplete";
import { IconX } from "@tabler/icons-react";
import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";

const AutocompleteRoot = BaseAutocomplete.Root;

function AutocompleteInputGroup({ className, ...props }: ComponentProps<typeof BaseAutocomplete.InputGroup>) {
  return <BaseAutocomplete.InputGroup {...props} className={cn("rounded-ui-md bg-background shadow-ui-border focus-within:shadow-none focus-within:outline-1 focus-within:outline-link-foreground relative flex h-10 w-full items-center", className)} />;
}

function AutocompleteInput({ className, ...props }: ComponentProps<typeof BaseAutocomplete.Input>) {
  return <BaseAutocomplete.Input {...props} className={cn("text-foreground placeholder:text-muted-foreground h-full min-w-0 flex-1 bg-transparent px-3 text-sm outline-none", className)} />;
}

function AutocompleteClear({ className, ...props }: ComponentProps<typeof BaseAutocomplete.Clear>) {
  return <BaseAutocomplete.Clear {...props} aria-label="Clear input" className={cn("text-muted-foreground hover:text-foreground flex h-full w-8 items-center justify-center text-sm", className)}><IconX size={16} aria-hidden="true" /></BaseAutocomplete.Clear>;
}

function AutocompleteContent({ className, children, ...props }: ComponentProps<typeof BaseAutocomplete.Popup>) {
  return (
    <BaseAutocomplete.Portal>
      <BaseAutocomplete.Positioner sideOffset={4} className="z-50 outline-none">
        <BaseAutocomplete.Popup {...props} className={cn("rounded-ui-lg bg-background text-foreground origin-[var(--transform-origin)] min-w-[var(--anchor-width)] overflow-hidden p-1 shadow-ui-menu outline-none transition-[transform,opacity] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] data-[ending-style]:scale-[0.95] data-[ending-style]:opacity-0 data-[starting-style]:scale-[0.95] data-[starting-style]:opacity-0", className)}>
          <BaseAutocomplete.Empty className="text-muted-foreground px-2 py-3 text-sm">No results found.</BaseAutocomplete.Empty>
          <BaseAutocomplete.List className="max-h-64 overflow-y-auto overscroll-contain outline-none data-empty:p-0">{children}</BaseAutocomplete.List>
        </BaseAutocomplete.Popup>
      </BaseAutocomplete.Positioner>
    </BaseAutocomplete.Portal>
  );
}

function AutocompleteItem({ className, ...props }: ComponentProps<typeof BaseAutocomplete.Item>) {
  return <BaseAutocomplete.Item {...props} className={cn("data-highlighted:bg-muted rounded-ui-sm flex cursor-default items-center px-2 py-1.5 text-sm outline-none select-none data-disabled:opacity-50", className)} />;
}

export const Autocomplete = Object.assign(AutocompleteRoot, {
  InputGroup: AutocompleteInputGroup,
  Input: AutocompleteInput,
  Content: AutocompleteContent,
  Item: AutocompleteItem,
  Clear: AutocompleteClear,
});
