import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

const variants = {
  primary: "bg-khadag text-on-color hover:bg-khadag-deep",
  seal: "bg-seal text-on-color hover:bg-seal-deep",
  outline: "border border-control bg-surface text-ink hover:border-khadag-text hover:text-khadag-text",
};

type Variant = keyof typeof variants;

/** Class names on their own, so a router link can look like a button. */
export const buttonStyles = (variant: Variant = "primary", className?: string) =>
  cn(
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-base font-medium",
    "transition-[background-color,border-color,color,transform] duration-150 ease-out motion-safe:active:scale-[0.97]",
    "disabled:pointer-events-none disabled:bg-line disabled:text-muted",
    variants[variant],
    className,
  );

export function Button({
  variant,
  className,
  type = "button",
  ...props
}: ComponentProps<"button"> & { variant?: Variant }) {
  return <button data-slot="button" type={type} className={buttonStyles(variant, className)} {...props} />;
}
