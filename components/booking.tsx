"use client";

import { startTransition, useId, useState, ViewTransition, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Seal } from "@/components/ui/seal";
import { t } from "@/content/mn";
import { useTurns } from "@/lib/consultation";
import type { Lawyer } from "@/lib/lawyers";

export function Booking({ lawyer }: { lawyer: Lawyer }) {
  const id = useId();
  const lastQuestion = useTurns().at(-1)?.question ?? "";
  const [slotId, setSlotId] = useState<string | null>(null);
  const [note, setNote] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const slot = lawyer.slots.find((item) => item.id === slotId);

  function submit(event: FormEvent) {
    event.preventDefault();
    // No booking service yet. Send { lawyer, slot, note } here once there is one.
    if (slot) startTransition(() => setDone(true));
  }

  return (
    <ViewTransition update="resize" default="none">
      <section
        aria-labelledby={`${id}-title`}
        className="rounded-2xl border border-line bg-surface p-5 sm:p-7"
      >
        {done && slot ? (
          <div className="grid justify-items-start gap-4">
            <Seal letters={lawyer.initials} className="size-28 -rotate-6 motion-safe:animate-stamp" />
            <h2
              id={`${id}-title`}
              // Focus follows the form that was just replaced.
              ref={(heading) => heading?.focus()}
              tabIndex={-1}
              className="font-display text-3xl leading-tight font-semibold outline-none"
            >
              {t.profile.doneTitle}
            </h2>
            <p className="text-lg">
              {lawyer.name}, {t.days[slot.day]} {slot.time}
            </p>
            <p className="max-w-prose text-muted">{t.profile.doneDemo}</p>
            <Button variant="outline" onClick={() => startTransition(() => setDone(false))}>
              {t.profile.change}
            </Button>
          </div>
        ) : (
          <form onSubmit={submit} className="grid gap-6">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <h2 id={`${id}-title`} className="font-display text-3xl leading-tight font-semibold">
                {t.profile.book}
              </h2>
              <p className="flex items-baseline gap-2 text-muted">
                <span className="font-display text-2xl font-medium text-ink tabular-nums">
                  {t.lawyers.fee(lawyer.fee)}
                </span>{" "}
                {t.lawyers.feeUnit}
              </p>
            </div>
            <fieldset>
              <legend className="font-medium">{t.profile.slots}</legend>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {lawyer.slots.map((item) => (
                  <label
                    key={item.id}
                    className="flex min-h-14 cursor-pointer flex-col justify-center rounded-lg border border-control px-4 py-2 transition-[background-color,border-color,color,transform] duration-200 ease-out hover:border-seal-text has-checked:border-seal has-checked:bg-seal has-checked:text-on-color has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-khadag-text motion-safe:active:scale-[0.97]"
                  >
                    <input
                      type="radio"
                      name={`${id}-slot`}
                      value={item.id}
                      checked={slotId === item.id}
                      onChange={() => setSlotId(item.id)}
                      className="sr-only"
                    />
                    <span className="text-sm">{t.days[item.day]}</span>
                    <span className="text-lg font-medium tabular-nums">{item.time}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <div>
              <label htmlFor={`${id}-note`} className="font-medium">
                {t.profile.note}
              </label>
              <textarea
                id={`${id}-note`}
                dir="auto"
                rows={3}
                value={note ?? lastQuestion}
                onChange={(event) => setNote(event.target.value)}
                placeholder={t.profile.notePlaceholder}
                className="mt-2 block w-full rounded-lg border border-control bg-transparent px-4 py-3 text-base placeholder:text-muted"
              />
            </div>
            <div>
              <Button
                type="submit"
                variant="seal"
                disabled={!slot}
                aria-describedby={`${id}-hint`}
                className="w-full"
              >
                {t.profile.submit}
              </Button>
              <p id={`${id}-hint`} className="mt-2 min-h-5 text-sm text-muted">
                {!slot && t.profile.submitHint}
              </p>
            </div>
          </form>
        )}
      </section>
    </ViewTransition>
  );
}
