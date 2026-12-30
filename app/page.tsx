import Link from "next/link";
import { AnswerView } from "@/components/answer-view";
import { HomeAsk } from "@/components/home-ask";
import { LawyerRow } from "@/components/lawyer-row";
import { PageTransition } from "@/components/page-transition";
import { buttonStyles } from "@/components/ui/button";
import { Khadag } from "@/components/ui/khadag";
import { t } from "@/content/mn";
import { samples } from "@/lib/assistant";
import { stageIds } from "@/lib/cases";
import { lawyers } from "@/lib/lawyers";

export default function Home() {
  return (
    <PageTransition>
      <section className="mx-auto grid max-w-6xl grid-cols-[4.5rem_1fr] gap-x-5 px-4 sm:px-8 md:grid-cols-[11rem_1fr] md:gap-x-14">
        <Khadag className="h-full md:row-span-2">
          {/* The brand name in traditional script, which reads top to bottom. */}
          <span
            lang="mn-Mong"
            aria-hidden="true"
            className="translate-x-[0.28em] self-center font-bichig text-5xl leading-none whitespace-nowrap [writing-mode:vertical-lr] md:text-[8rem]"
          >
            ᠨᠣᠮᠴᠢ
          </span>
        </Khadag>
        <div className="pt-8 pb-10 md:pt-16 md:pb-8">
          <h1 className="font-display text-hero font-semibold">{t.home.title}</h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">{t.home.lead}</p>
        </div>
        <div className="col-span-2 pt-6 md:col-span-1 md:col-start-2 md:max-w-2xl md:pt-0 md:pb-16">
          <HomeAsk />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-20 sm:px-8 md:pt-28">
        <h2 className="max-w-3xl font-display text-title font-semibold">{t.home.exampleTitle}</h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{t.home.exampleLead}</p>
        <p className="mt-10 mb-4 font-display text-2xl leading-tight font-semibold">{samples[0].question}</p>
        <div className="arrive">
          <AnswerView answer={samples[0].answer} />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-8 md:py-28">
        <h2 className="max-w-3xl font-display text-title font-semibold">{t.home.lawyersTitle}</h2>
        <p className="mt-4 text-lg text-muted">{t.home.lawyersLead}</p>
        <ul className="arrive @container mt-8 border-t border-line">
          {lawyers.slice(0, 3).map((lawyer) => (
            <li key={lawyer.id}>
              <LawyerRow lawyer={lawyer} />
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-muted">{t.lawyers.sample}</p>
        <Link href="/lawyers" transitionTypes={["forward"]} className={buttonStyles("outline", "mt-6")}>
          {t.home.allLawyers}
        </Link>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-8 md:py-28">
          <h2 className="max-w-3xl font-display text-title font-semibold">{t.home.proTitle}</h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{t.home.proLead}</p>
          <ol className="arrive mt-8 grid grid-cols-2 gap-x-8 sm:grid-cols-4">
            {stageIds.map((id, index) => (
              <li key={id} className="flex items-baseline gap-3 border-t border-line py-3">
                <span className="font-display text-xl font-medium text-seal-text tabular-nums">{index + 1}</span>
                {t.stages[id]}
              </li>
            ))}
          </ol>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/pro" transitionTypes={["forward"]} className={buttonStyles()}>
              {t.home.openPro}
            </Link>
            <Link href="/plans" transitionTypes={["forward"]} className={buttonStyles("outline")}>
              {t.home.openPlans}
            </Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
