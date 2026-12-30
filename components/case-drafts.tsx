"use client";

import { startTransition, useId, useState, ViewTransition } from "react";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import { t } from "@/content/mn";
import { updateProgress, useProgress } from "@/lib/case-progress";
import type { Case, ToneId } from "@/lib/cases";

const toneIds: ToneId[] = ["firm", "conciliatory"];
const citation = /(\[\d+(?:\.\d+)*\])/;
/** Letters go out without the brackets that mark citations on screen. */
const plain = (text: string) => text.replace(/\[(\d+(?:\.\d+)*)\]/g, "($1)");

export function CaseDrafts({ item }: { item: Case }) {
  const id = useId();
  const { edits, editing, sealed } = useProgress(item.id);
  const locked = sealed.includes("draft");
  const [draftId, setDraftId] = useState(editing?.draftId ?? item.drafts[0].id);
  const [tone, setTone] = useState<ToneId>(editing?.tone ?? "firm");
  const [copy, setCopy] = useState<"idle" | "copied" | "failed">("idle");

  const draft = item.drafts.find((entry) => entry.id === draftId) ?? item.drafts[0];
  const version = draft.versions[tone] ? tone : "firm";
  const key = `${draft.id}/${version}`;
  const text = edits[key] ?? draft.versions[version] ?? "";

  function show(change: () => void) {
    startTransition(() => {
      change();
      setCopy("idle");
    });
  }

  const setEditing = (next: string | null) =>
    updateProgress(item.id, () => ({
      editing: next === null ? null : { draftId: draft.id, tone: version, text: next },
    }));

  function save() {
    if (!editing) return;
    updateProgress(item.id, (progress) => ({
      edits: { ...progress.edits, [key]: editing.text },
      editing: null,
    }));
  }

  async function copyText() {
    try {
      await navigator.clipboard.writeText(plain(text));
      setCopy("copied");
    } catch {
      setCopy("failed");
    }
  }

  function download() {
    const url = URL.createObjectURL(new Blob([plain(text)], { type: "text/plain;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `${draft.name}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="grid gap-4">
      {/* One draft is edited at a time. */}
      <fieldset disabled={editing !== null} className="grid gap-4 disabled:opacity-60">
        <div role="group" aria-label={t.pro.documents} className="flex flex-wrap gap-2">
          {item.drafts.map((entry) => (
            <Chip
              key={entry.id}
              pressed={entry.id === draft.id}
              onClick={() => show(() => setDraftId(entry.id))}
            >
              {entry.name}
            </Chip>
          ))}
        </div>
        {draft.versions.conciliatory && (
          <div role="group" aria-labelledby={`${id}-tone`} className="flex flex-wrap items-center gap-2">
            <span id={`${id}-tone`} className="me-1 text-muted">
              {t.pro.tone}
            </span>
            {toneIds.map((toneId) => (
              <Chip key={toneId} pressed={toneId === version} onClick={() => show(() => setTone(toneId))}>
                {t.tones[toneId]}
              </Chip>
            ))}
          </div>
        )}
      </fieldset>

      <ViewTransition update="resize" default="none">
        <div className="rounded-sm border border-line bg-surface px-5 py-8 sm:px-12 sm:py-12">
          {editing === null ? (
            <Letter text={text} />
          ) : (
            <>
              <label htmlFor={`${id}-text`} className="font-medium">
                {t.pro.editing}
              </label>
              <p id={`${id}-help`} className="text-sm text-muted">
                {t.pro.refsHint}
              </p>
              <textarea
                id={`${id}-text`}
                aria-describedby={`${id}-help`}
                rows={16}
                value={editing.text}
                onChange={(event) => setEditing(event.target.value)}
                className="mt-3 block field-sizing-content min-h-96 w-full rounded-lg border border-control bg-transparent p-4 text-base leading-relaxed"
              />
            </>
          )}
        </div>
      </ViewTransition>

      <div className="flex flex-wrap items-center gap-2">
        {editing === null ? (
          <>
            <Button disabled={locked} onClick={() => setEditing(text)}>
              {t.pro.edit}
            </Button>
            <Button variant="outline" onClick={copyText}>
              {t.pro.copy}
            </Button>
            <Button variant="outline" onClick={download}>
              {t.pro.download}
            </Button>
          </>
        ) : (
          <>
            <Button onClick={save} disabled={!editing.text.trim()}>
              {t.pro.save}
            </Button>
            <Button variant="outline" onClick={() => setEditing(null)}>
              {t.pro.cancel}
            </Button>
          </>
        )}
        <p role="status" className="px-2 text-muted">
          {copy === "copied" ? t.pro.copied : copy === "failed" ? t.pro.copyFailed : ""}
        </p>
      </div>
    </div>
  );
}

function Letter({ text }: { text: string }) {
  return (
    <div className="mx-auto grid max-w-prose gap-4 leading-relaxed">
      {text.split(/\n{2,}/).map((paragraph, index) => (
        <p key={index} className="whitespace-pre-line">
          {paragraph.split(citation).map((part, partIndex) =>
            citation.test(part) ? (
              <mark
                key={partIndex}
                className="rounded-sm bg-gold-soft px-1 font-medium text-ink tabular-nums"
              >
                {part.slice(1, -1)}
              </mark>
            ) : (
              part
            ),
          )}
        </p>
      ))}
    </div>
  );
}
