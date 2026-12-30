"use client";

import Link from "next/link";
import { useDeferredValue, useEffect, useRef, ViewTransition } from "react";
import { AnswerView } from "@/components/answer-view";
import { Composer } from "@/components/composer";
import { SampleQuestions } from "@/components/sample-questions";
import { Button, buttonStyles } from "@/components/ui/button";
import { t } from "@/content/mn";
import { ask, retry, startOver, useTurns, type Turn } from "@/lib/consultation";

export function Conversation() {
  // Deferred, so React animates each change (searching, answer, start over) instead of cutting.
  const turns = useDeferredValue(useTurns());
  const last = turns.at(-1);
  const lastRef = useRef<HTMLLIElement>(null);

  // Bring a follow-up question into view. The first one is already on screen.
  const lastId = last?.id;
  const isFollowUp = turns.length > 1;
  useEffect(() => {
    if (lastId && isFollowUp) lastRef.current?.scrollIntoView({ block: "start" });
  }, [lastId, isFollowUp]);

  return (
    <div className="mx-auto flex min-h-[calc(100dvh-4rem)] max-w-6xl flex-col px-4 sm:px-8">
      <div className="relative flex-1 py-8 sm:py-12">
        <h1 className={last ? "sr-only" : "font-display text-title font-semibold"}>{t.ask.title}</h1>
        {last && (
          <button
            type="button"
            onClick={startOver}
            className="absolute end-0 top-5 min-h-11 sm:top-9 text-sm text-muted underline underline-offset-4 transition-colors duration-200 ease-out hover:text-ink"
          >
            {t.ask.startOver}
          </button>
        )}
        {last ? (
          <ViewTransition key="turns" enter="fade-in" exit="fade-out" default="none">
            <ol aria-label={t.ask.conversation} className="grid gap-14">
              {turns.map((turn) => (
                <li key={turn.id} ref={turn === last ? lastRef : undefined} className="scroll-mt-24">
                  <TurnView turn={turn} />
                </li>
              ))}
            </ol>
          </ViewTransition>
        ) : (
          <ViewTransition key="start" enter="fade-in" exit="fade-out" default="none">
            <div className="mt-4 max-w-xl">
              <p className="text-lg text-muted">{t.ask.lead}</p>
              <div className="mt-10">
                <SampleQuestions onAsk={ask} />
              </div>
            </div>
          </ViewTransition>
        )}
      </div>

      <p role="status" className="sr-only">
        {last && (last.reply === "pending" ? t.ask.searching : last.reply !== "failed" && t.ask.ready)}
      </p>

      <div className="sticky bottom-0 -mx-4 bg-paper px-4 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))] sm:-mx-8 sm:px-8">
        <div className="max-w-3xl">
          <Composer onAsk={ask} compact={Boolean(last)} />
        </div>
      </div>
    </div>
  );
}

function TurnView({ turn }: { turn: Turn }) {
  const { reply } = turn;
  return (
    <article aria-busy={reply === "pending"}>
      <p className="text-sm font-medium text-muted">{t.ask.you}</p>
      <h2
        dir="auto"
        className="mt-1 mb-6 max-w-3xl font-display text-3xl leading-tight font-semibold break-words"
      >
        {turn.question}
      </h2>
      <ViewTransition
        key={reply === "pending" ? "searching" : "done"}
        name={`reply-${turn.id}`}
        share="resize"
        default="none"
      >
        <div>
          {reply === "pending" ? (
            <Searching />
          ) : reply === "failed" ? (
            <Notice title={t.ask.failedTitle} text={t.ask.failed}>
              <Button onClick={() => retry(turn)}>{t.ask.retry}</Button>
            </Notice>
          ) : reply.kind === "unavailable" ? (
            <Notice title={t.ask.unavailableTitle} text={t.ask.unavailable}>
              <SampleQuestions onAsk={ask} />
              <Link
                href="/lawyers"
                transitionTypes={["forward"]}
                className={buttonStyles("seal", "justify-self-start")}
              >
                {t.ask.findLawyer}
              </Link>
            </Notice>
          ) : (
            <AnswerView answer={reply} reveal />
          )}
        </div>
      </ViewTransition>
    </article>
  );
}

/** Same frame as the answer that replaces it; a gold thread runs while it searches. */
function Searching() {
  return (
    <div className="min-h-96 overflow-clip rounded-2xl border border-line bg-surface">
      <div aria-hidden="true" className="h-2 overflow-clip bg-gold-soft">
        <div className="h-full w-[calc(100%+32px)] bg-[repeating-linear-gradient(90deg,var(--gold)_0_16px,transparent_16px_32px)] motion-safe:animate-weave" />
      </div>
      <p className="px-5 py-6 text-lg text-muted">{t.ask.searching}</p>
    </div>
  );
}

function Notice({ title, text, children }: { title: string; text: string; children: React.ReactNode }) {
  return (
    <div className="grid max-w-3xl gap-5 rounded-2xl border border-line bg-surface p-6 motion-safe:animate-rise">
      <div>
        <h3 className="font-display text-2xl font-semibold">{title}</h3>
        <p className="mt-2 max-w-prose leading-relaxed text-muted">{text}</p>
      </div>
      {children}
    </div>
  );
}
