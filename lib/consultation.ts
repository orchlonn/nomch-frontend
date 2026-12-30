"use client";

import { useSyncExternalStore } from "react";
import { askAssistant, type Reply } from "./assistant";

/**
 * The conversation lives in memory, not in the URL or in storage: a legal
 * question is private and should not end up in browser history or logs.
 */
export type Turn = { id: number; question: string; reply: Reply | "pending" | "failed" };

const none: Turn[] = [];
let turns: Turn[] = none;
let nextId = 1;
const listeners = new Set<() => void>();

function update(next: Turn[]) {
  turns = next;
  listeners.forEach((listener) => listener());
}

async function resolve(id: number, question: string) {
  let reply: Turn["reply"];
  try {
    reply = await askAssistant(question);
  } catch {
    reply = "failed";
  }
  update(turns.map((turn) => (turn.id === id ? { ...turn, reply } : turn)));
}

export function ask(question: string) {
  const id = nextId++;
  update([...turns, { id, question, reply: "pending" }]);
  void resolve(id, question);
}

export function retry(turn: Turn) {
  update(turns.map((item) => (item.id === turn.id ? { ...item, reply: "pending" } : item)));
  void resolve(turn.id, turn.question);
}

export function startOver() {
  update(none);
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => void listeners.delete(listener);
};

export const useTurns = () =>
  useSyncExternalStore(
    subscribe,
    () => turns,
    () => none,
  );
