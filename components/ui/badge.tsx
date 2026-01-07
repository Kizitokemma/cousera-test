import { cn } from "@/lib/utils/cn";
import { HTMLAttributes } from "react";

export function Badge({ className, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full bg-frost px-3 py-1 text-xs font-medium text-slate-600",
        className
      )}
      {...props}
    />
  );
}
