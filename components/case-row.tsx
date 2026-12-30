"use client";

import Link from "next/link";
import { t } from "@/content/mn";
import { nextStage, useProgress } from "@/lib/case-progress";
import { stageIds, type Case } from "@/lib/cases";

/** Needs an `@container` ancestor. */
export function CaseRow({ item }: { item: Pick<Case, "id" | "title" | "client" | "against" | "lead"> }) {
  const progress = useProgress(item.id);
  const next = nextStage(progress);
  return (
    <article className="group relative grid gap-x-8 gap-y-4 border-b border-line py-6 @2xl:grid-cols-[1.3fr_1fr] @2xl:items-center">
      <div>
        <h3 className="font-display text-2xl leading-tight font-semibold">
          <Link
            href={`/pro/${item.id}`}
            prefetch
            transitionTypes={["forward"]}
            className="transition-colors duration-200 ease-out after:absolute after:inset-0 group-hover:text-khadag-text"
          >
            {item.title}
          </Link>
        </h3>
        <p className="mt-1.5">{t.pro.against(item.client, item.against)}</p>
        <p className="text-sm text-muted">{t.pro.responsible(item.lead.name)}</p>
      </div>
      <div>
        <div aria-hidden="true" className="grid grid-cols-8 gap-1">
          {stageIds.map((id) => (
            <span
              key={id}
              data-sealed={progress.sealed.includes(id) || undefined}
              className="h-2 rounded-xs bg-line transition-colors duration-200 ease-out data-sealed:bg-seal"
            />
          ))}
        </div>
        <p className="mt-2">{next ? t.pro.next(t.stages[next]) : t.pro.finished}</p>
        <p className="text-sm text-muted">{t.pro.progress(progress.sealed.length, stageIds.length)}</p>
      </div>
    </article>
  );
}
