import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "../../lib/cn";

const CardHeader = forwardRef<HTMLDivElement, ComponentPropsWithoutRef<"div">>(
  function CardHeader({ className, ...props }, ref) {
    return <div {...props} ref={ref} className={cn("flex flex-col gap-1.5 p-6", className)} />;
  },
);

const CardTitle = forwardRef<HTMLHeadingElement, ComponentPropsWithoutRef<"h3">>(
  function CardTitle({ className, ...props }, ref) {
    return <h3 {...props} ref={ref} className={cn("text-foreground text-lg leading-none font-semibold tracking-tight", className)} />;
  },
);

const CardDescription = forwardRef<HTMLParagraphElement, ComponentPropsWithoutRef<"p">>(
  function CardDescription({ className, ...props }, ref) {
    return <p {...props} ref={ref} className={cn("text-muted-foreground text-sm", className)} />;
  },
);

const CardContent = forwardRef<HTMLDivElement, ComponentPropsWithoutRef<"div">>(
  function CardContent({ className, ...props }, ref) {
    return <div {...props} ref={ref} className={cn("p-6 pt-0", className)} />;
  },
);

const CardFooter = forwardRef<HTMLDivElement, ComponentPropsWithoutRef<"div">>(
  function CardFooter({ className, ...props }, ref) {
    return <div {...props} ref={ref} className={cn("flex items-center p-6 pt-0", className)} />;
  },
);

export const Card = Object.assign(
  forwardRef<HTMLDivElement, ComponentPropsWithoutRef<"div">>(function Card(
    { className, ...props },
    ref,
  ) {
    return <div {...props} ref={ref} className={cn("rounded-ui-lg border-border bg-card text-card-foreground flex flex-col border shadow-[0_1px_2px_rgb(0,0,0,0.03),0_4px_12px_-6px_rgb(0,0,0,0.06)]", className)} />;
  }),
  {
    Header: CardHeader,
    Title: CardTitle,
    Description: CardDescription,
    Content: CardContent,
    Footer: CardFooter,
  },
);
