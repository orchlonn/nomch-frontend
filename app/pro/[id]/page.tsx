import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CaseWorkspace } from "@/components/case-workspace";
import { PageTransition } from "@/components/page-transition";
import { BackIcon } from "@/components/ui/icons";
import { t } from "@/content/mn";
import { cases, getCase } from "@/lib/cases";

type Props = PageProps<"/pro/[id]">;

export const generateStaticParams = () => cases.map(({ id }) => ({ id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  return { title: getCase(id)?.title ?? t.pro.notFound };
}

export default function CasePage({ params }: Props) {
  return (
    <PageTransition>
      <div className="mx-auto min-h-dvh max-w-6xl px-4 py-6 sm:px-8 md:py-10">
        <Link
          href="/pro"
          transitionTypes={["back"]}
          className="inline-flex min-h-11 items-center gap-2 text-khadag-text underline-offset-4 hover:underline"
        >
          <BackIcon />
          {t.pro.back}
        </Link>
        <Suspense>
          <CaseFile params={params} />
        </Suspense>
      </div>
    </PageTransition>
  );
}

async function CaseFile({ params }: Pick<Props, "params">) {
  const { id } = await params;
  if (!getCase(id)) notFound();
  return <CaseWorkspace id={id} />;
}
