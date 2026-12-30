"use client";

import { useSyncExternalStore } from "react";
import { stageIds, type Case, type StageId, type ToneId } from "./cases";

/** What the lawyer has done on each case. In memory only: case files are confidential. */
export type Progress = {
  /** `stage/task` keys. */
  done: string[];
  sealed: StageId[];
  /** Edited draft text by `draft/tone`. */
  edits: Record<string, string>;
  /** Unsaved text, kept here so that opening another stage does not lose it. */
  editing: { draftId: string; tone: ToneId; text: string } | null;
};

const empty: Progress = { done: [], sealed: [], edits: {}, editing: null };
const initial: Record<string, Progress> = {
  // One case starts part-way, so the list shows progress.
  severance: {
    done: ["intake/conflict", "intake/goal", "intake/contract", "facts/dates", "facts/tenure"],
    sealed: ["intake", "facts"],
    edits: {},
    editing: null,
  },
};

let state = initial;
const listeners = new Set<() => void>();
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => void listeners.delete(listener);
};

export function updateProgress(caseId: string, change: (progress: Progress) => Partial<Progress>) {
  const current = state[caseId] ?? empty;
  state = { ...state, [caseId]: { ...current, ...change(current) } };
  listeners.forEach((listener) => listener());
}

export const useProgress = (caseId: string) =>
  useSyncExternalStore(
    subscribe,
    () => state[caseId] ?? empty,
    () => initial[caseId] ?? empty,
  );

export const nextStage = (progress: Progress): StageId | undefined =>
  stageIds.find((id) => !progress.sealed.includes(id));

export const tasksLeft = (item: Case, stage: StageId, progress: Progress) =>
  item.stages[stage].tasks.filter((task) => !progress.done.includes(`${stage}/${task.id}`)).length;
