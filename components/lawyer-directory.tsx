"use client";

import { useSearchParams } from "next/navigation";
import { startTransition, useState, ViewTransition } from "react";
import { LawyerRow } from "@/components/lawyer-row";
import { Chip } from "@/components/ui/chip";
import { t } from "@/content/mn";
import { areaIds, isAreaId, lawyers, type AreaId } from "@/lib/lawyers";

type Area = AreaId | null;

/** Reads the filter from `?area=`, so a filtered list can be linked to. */
export function LawyerDirectory() {
  const param = useSearchParams().get("area");
  return <Directory area={isAreaId(param) ? param : null} />;
}

export function Directory({ area: linked }: { area: Area }) {
  // A new link wins over the last choice made here.
  const [choice, setChoice] = useState<{ linked: Area; area: Area }>({ linked, area: linked });
  const area = choice.linked === linked ? choice.area : linked;
  const shown = area ? lawyers.filter((lawyer) => lawyer.areas.includes(area)) : lawyers;

  // A transition, so React animates rows that leave and rows that move up.
  const choose = (next: Area) => startTransition(() => setChoice({ linked, area: next }));

  return (
    <>
      <div role="group" aria-label={t.lawyers.filter} className="flex flex-wrap gap-2">
        <Chip pressed={!area} onClick={() => choose(null)}>
          {t.lawyers.all}
        </Chip>
        {areaIds.map((id) => (
          <Chip key={id} pressed={area === id} onClick={() => choose(id)}>
            {t.areas[id]}
          </Chip>
        ))}
      </div>
      <p role="status" className="mt-6 text-sm text-muted">
        {t.lawyers.count(shown.length)}
      </p>
      <h2 className="sr-only">{t.lawyers.results}</h2>
      <ul className="@container mt-2 border-t border-line">
        {shown.map((lawyer) => (
          <ViewTransition key={lawyer.id} enter="fade-in" exit="fade-out" update="reflow" default="none">
            <li>
              <LawyerRow lawyer={lawyer} />
            </li>
          </ViewTransition>
        ))}
      </ul>
    </>
  );
}
