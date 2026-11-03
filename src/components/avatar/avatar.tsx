import { Avatar as BaseAvatar } from "@base-ui/react/avatar";
import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";

const AvatarRoot = BaseAvatar.Root;

function AvatarImage({ className, ...props }: ComponentProps<typeof BaseAvatar.Image>) {
  return <BaseAvatar.Image {...props} className={cn("aspect-square size-full object-cover", className)} />;
}

function AvatarFallback({ className, ...props }: ComponentProps<typeof BaseAvatar.Fallback>) {
  return <BaseAvatar.Fallback {...props} className={cn("bg-muted text-muted-foreground flex size-full items-center justify-center rounded-full text-xs font-medium", className)} />;
}

export const Avatar = Object.assign(AvatarRoot, { Fallback: AvatarFallback, Image: AvatarImage });
