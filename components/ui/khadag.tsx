"use client";

import { useState, type ComponentProps, type ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * A length of woven silk hanging from the top of its box, with a fringe.
 * It drops into place once. `settled` keeps it still when a kept page is shown again,
 * which would otherwise restart the CSS animation.
 */
export function Khadag({ children, className, ...props }: ComponentProps<"div"> & { children?: ReactNode }) {
  const [settled, setSettled] = useState(false);
  return (
    <div data-slot="khadag" className={cn("overflow-clip", className)} {...props}>
      <div className={cn("flex h-full flex-col", !settled && "motion-safe:animate-khadag-drop")}>
        <div className="relative flex min-h-0 flex-1 justify-center bg-khadag text-on-color">
          <Selvedge className="start-0" />
          {children}
          <Selvedge className="end-0" />
        </div>
        <div
          onAnimationEnd={() => setSettled(true)}
          className={cn(
            "h-9 origin-top bg-[repeating-linear-gradient(90deg,var(--khadag)_0_3px,transparent_3px_6px)] sm:h-12",
            !settled && "motion-safe:animate-fringe",
          )}
        />
      </div>
    </div>
  );
}

/** The key pattern (алхан хээ) woven along each edge. */
function Selvedge({ className }: { className: string }) {
  return (
    <svg
      aria-hidden="true"
      className={cn("absolute inset-y-0 h-full w-4 text-khadag-weave sm:w-6", className)}
    >
      <defs>
        <pattern id="alkhan" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M4 0v20h16V6h-9v8h4M4 20v4" fill="none" stroke="currentColor" strokeWidth="2" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#alkhan)" />
    </svg>
  );
}
