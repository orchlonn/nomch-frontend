import Link from "next/link";
import { ViewTransition } from "react";
import { Seal } from "@/components/ui/seal";
import { list, t } from "@/content/mn";
import type { Lawyer } from "@/lib/lawyers";

/** Needs an `@container` ancestor. */
export function LawyerRow({ lawyer }: { lawyer: Lawyer }) {
  const [next] = lawyer.slots;
  return (
    <article className="group relative grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-3 border-b border-line py-5 @3xl:grid-cols-[auto_1.6fr_1fr_8rem] @3xl:gap-x-8">
      <ViewTransition name={`seal-${lawyer.id}`} share="morph" default="none">
        <Seal
          letters={lawyer.initials}
          className="size-16 transition-transform duration-200 ease-out motion-safe:group-hover:-rotate-6 @3xl:size-20"
        />
      </ViewTransition>
      <div className="min-w-0">
        <h3 className="font-display text-2xl leading-tight font-semibold">
          {/* The per-link prefetch lets the seal morph instead of waiting for the profile. */}
          <Link
            href={`/lawyers/${lawyer.id}`}
            prefetch
            transitionTypes={["forward"]}
            className="transition-colors duration-200 ease-out after:absolute after:inset-0 group-hover:text-seal-text"
          >
            {lawyer.name}
          </Link>
        </h3>
        <p className="mt-1.5">{list(lawyer.areas.map((area) => t.areas[area]))}</p>
        <p className="text-sm text-muted">
          {t.cities[lawyer.city]}, {t.lawyers.years(lawyer.years)}
        </p>
      </div>
      <p className="col-start-2 text-sm text-muted @3xl:col-start-auto">
        {t.lawyers.next}
        <span className="block text-base text-ink">
          {t.days[next.day]} {next.time}
        </span>
      </p>
      <p className="col-start-2 text-sm text-muted @3xl:col-start-auto @3xl:text-end">
        <span className="block font-display text-2xl font-medium text-ink tabular-nums">
          {t.lawyers.fee(lawyer.fee)}
        </span>
        {t.lawyers.feeUnit}
      </p>
    </article>
  );
}
