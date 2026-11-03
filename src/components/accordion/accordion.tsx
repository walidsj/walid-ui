import { Accordion as BaseAccordion } from "@base-ui/react/accordion";
import { IconChevronDown } from "@tabler/icons-react";
import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";

const AccordionRoot = BaseAccordion.Root;

function AccordionItem({ className, ...props }: ComponentProps<typeof BaseAccordion.Item>) {
  return <BaseAccordion.Item {...props} className={cn("border-border border-b", className)} />;
}

function AccordionTrigger({ className, children, ...props }: ComponentProps<typeof BaseAccordion.Trigger>) {
  return <BaseAccordion.Header className="flex"><BaseAccordion.Trigger {...props} className={cn("text-foreground focus-visible:ring-ring flex flex-1 items-center justify-between py-4 text-left text-sm font-medium outline-none transition-[color,background-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] focus-visible:ring-2", className)}>{children}<span className="text-muted-foreground ml-3 flex transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] data-[panel-open]:rotate-180" aria-hidden="true"><IconChevronDown size={16} /></span></BaseAccordion.Trigger></BaseAccordion.Header>;
}

function AccordionContent({ className, ...props }: ComponentProps<typeof BaseAccordion.Panel>) {
  return <BaseAccordion.Panel {...props} className={cn("text-muted-foreground h-[var(--accordion-panel-height)] overflow-hidden pb-4 text-sm transition-[height] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]", className)} />;
}

export const Accordion = Object.assign(AccordionRoot, {
  Item: AccordionItem,
  Trigger: AccordionTrigger,
  Content: AccordionContent,
});
