import { OTPField as BaseOTPField } from "@base-ui/react/otp-field";
import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";

function OTPFieldRoot({ className, ...props }: ComponentProps<typeof BaseOTPField.Root>) {
  return <BaseOTPField.Root {...props} className={cn("flex items-center gap-2", className)} />;
}

function OTPFieldInput({ className, ...props }: ComponentProps<typeof BaseOTPField.Input>) {
  return <BaseOTPField.Input {...props} className={cn("rounded-ui-md border-border bg-background text-foreground aria-invalid:border-danger focus-visible:border-ring focus-visible:ring-ring/40 size-11 border text-center text-lg font-medium outline-none focus-visible:ring-2", className)} />;
}

function OTPFieldSeparator({ className, ...props }: ComponentProps<typeof BaseOTPField.Separator>) {
  return <BaseOTPField.Separator {...props} className={cn("bg-border h-px w-3", className)} />;
}

export const OTPField = Object.assign(OTPFieldRoot, {
  Input: OTPFieldInput,
  Separator: OTPFieldSeparator,
});
