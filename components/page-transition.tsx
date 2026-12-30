import { ViewTransition, type ReactNode } from "react";

/** Wrap each page's content. Links choose a direction with `transitionTypes`. */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition
      enter={{ forward: "forward", back: "back", default: "fade-in" }}
      exit={{ forward: "forward", back: "back", default: "fade-out" }}
      default="none"
    >
      <main className="flex-1">
        {children}
      </main>
    </ViewTransition>
  );
}
