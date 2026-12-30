import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense, ViewTransition } from "react";
import { Booking } from "@/components/booking";
import { PageTransition } from "@/components/page-transition";
import { BackIcon } from "@/components/ui/icons";
import { Seal } from "@/components/ui/seal";
import { list, t } from "@/content/mn";
import { getLawyer, lawyers } from "@/lib/lawyers";

export const generateStaticParams = () => lawyers.map(({ id }) => ({ id }));

export async function generateMetadata({ params }: PageProps<"/lawyers/[id]">): Promise<Metadata> {
  const { id } = await params;
  return { title: getLawyer(id)?.name ?? t.profile.notFound };
}

export default function LawyerPage({ params }: PageProps<"/lawyers/[id]">) {
  return (
    <PageTransition>
      <div className="mx-auto min-h-dvh max-w-6xl px-4 py-6 sm:px-8 md:py-10">
        <Link
          href="/lawyers"
          transitionTypes={["back"]}
          className="inline-flex min-h-11 items-center gap-2 text-khadag-text underline-offset-4 hover:underline"
        >
          <BackIcon />
          {t.profile.back}
        </Link>
        <Suspense>
          <Profile params={params} />
        </Suspense>
      </div>
    </PageTransition>
  );
}

async function Profile({ params }: Pick<PageProps<"/lawyers/[id]">, "params">) {
  const { id } = await params;
  const lawyer = getLawyer(id);
  if (!lawyer) notFound();

  const facts = [
    { label: t.profile.areas, value: list(lawyer.areas.map((area) => t.areas[area])) },
    { label: t.profile.experience, value: t.lawyers.years(lawyer.years) },
    { label: t.profile.languages, value: list(lawyer.languages.map((language) => t.languages[language])) },
    { label: t.profile.city, value: t.cities[lawyer.city] },
  ];

  return (
    <div className="mt-6 grid items-start gap-10 lg:grid-cols-[1fr_26rem] lg:gap-16">
      <div>
        <div className="flex items-end gap-5 sm:gap-8">
          <ViewTransition name={`seal-${lawyer.id}`} share="morph" default="none">
            <Seal letters={lawyer.initials} className="size-28 sm:size-44" />
          </ViewTransition>
          <h1 className="font-display text-title font-semibold">{lawyer.name}</h1>
        </div>
        <h2 className="mt-10 font-display text-2xl font-semibold">{t.profile.about}</h2>
        <p className="mt-2 max-w-prose text-lg leading-relaxed">{lawyer.about}</p>
        <dl className="mt-8 border-t border-line">
          {facts.map((fact) => (
            <div key={fact.label} className="grid grid-cols-[8rem_1fr] gap-4 border-b border-line py-3">
              <dt className="text-muted">{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-sm text-muted">{t.lawyers.sample}</p>
      </div>
      <Booking lawyer={lawyer} />
    </div>
  );
}
