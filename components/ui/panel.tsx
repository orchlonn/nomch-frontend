import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

const tones = {
  khadag: "bg-khadag text-on-color",
  gold: "bg-gold text-on-gold",
  seal: "bg-seal text-on-color",
};

/** A sheet with a coloured band that says who is speaking. */
export function Panel({
  tone,
  title,
  titleId,
  children,
  className,
  ...props
}: Omit<ComponentProps<"section">, "title"> & {
  tone: keyof typeof tones;
  title: ReactNode;
  titleId: string;
}) {
  return (
    <section
      data-slot="panel"
      aria-labelledby={titleId}
      className={cn("overflow-clip rounded-2xl border border-line bg-surface", className)}
      {...props}
    >
      <h3 id={titleId} className={cn("px-5 py-2.5 font-medium", tones[tone])}>
        {title}
      </h3>
      <div className="px-5 py-5">{children}</div>
    </section>
  );
}
