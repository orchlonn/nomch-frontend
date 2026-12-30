"use client";

import { useId, useState, ViewTransition, type FormEvent, type KeyboardEvent } from "react";
import { Button } from "@/components/ui/button";
import { SendIcon } from "@/components/ui/icons";
import { t } from "@/content/mn";

/** Shares one name on every page, so it travels from the home page into the conversation. */
export function Composer({
  onAsk,
  compact = false,
}: {
  onAsk: (question: string) => void;
  /** One line tall, for the bar that stays on screen during a conversation. */
  compact?: boolean;
}) {
  const id = useId();
  const [draft, setDraft] = useState("");
  const question = draft.trim();

  function submit(event?: FormEvent) {
    event?.preventDefault();
    if (!question) return;
    setDraft("");
    onAsk(question);
  }

  function onKeyDown(event: KeyboardEvent) {
    if (event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing) return;
    event.preventDefault();
    submit();
  }

  return (
    <ViewTransition name="composer" share="resize" update="resize" default="none">
      <form
        onSubmit={submit}
        className="rounded-2xl border border-control bg-surface p-2 transition-colors duration-200 ease-out focus-within:border-khadag-text"
      >
        <label
          htmlFor={id}
          className={compact ? "sr-only" : "block px-3 pt-2 text-sm font-medium text-muted"}
        >
          {t.composer.label}
        </label>
        <div className="flex items-end gap-2">
          <textarea
            id={id}
            dir="auto"
            rows={compact ? 1 : 2}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={onKeyDown}
            placeholder={t.composer.placeholder}
            className="field-sizing-content max-h-48 min-h-12 min-w-0 flex-1 resize-none bg-transparent px-3 py-2 text-lg leading-snug outline-none placeholder:text-muted"
          />
          <Button type="submit" disabled={!question}>
            {t.composer.submit}
            <SendIcon />
          </Button>
        </div>
      </form>
    </ViewTransition>
  );
}
