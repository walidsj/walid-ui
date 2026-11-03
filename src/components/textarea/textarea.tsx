import { cva, type VariantProps } from "class-variance-authority";
import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "../../lib/cn";

const textareaVariants = cva(
  "rounded-ui-md bg-background text-foreground placeholder:text-placeholder shadow-ui-border aria-invalid:shadow-[0_0_0_1px_var(--ui-danger)] flex w-full resize-y py-2 transition-[color,background-color,box-shadow] outline-none focus-visible:shadow-none focus-visible:outline-1 focus-visible:outline-link-foreground disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      size: {
        sm: "min-h-16 px-2.5 text-sm",
        md: "min-h-20 px-3 text-sm",
        lg: "min-h-28 px-4 text-base",
      },
      invalid: {
        true: "shadow-[0_0_0_1px_var(--ui-danger)] focus-visible:outline-danger",
        false: "",
      },
    },
    defaultVariants: {
      size: "md",
      invalid: false,
    },
  },
);

export type TextareaSize = NonNullable<
  VariantProps<typeof textareaVariants>["size"]
>;

export interface TextareaProps extends ComponentPropsWithoutRef<"textarea"> {
  invalid?: boolean;
  size?: TextareaSize;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  function Textarea(
    {
      className,
      invalid = false,
      size = "md",
      "aria-invalid": ariaInvalid,
      ...props
    },
    ref,
  ) {
    return (
      <textarea
        {...props}
        ref={ref}
        aria-invalid={invalid || ariaInvalid}
        className={cn(textareaVariants({ size, invalid }), className)}
      />
    );
  },
);
