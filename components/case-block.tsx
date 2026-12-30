"use client";

import { useId } from "react";
import { CaseDrafts } from "@/components/case-drafts";
import { Panel } from "@/components/ui/panel";
import { cn } from "@/lib/cn";
import { t } from "@/content/mn";
import type { Block, Case } from "@/lib/cases";

const sheet = "rounded-2xl border border-line bg-surface px-5";

/** The material of one stage. */
export function CaseBlock({ item, block }: { item: Case; block: Block }) {
  const id = useId();
  switch (block.kind) {
    case "facts":
      return (
        <dl className={sheet}>
          {block.rows.map((row) => (
            <div
              key={row.label}
              className="grid gap-x-4 border-b border-line py-3.5 last:border-0 sm:grid-cols-[12rem_1fr]"
            >
              <dt className="text-muted">{row.label}</dt>
              <dd>{row.value}</dd>
            </div>
          ))}
        </dl>
      );

    case "timeline":
      return (
        <ol className={cn(sheet, "py-6")}>
          {block.events.map((event) => (
            <li
              key={event.date + event.text}
              className="relative grid gap-x-4 border-s-2 border-line ps-6 pb-7 last:border-transparent last:pb-0 sm:grid-cols-[7rem_1fr]"
            >
              <span
                aria-hidden="true"
                className={cn(
                  "absolute -start-[7px] top-1.5 size-3 rounded-full",
                  event.flag ? "bg-gold" : "bg-control",
                )}
              />
              <time dateTime={event.date.replaceAll(".", "-")} className="text-muted tabular-nums">
                {event.date}
              </time>
              <div>
                <p>{event.text}</p>
                {event.flag && (
                  <p className="mt-1.5 inline-block rounded-md bg-gold-soft px-2 py-0.5 text-sm font-medium">
                    {event.flag}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>
      );

    case "evidence":
      return (
        <ul className={sheet}>
          {block.items.map((entry) => (
            <li
              key={entry.name}
              className="flex items-center justify-between gap-4 border-b border-line py-3.5 last:border-0"
            >
              <div>
                <p className="font-medium">{entry.name}</p>
                <p className="text-sm text-muted">
                  {t.pro.proves}: {entry.proves}
                </p>
              </div>
              <Mark good={entry.ready}>{entry.ready ? t.pro.have : t.pro.missing}</Mark>
            </li>
          ))}
        </ul>
      );

    case "issues":
      return (
        <Panel tone="gold" title={block.law.title} titleId={`${id}-law`}>
          <ol className="grid gap-7">
            {block.items.map((issue) => (
              <li key={issue.provision.ref}>
                <h4 className="font-display text-xl leading-snug font-semibold">{issue.question}</h4>
                <p className="mt-1 max-w-prose leading-relaxed">{issue.finding}</p>
                <p className="mt-3 grid grid-cols-[auto_1fr] items-baseline gap-3 rounded-md bg-gold-soft px-3 py-2.5 leading-relaxed">
                  <span className="font-medium tabular-nums">{issue.provision.ref}</span>
                  <span>{issue.provision.summary}</span>
                </p>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-sm text-muted">
            {t.answer.summaryNote}{" "}
            <a
              href={block.law.url}
              target="_blank"
              rel="noreferrer"
              className="text-khadag-text underline underline-offset-4"
            >
              {t.answer.original}
            </a>
          </p>
        </Panel>
      );

    case "options":
      return (
        <ul className={sheet}>
          {block.items.map((option) => (
            <li key={option.name} className="border-b border-line py-5 last:border-0">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <h3 className="font-display text-xl font-semibold">{option.name}</h3>
                {option.recommended && (
                  <span className="rounded-md bg-khadag-soft px-2 py-0.5 text-sm font-medium">
                    {t.pro.recommended}
                  </span>
                )}
              </div>
              <dl className="mt-2 grid gap-x-8 gap-y-2 sm:grid-cols-2">
                <div>
                  <dt className="text-sm text-muted">{t.pro.gain}</dt>
                  <dd>{option.gain}</dd>
                </div>
                <div>
                  <dt className="text-sm text-muted">{t.pro.risk}</dt>
                  <dd>{option.risk}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ul>
      );

    case "checks":
      return (
        <ul className={sheet}>
          {block.items.map((check) => (
            <li
              key={check.text}
              className="flex items-center justify-between gap-4 border-b border-line py-3.5 last:border-0"
            >
              <p>{check.text}</p>
              <Mark good={check.ok}>{check.ok ? t.pro.ok : t.pro.attention}</Mark>
            </li>
          ))}
        </ul>
      );

    case "drafts":
      return <CaseDrafts item={item} />;
  }
}

function Mark({ good, children }: { good: boolean; children: string }) {
  return (
    <span
      className={cn(
        "shrink-0 rounded-md px-2 py-0.5 text-sm font-medium",
        good ? "text-muted" : "bg-gold-soft text-ink",
      )}
    >
      {children}
    </span>
  );
}
