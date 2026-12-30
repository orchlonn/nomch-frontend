import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

/** A toggle in a row of filters. Pass `pressed` to mark the active one. */
export function Chip({
  pressed,
  className,
  ...props
}: ComponentProps<"button"> & { pressed: boolean }) {
  return (
    <button
      data-slot="chip"
      type="button"
      aria-pressed={pressed}
      className={cn(
        "min-h-11 rounded-full border border-control bg-surface px-4 text-base text-ink",
        "transition-[background-color,border-color,color,transform] duration-200 ease-out motion-safe:active:scale-[0.97]",
        "hover:border-khadag-text hover:text-khadag-text",
        "aria-pressed:border-khadag aria-pressed:bg-khadag aria-pressed:text-on-color",
        className,
      )}
      {...props}
    />
  );
}
