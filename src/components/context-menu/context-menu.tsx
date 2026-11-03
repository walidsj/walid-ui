import { ContextMenu as BaseContextMenu } from "@base-ui/react/context-menu";
import { IconCheck, IconCircleFilled } from "@tabler/icons-react";
import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";

const ContextMenuRoot = BaseContextMenu.Root;
const ContextMenuTrigger = BaseContextMenu.Trigger;

function ContextMenuContent({ className, ...props }: ComponentProps<typeof BaseContextMenu.Popup>) {
  return (
    <BaseContextMenu.Portal>
      <BaseContextMenu.Positioner className="z-50 outline-none">
        <BaseContextMenu.Popup {...props} className={cn("rounded-ui-lg border-border bg-background text-foreground min-w-40 border p-1 shadow-[0_8px_30px_rgb(0,0,0,0.12)] outline-none", className)} />
      </BaseContextMenu.Positioner>
    </BaseContextMenu.Portal>
  );
}

function ContextMenuItem({ className, ...props }: ComponentProps<typeof BaseContextMenu.Item>) {
  return <BaseContextMenu.Item {...props} className={cn("rounded-ui-sm focus:bg-muted focus:text-foreground relative flex cursor-default items-center gap-2 px-2 py-1.5 text-sm outline-none select-none data-disabled:pointer-events-none data-disabled:opacity-50", className)} />;
}

function ContextMenuCheckboxItem({ className, children, ...props }: ComponentProps<typeof BaseContextMenu.CheckboxItem>) {
  return (
    <BaseContextMenu.CheckboxItem {...props} className={cn("rounded-ui-sm focus:bg-muted focus:text-foreground relative flex cursor-default items-center py-1.5 pr-2 pl-8 text-sm outline-none select-none data-disabled:pointer-events-none data-disabled:opacity-50", className)}>
      <BaseContextMenu.CheckboxItemIndicator className="absolute left-2 flex"><IconCheck size={16} aria-hidden="true" /></BaseContextMenu.CheckboxItemIndicator>
      {children}
    </BaseContextMenu.CheckboxItem>
  );
}

function ContextMenuRadioGroup({ className, ...props }: ComponentProps<typeof BaseContextMenu.RadioGroup>) {
  return <BaseContextMenu.RadioGroup {...props} className={className} />;
}

function ContextMenuRadioItem({ className, children, ...props }: ComponentProps<typeof BaseContextMenu.RadioItem>) {
  return (
    <BaseContextMenu.RadioItem {...props} className={cn("rounded-ui-sm focus:bg-muted focus:text-foreground relative flex cursor-default items-center py-1.5 pr-2 pl-8 text-sm outline-none select-none data-disabled:pointer-events-none data-disabled:opacity-50", className)}>
      <BaseContextMenu.RadioItemIndicator className="absolute left-2 flex"><IconCircleFilled size={8} aria-hidden="true" /></BaseContextMenu.RadioItemIndicator>
      {children}
    </BaseContextMenu.RadioItem>
  );
}

function ContextMenuGroup({ className, ...props }: ComponentProps<typeof BaseContextMenu.Group>) {
  return <BaseContextMenu.Group {...props} className={className} />;
}

function ContextMenuLabel({ className, ...props }: ComponentProps<typeof BaseContextMenu.GroupLabel>) {
  return <BaseContextMenu.GroupLabel {...props} className={cn("text-muted-foreground px-2 py-1.5 text-xs font-medium", className)} />;
}

function ContextMenuSeparator({ className, ...props }: ComponentProps<typeof BaseContextMenu.Separator>) {
  return <BaseContextMenu.Separator {...props} className={cn("bg-border -mx-1 my-1 h-px", className)} />;
}

export const ContextMenu = Object.assign(ContextMenuRoot, {
  Trigger: ContextMenuTrigger,
  Content: ContextMenuContent,
  Item: ContextMenuItem,
  CheckboxItem: ContextMenuCheckboxItem,
  RadioGroup: ContextMenuRadioGroup,
  RadioItem: ContextMenuRadioItem,
  Label: ContextMenuLabel,
  Separator: ContextMenuSeparator,
  Group: ContextMenuGroup,
});
