# Номч

AI lawyer for Mongolia: ask in plain words, see which provision the answer rests on, and book a lawyer when you need one.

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

Colour says who is speaking: blue is the AI's explanation, gold is the law, red is a human lawyer.

## Still sample data

- `lib/assistant.ts` answers three sample questions. Its summaries of the law need a lawyer's review before launch.
- `lib/lawyers.ts` lists invented people.
- Booking a time sends nothing.
