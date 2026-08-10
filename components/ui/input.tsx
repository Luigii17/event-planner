import * as React from "react";

import { cn } from "@/lib/utils";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-9 w-full min-w-0 rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-1 text-base text-zinc-100 transition-colors outline-none placeholder:text-zinc-500 focus-visible:border-purple-500 focus-visible:ring-2 focus-visible:ring-purple-500/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        className,
      )}
      {...props}
    />
  );
}
export { Input };
