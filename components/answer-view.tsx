"use client";

import Link from "next/link";
import { useId, useState, type CSSProperties } from "react";
import { buttonStyles } from "@/components/ui/button";
import { t } from "@/content/mn";
import type { Answer } from "@/lib/assistant";
import { cn } from "@/lib/cn";

const delay = (ms: number): CSSProperties => ({ animationDelay: `${ms}ms` });

/**
 * One answer in three voices: explanation (blue), law (gold), lawyer (red).
 * Set `reveal` when it has just arrived, so its parts come in reading order.
 */
export function AnswerView({ answer, reveal: justArrived = false }: { answer: Answer; reveal?: boolean }) {
  const id = useId();
  // Coming back to a kept page would restart the CSS animations, so they are dropped once done.
  const [settled, setSettled] = useState(false);
  const reveal = justArrived && !settled;
  const [active, setActive] = useState<string | null>(null);
  const rise = reveal && "motion-safe:animate-rise";

  function showProvision(ref: string) {
    setActive(ref);
    document.getElementById(`${id}-${ref}`)?.scrollIntoView({ block: "nearest" });
  }

  return (
    <div className="@container">
      <div className="grid overflow-clip rounded-2xl border border-line bg-surface @3xl:grid-cols-[1.15fr_1fr]">
        <section aria-labelledby={`${id}-explanation`} className={cn("flex flex-col", rise)}>
          <h3 id={`${id}-explanation`} className="bg-khadag px-5 py-2.5 font-medium text-on-color">
            {t.answer.explanation}
          </h3>
          <div className="px-5 py-6">
            <p className="font-display text-2xl leading-tight font-semibold">{answer.lead}</p>
            <ul className="mt-6 grid gap-4">
              {answer.points.map((point, index) => (
                <li
                  key={point.ref}
                  style={reveal ? delay(120 + index * 90) : undefined}
                  className={cn("flex items-start gap-3 leading-relaxed", rise)}
                >
                  <span className="flex-1">{point.text}</span>
                  <button
                    type="button"
                    aria-label={t.answer.showRef(point.ref)}
                    aria-pressed={active === point.ref}
                    onClick={() => showProvision(point.ref)}
                    className="relative min-h-8 min-w-14 rounded-md bg-gold-soft px-2 text-sm font-medium text-ink tabular-nums transition-colors duration-200 ease-out after:absolute after:-inset-1.5 hover:bg-gold hover:text-on-gold aria-pressed:bg-gold aria-pressed:text-on-gold"
                  >
                    {point.ref}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section
          aria-labelledby={`${id}-law`}
          style={reveal ? delay(220) : undefined}
          className={cn("flex flex-col border-line @3xl:border-s", rise)}
        >
          <h3 id={`${id}-law`} className="bg-gold px-5 py-2.5 font-medium text-on-gold">
            {t.answer.law}
          </h3>
          <div className="px-5 py-6">
            <p className="font-medium">{answer.law.title}</p>
            <dl className="mt-4 grid gap-1">
              {answer.law.provisions.map((provision, index) => (
                <div
                  key={provision.ref}
                  id={`${id}-${provision.ref}`}
                  data-active={active === provision.ref || undefined}
                  className="group relative isolate -mx-2 grid scroll-mt-20 scroll-mb-32 grid-cols-[3.5rem_1fr] gap-3 rounded-md px-2 py-2.5"
                >
                  {/* The highlighter stroke: wipes in when its number is pressed. */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 origin-left scale-x-0 rounded-md bg-gold-soft transition-transform duration-500 ease-glide group-data-active:scale-x-100 motion-reduce:transition-none rtl:origin-right"
                  />
                  <dt className="relative self-start font-medium tabular-nums">
                    {provision.ref}
                    <span
                      aria-hidden="true"
                      onAnimationEnd={
                        index === answer.law.provisions.length - 1 ? () => setSettled(true) : undefined
                      }
                      style={reveal ? delay(420 + index * 120) : undefined}
                      className={cn(
                        "absolute inset-x-0 -bottom-1 h-1 origin-left bg-gold rtl:origin-right",
                        reveal && "motion-safe:animate-sweep",
                      )}
                    />
                  </dt>
                  <dd className="leading-relaxed">{provision.summary}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 text-sm text-muted">
              {t.answer.summaryNote}{" "}
              <a
                href={answer.law.url}
                target="_blank"
                rel="noreferrer"
                className="text-khadag-text underline underline-offset-4"
              >
                {t.answer.original}
              </a>
            </p>
          </div>
        </section>

        <section
          aria-labelledby={`${id}-lawyer`}
          style={reveal ? delay(420) : undefined}
          className={cn("border-t border-line @3xl:col-span-2", rise)}
        >
          <div className="grid @xl:grid-cols-[auto_1fr]">
            <h3
              id={`${id}-lawyer`}
              className="flex items-center bg-seal px-5 py-2.5 font-medium text-on-color"
            >
              {t.answer.lawyer}
            </h3>
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
              <p>{t.answer.lawyerPrompt}</p>
              <Link
                href={`/lawyers?area=${answer.area}`}
                transitionTypes={["forward"]}
                className={buttonStyles("seal")}
              >
                {t.answer.choose}
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
