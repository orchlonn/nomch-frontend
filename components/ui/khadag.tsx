import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * A length of woven silk hanging from the top of its box, with a fringe.
 * It drops into place once, when it mounts.
 */
export function Khadag({ children, className, ...props }: ComponentProps<"div"> & { children?: ReactNode }) {
  return (
    <div data-slot="khadag" className={cn("overflow-clip", className)} {...props}>
      <div className="flex h-full flex-col motion-safe:animate-khadag-drop">
        <div className="relative flex min-h-0 flex-1 justify-center bg-khadag text-on-color">
          <Selvedge className="start-0" />
          {children}
          <Selvedge className="end-0" />
        </div>
        <div className="h-9 origin-top bg-[repeating-linear-gradient(90deg,var(--khadag)_0_3px,transparent_3px_6px)] motion-safe:animate-fringe sm:h-12" />
      </div>
    </div>
  );
}

/** The key pattern (алхан хээ) woven along each edge. */
function Selvedge({ className }: { className: string }) {
  return (
    <svg aria-hidden="true" className={cn("absolute inset-y-0 h-full w-4 text-khadag-weave sm:w-6", className)}>
      <defs>
        <pattern id="alkhan" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M4 0v20h16V6h-9v8h4M4 20v4" fill="none" stroke="currentColor" strokeWidth="2" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#alkhan)" />
    </svg>
  );
}
