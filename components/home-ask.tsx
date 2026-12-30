"use client";

import { useRouter } from "next/navigation";
import { Composer } from "@/components/composer";
import { SampleQuestions } from "@/components/sample-questions";
import { ask } from "@/lib/consultation";

export function HomeAsk() {
  const router = useRouter();

  function start(question: string) {
    ask(question);
    router.push("/ask", { transitionTypes: ["ask"] });
  }

  return (
    <div className="grid gap-5">
      <Composer onAsk={start} />
      <SampleQuestions onAsk={start} />
    </div>
  );
}
