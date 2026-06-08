import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(({ className, type, ...props }, ref) => {
  return (
    <input
      type={type}
      ref={ref}
      className={cn(
        "flex h-12 w-full border-0 border-b border-cocoa-600/25 bg-transparent px-0 py-3 font-sans text-base text-cocoa-600 placeholder:text-cocoa-500/40 focus-visible:outline-none focus-visible:border-cocoa-600 disabled:cursor-not-allowed disabled:opacity-50 transition-colors",
        className
      )}
      {...props}
    />
  );
});
Input.displayName = "Input";

export { Input };
