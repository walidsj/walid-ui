import { Switch as BaseSwitch } from "@base-ui/react/switch";
import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";

export function Switch({ className, ...props }: ComponentProps<typeof BaseSwitch.Root>) {
  return (
    <BaseSwitch.Root {...props} className={cn("data-[checked]:bg-ring focus-visible:border-ring focus-visible:ring-ring/40 inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent bg-muted outline-none transition-[color,background-color,border-color,box-shadow] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] focus-visible:ring-2 disabled:cursor-not-allowed disabled:opacity-50", className)}>
      <BaseSwitch.Thumb className="bg-white pointer-events-none block size-4 translate-x-0 rounded-full shadow-sm transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] data-[checked]:translate-x-4" />
    </BaseSwitch.Root>
  );
}
