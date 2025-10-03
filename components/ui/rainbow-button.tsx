/* eslint-disable @typescript-eslint/no-empty-object-type */
import React from "react";

import { cn } from "@/lib/utils";
interface RainbowButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

export function RainbowButton({
  children,
  className,
  ...props
}: RainbowButtonProps) {
  return (
    <button
      className={cn(
        "group relative inline-flex h-11 sm:h-12 cursor-pointer items-center justify-center rounded-xl px-6 sm:px-10 py-2 font-medium text-white transition-all duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 border border-green-500/30 bg-green-500/10 backdrop-blur-lg hover:scale-105 hover:bg-green-500/30 hover:border-green-500/50",

        // Text styling for readability
        "drop-shadow-sm",

        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
