import { Input as BaseInput } from "@base-ui/react/input";
import { cva, type VariantProps } from "class-variance-authority";
import { type ComponentPropsWithoutRef, forwardRef, type Ref } from "react";
import { cn } from "../../lib/cn";

const inputVariants = cva(
  "rounded-ui-md border-border bg-background text-foreground placeholder:text-muted-foreground aria-invalid:border-danger focus-visible:border-ring focus-visible:ring-ring/40 flex w-full border py-2 transition-colors outline-none focus-visible:ring-2 disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      size: {
        sm: "h-8 px-2.5 text-sm",
        md: "h-10 px-3 text-sm",
        lg: "h-12 px-4 text-base",
      },
      invalid: {
        true: "border-danger focus-visible:border-danger focus-visible:ring-danger/30",
        false: "",
      },
    },
    defaultVariants: {
      size: "md",
      invalid: false,
    },
  },
);

export type InputSize = NonNullable<VariantProps<typeof inputVariants>["size"]>;

export interface InputProps
  extends Omit<ComponentPropsWithoutRef<"input">, "size"> {
  invalid?: boolean;
  size?: InputSize;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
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
    <BaseInput
      {...props}
      ref={ref as Ref<HTMLElement>}
      aria-invalid={invalid || ariaInvalid}
      className={cn(inputVariants({ size, invalid }), className)}
    />
  );
});
