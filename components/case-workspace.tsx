"use client";

import { startTransition, useEffect, useId, useLayoutEffect, useRef, useState, ViewTransition } from "react";
import { CaseBlock } from "@/components/case-block";
import { Button } from "@/components/ui/button";
import { Panel } from "@/components/ui/panel";
import { Seal } from "@/components/ui/seal";
import { t } from "@/content/mn";
import { nextStage, tasksLeft, updateProgress, useProgress } from "@/lib/case-progress";
import { getCase, stageIds, type Case, type StageId } from "@/lib/cases";

/** The AI prepares each stage, the lawyer works through it and seals it. */
export function CaseWorkspace({ id }: { id: string }) {
  const item = getCase(id);
  return item ? <Workspace item={item} /> : null;
}

function Workspace({ item }: { item: Case }) {
  const id = useId();
  const progress = useProgress(item.id);
  const [current, setCurrent] = useState<StageId>(() => nextStage(progress) ?? "delivery");
  const [justSealed, setJustSealed] = useState<StageId | null>(null);

  const stage = item.stages[current];
  const sealed = progress.sealed.includes(current);
  const left = tasksLeft(item, current, progress);
  const following = stageIds[stageIds.indexOf(current) + 1];

  const rail = useRef<HTMLOListElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const continueButton = useRef<HTMLButtonElement>(null);
  const toHeading = useRef(false);

  // Before paint, so the transition already ends at the right scroll position.
  useLayoutEffect(() => {
    // On a phone the stages are a sideways strip: keep the open one in it.
    rail.current
      ?.querySelector("[aria-current]")
      ?.scrollIntoView({ block: "nearest", inline: "start", behavior: "instant" });
    if (!toHeading.current) return;
    toHeading.current = false;
    heading.current?.scrollIntoView({ block: "start", behavior: "instant" });
    heading.current?.focus({ preventScroll: true });
  }, [current]);

  // The approve button has just gone, so focus moves to the one that replaced it.
  useEffect(() => {
    if (justSealed) continueButton.current?.focus({ preventScroll: true });
  }, [justSealed]);

  function open(next: StageId, moveToHeading = false) {
    toHeading.current = moveToHeading;
    startTransition(() => {
      setCurrent(next);
      setJustSealed(null);
    });
  }

  function toggleTask(key: string) {
    updateProgress(item.id, ({ done }) => ({
      done: done.includes(key) ? done.filter((entry) => entry !== key) : [...done, key],
    }));
  }

  function seal() {
    updateProgress(item.id, ({ sealed: list }) => ({ sealed: [...list, current] }));
    setJustSealed(current);
  }

  function reopen() {
    updateProgress(item.id, ({ sealed: list }) => ({ sealed: list.filter((entry) => entry !== current) }));
  }

  return (
    <>
      <h1 className="mt-4 font-display text-title font-semibold">{item.title}</h1>
      <p className="mt-2 text-lg text-muted">{t.pro.against(item.client, item.against)}</p>
      <div className="mt-8 grid gap-6 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-12">
        <nav aria-label={t.pro.stages} className="min-w-0 self-start lg:sticky lg:top-24">
          <ol
            ref={rail}
            className="-mx-4 flex snap-x scroll-px-4 gap-1 overflow-x-auto px-4 pb-2 [scrollbar-width:thin] lg:mx-0 lg:grid lg:overflow-visible lg:px-0 lg:pb-0"
          >
            {stageIds.map((stageId, index) => {
              const isSealed = progress.sealed.includes(stageId);
              return (
                <li key={stageId} className="shrink-0 snap-start">
                  <button
                    type="button"
                    aria-current={stageId === current ? "step" : undefined}
                    onClick={() => open(stageId)}
                    className="flex min-h-11 w-full items-center gap-3 rounded-lg px-3 text-start whitespace-nowrap text-muted transition-colors duration-200 ease-out hover:text-ink aria-[current=step]:bg-khadag-soft aria-[current=step]:font-medium aria-[current=step]:text-ink"
                  >
                    <span
                      data-sealed={isSealed || undefined}
                      className="grid size-7 shrink-0 place-items-center rounded-sm border border-control text-sm tabular-nums transition-colors duration-200 ease-out data-sealed:border-seal data-sealed:bg-seal data-sealed:text-on-color"
                    >
                      {index + 1}
                    </span>
                    {t.stages[stageId]}
                    {isSealed && <span className="sr-only">, {t.pro.sealed}</span>}
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>

        <ViewTransition key={current} enter="fade-in" exit="fade-out" default="none">
          <div className="grid min-w-0 content-start gap-6">
            <h2 ref={heading} tabIndex={-1} className="outline-none font-display text-3xl font-semibold">
              {t.stages[current]}
            </h2>

            <Panel tone="khadag" title={t.pro.guidance} titleId={`${id}-guidance`}>
              <p className="max-w-prose text-lg leading-relaxed">{stage.guidance}</p>
              <fieldset className="mt-5" disabled={sealed}>
                <legend className="font-medium">{t.pro.tasks}</legend>
                <ul className="mt-1">
                  {stage.tasks.map((task) => {
                    const key = `${current}/${task.id}`;
                    return (
                      <li key={task.id}>
                        <label className="flex min-h-11 cursor-pointer items-start gap-3 py-2 leading-relaxed has-checked:text-muted has-disabled:cursor-default">
                          <input
                            type="checkbox"
                            checked={progress.done.includes(key)}
                            onChange={() => toggleTask(key)}
                            className="mt-1 size-5 shrink-0 accent-khadag"
                          />
                          {task.text}
                        </label>
                      </li>
                    );
                  })}
                </ul>
              </fieldset>
            </Panel>

            <CaseBlock item={item} block={stage.block} />

            <Panel tone="seal" title={t.pro.approval} titleId={`${id}-approval`}>
              {sealed ? (
                <div className="flex flex-wrap items-center gap-5">
                  <Seal
                    letters={item.lead.initials}
                    className={`size-20 -rotate-6 ${justSealed === current ? "motion-safe:animate-stamp" : ""}`}
                  />
                  <p role="status" className="flex-1 basis-40 text-lg">
                    {t.pro.approved(item.lead.name)}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Button variant="outline" onClick={reopen}>
                      {t.pro.reopen}
                    </Button>
                    {following && (
                      <Button ref={continueButton} onClick={() => open(following, true)}>
                        {t.pro.continueTo(t.stages[following])}
                      </Button>
                    )}
                  </div>
                </div>
              ) : (
                <div className="flex min-h-20 flex-wrap items-center justify-between gap-4">
                  <p id={`${id}-hint`} className="flex-1 basis-60">
                    {left ? t.pro.tasksLeft(left) : t.pro.approvalPrompt}
                  </p>
                  <Button variant="seal" disabled={left > 0} aria-describedby={`${id}-hint`} onClick={seal}>
                    {t.pro.approve}
                  </Button>
                </div>
              )}
            </Panel>
          </div>
        </ViewTransition>
      </div>
    </>
  );
}
