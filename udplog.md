# UDP Log

Protocol
- When you type `udplog`, I will summarize the latest changes since the last entry and append a new entry here.
- Entries include date, scope, and concise bullets of what changed. Code references use repo paths.

---

## 2025-11-12 — Initial Entries

Scope
- Course content, lesson registration, language visibility, preview/type checks, asset guidance.

Changes
- Course content
  - Added Lessons 3–5 with new exercises and items:
    - Flashcards: `home.ts`, `drink.ts`, `numbers-three.ts`
    - Translate: `food-water.ts`, `go-come.ts`, `one-two.ts`
  - Added Lessons 6–10 with new exercises and items:
    - Flashcards: `child.ts`, `rice.ts`, `eight.ts`, `ten.ts`
    - Translate: `mother-father.ts`, `big-small.ts`, `good.ts`, `rice-tea.ts`, `six-seven.ts`, `nine-ten.ts`
  - Language coverage: Twi (`tw`), Zulu (`zu`), Hausa (`ha`), Swahili (`sw`) plus existing locales.
  - Created exercise sets `exerciseThree`–`exerciseTen` and defined `lessonThree`–`lessonTen`.
  - Registered Chapter 1 to list unique Lessons 1–10 in `content/courses/data/sections/1/chapters/1/index.ts`.

- Language visibility
  - Added `PRIMARY_LANGUAGE_CODES` in `config/language.ts`: `["en", "tw", "zu", "ha", "sw"]`.
  - Limited pickers to primary languages:
    - `components/select-language.tsx`
    - `components/select-course.tsx`
    - `app/(guest)/register.tsx`

- Audio (optional)
  - Confirmed `FlashCardExerciseWord.audio?: AudioSources` is optional; no UI breakage without audio.
  - Usage: `useAudio({ source: word.audio ? word.audio[courseId!] : undefined })` in `components/exercise/items/flash-card-item.tsx`.
  - Mapping location: `assets/audios/course/index.ts` (example `courseAudio` map, commented).

- Assets (images)
  - Flashcards use remote SVGs via `word.image` (e.g., `svgrepo.com`).
  - Translate avatar: `components/exercise/items/translate-item.tsx` uses `avatar-thinking-8.svg`.
  - App icons and splash: `assets/images/*` configured in `app.config.ts`.
  - Web/PWA assets: `assets/public/*` referenced by `site.webmanifest` and config.

- Validation
  - TypeScript checks: `npm run check:types` passed.
  - Preview opened at `http://localhost:8081/` for UI verification (no browser errors).

Notes
- Audio clips can be added per word and language later; UI degrades gracefully without them.
- To extend primary language list, update `PRIMARY_LANGUAGE_CODES` and the UI will follow.