import type { Metadata } from "next";
import { Suspense } from "react";
import { Directory, LawyerDirectory } from "@/components/lawyer-directory";
import { PageTransition } from "@/components/page-transition";
import { t } from "@/content/mn";

export const metadata: Metadata = { title: t.meta.lawyers };

export default function LawyersPage() {
  return (
    <PageTransition>
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-8 md:py-16">
        <h1 className="font-display text-title font-semibold">{t.lawyers.title}</h1>
        <p className="mt-3 max-w-2xl text-lg text-muted">{t.lawyers.lead}</p>
        <p className="mt-2 mb-8 text-sm text-muted">{t.lawyers.sample}</p>
        <Suspense fallback={<Directory area={null} />}>
          <LawyerDirectory />
        </Suspense>
      </div>
    </PageTransition>
  );
}
