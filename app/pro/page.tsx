import type { Metadata } from "next";
import { CaseIntake } from "@/components/case-intake";
import { CaseRow } from "@/components/case-row";
import { PageTransition } from "@/components/page-transition";
import { t } from "@/content/mn";
import { cases } from "@/lib/cases";

export const metadata: Metadata = { title: { absolute: t.meta.pro } };

export default function ProPage() {
  return (
    <PageTransition>
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-8 md:py-16">
        <div className="max-w-3xl">
          <h1 className="font-display text-title font-semibold">{t.pro.title}</h1>
          <p className="mt-3 mb-8 text-lg leading-relaxed text-muted">{t.pro.lead}</p>
          <CaseIntake />
        </div>
        <h2 className="mt-16 font-display text-3xl font-semibold">{t.pro.cases}</h2>
        <p className="mt-1 text-sm text-muted">{t.pro.sample}</p>
        <ul className="@container mt-5 border-t border-line">
          {cases.map(({ id, title, client, against, lead }) => (
            <li key={id}>
              <CaseRow item={{ id, title, client, against, lead }} />
            </li>
          ))}
        </ul>
      </div>
    </PageTransition>
  );
}
