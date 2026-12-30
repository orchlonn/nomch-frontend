"use client";

import { t } from "@/content/mn";
import { samples } from "@/lib/assistant";

export function SampleQuestions({ onAsk }: { onAsk: (question: string) => void }) {
  return (
    <div>
      <p id="sample-questions" className="text-sm font-medium text-muted">
        {t.home.samples}
      </p>
      <ul aria-labelledby="sample-questions" className="mt-1">
        {samples.map((sample) => (
          <li key={sample.id} className="border-b border-line last:border-0">
            <button
              type="button"
              onClick={() => onAsk(sample.question)}
              className="min-h-11 w-full py-2.5 text-start text-khadag-text underline decoration-transparent underline-offset-4 transition-colors duration-150 ease-out hover:decoration-current"
            >
              {sample.question}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
