import { type ButtonProps, Button } from "../button";
import type { ReactNode } from "react";
import { cn } from "../../lib/cn";

export type IconButtonProps = Omit<ButtonProps, "aria-label" | "children"> & {
  "aria-label": string;
  children: ReactNode;
};

const iconButtonSizeClasses = {
  sm: "size-8 p-0",
  md: "size-10 p-0",
  lg: "size-12 p-0",
} as const;

export function IconButton({ className, size = "md", ...props }: IconButtonProps) {
  return (
    <Button
      {...props}
      size={size}
      className={cn("shrink-0", iconButtonSizeClasses[size], className)}
    />
  );
}
