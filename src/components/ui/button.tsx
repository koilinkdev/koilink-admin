import { forwardRef, ButtonHTMLAttributes } from "react";
import { cn } from "@lib/utils";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "ghost" | "destructive";
  size?: "default" | "sm" | "lg" | "icon";
}

interface ButtonVariantOptions {
  variant?: ButtonProps["variant"];
  size?: ButtonProps["size"];
  className?: string;
}

const baseButtonClass =
  "inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:pointer-events-none disabled:opacity-50";

export function buttonVariants({
  variant = "default",
  size = "default",
  className,
}: ButtonVariantOptions = {}) {
  return cn(
    baseButtonClass,
    {
      "koilink-primary-button border-2 border-transparent":
        variant === "default",
      "koilink-outline-button border-2":
        variant === "outline",
      "koilink-ghost-button border-2 border-transparent":
        variant === "ghost",
      "border-2 border-transparent bg-destructive text-destructive-foreground hover:bg-[#A41010]":
        variant === "destructive",
      "h-10 px-4 py-2": size === "default",
      "h-9 px-3 py-2": size === "sm",
      "h-11 px-8": size === "lg",
      "h-10 w-10 p-0": size === "icon",
    },
    className
  );
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    return (
      <button
        className={buttonVariants({ variant, size, className })}
        ref={ref}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";

export { Button };
