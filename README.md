# Номч

AI lawyer for Mongolia, for three audiences:

- **People** (`/`, `/ask`, `/lawyers`): ask in plain words, see which provision the answer rests on, and book a lawyer when you need one.
- **Law firms** (`/pro`): open a case and work through eight stages. The AI gives guidance and drafts letters; the lawyer checks, edits and seals each stage.
- **Organizations** (`/plans`): the same as Pro, with several seats.

```bash
npm install
npm run dev
```

## Where things are

| Path | What it holds |
| --- | --- |
| `app/globals.css` | Colour, type and motion tokens, and the view transitions |
| `components/ui/` | Design system. Presentational only: no data, routing or copy |
| `components/` | Product components built from it |
| `content/mn.ts` | All interface copy |
| `lib/assistant.ts` | `askAssistant()`, the one place to connect the real AI service |
| `lib/lawyers.ts` | Lawyer profiles |
| `lib/cases.ts` | Cases: guidance, tasks, analysis and drafts for each stage |

Colour says who is speaking: blue is the AI's explanation, gold is the law, red is a human lawyer.

## Still sample data

- `lib/assistant.ts` answers three sample questions. Its summaries of the law need a lawyer's review before launch.
- `lib/lawyers.ts` lists invented people.
- `lib/cases.ts` holds two invented cases. A new case description only opens one of them.
- Booking a time sends nothing.
