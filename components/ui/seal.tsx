import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

/** A carved stamp with two letters. Stands in for a portrait; decorative. */
export function Seal({ letters, className, ...props }: ComponentProps<"svg"> & { letters: string }) {
  return (
    <svg
      data-slot="seal"
      viewBox="0 0 64 64"
      aria-hidden="true"
      className={cn("block shrink-0 text-seal", className)}
      {...props}
    >
      <rect width="64" height="64" rx="5" fill="currentColor" />
      <path
        d="M5 17V5h12M10 17v-7h7M47 5h12v12M47 10h7v7M59 47v12H47M54 47v7h-7M17 59H5V47M17 54h-7v-7M22 5h20M22 59h20M5 22v20M59 22v20"
        fill="none"
        stroke="var(--on-color)"
        strokeWidth="2"
      />
      <text
        x="32"
        y="42"
        textAnchor="middle"
        fontSize="26"
        fontWeight="600"
        fill="var(--on-color)"
        className="font-display"
      >
        {letters}
      </text>
    </svg>
  );
}
