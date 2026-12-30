"use client";

import { useRouter } from "next/navigation";
import { useId, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { t } from "@/content/mn";
import { matchCase } from "@/lib/cases";

export function CaseIntake() {
  const id = useId();
  const router = useRouter();
  const [text, setText] = useState("");
  const [unmatched, setUnmatched] = useState(false);

  function submit(event: FormEvent) {
    event.preventDefault();
    const match = matchCase(text);
    setUnmatched(!match);
    if (!match) return;
    setText("");
    router.push(`/pro/${match.id}`, { transitionTypes: ["forward"] });
  }

  return (
    <form
      onSubmit={submit}
      className="rounded-2xl border border-control bg-surface p-2 transition-colors duration-200 ease-out focus-within:border-khadag-text"
    >
      <label htmlFor={id} className="block px-3 pt-2 text-sm font-medium text-muted">
        {t.pro.intake}
      </label>
      <textarea
        id={id}
        dir="auto"
        rows={4}
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder={t.pro.intakePlaceholder}
        className="block field-sizing-content max-h-96 min-h-28 w-full resize-none bg-transparent px-3 py-2 text-lg leading-snug outline-none placeholder:text-muted"
      />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div role="status" className="min-w-0 flex-1 basis-60 px-3 text-sm">
          {unmatched && (
            <div className="motion-safe:animate-rise">
              <p className="font-medium">{t.pro.noMatchTitle}</p>
              <p className="text-muted">{t.pro.noMatch}</p>
            </div>
          )}
        </div>
        <Button type="submit" disabled={!text.trim()}>
          {t.pro.open}
        </Button>
      </div>
    </form>
  );
}
