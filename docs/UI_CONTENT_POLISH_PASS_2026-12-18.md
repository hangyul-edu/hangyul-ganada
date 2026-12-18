# UI and content polish pass — 18 December 2026

*Web only. The Android and iOS projects were not modified, synchronised or built.*

## Method

The production build was walked in a browser at 390 × 844 (Korean, English,
light and dark), screen by screen, as a first-time learner, then at 320 px and
200 % text in ko / en / de / ta. The purpose was a fresh visual read of the
rendered product rather than a re-run of the gates: twenty earlier passes had
measured overflow, contrast and targets, and the backlog in `issues.json` is
down to items that need a native speaker or more corpus. What was left to find
was **inconsistency** — one thing drawn two ways — and a few sentences that are
correct-looking but wrong.

## Findings and fixes

| ID | Sev | Where | Finding | Fix |
| --- | --- | --- | --- | --- |
| P-01 | P2 | Words → placement prompt (and every `ConfirmDialog`) | In Korean both answers folded into two ragged lines side by side (*레벨 1부터 / 시작하기* beside *레벨 테스트 / 하기*). The flex row only stacks when a button cannot shrink below its min-content, and Korean may break between any two syllables, so it never stacked | `useStackWhenLabelsWrap` measures each label unwrapped before paint and stacks the pair when either will not fit in half the row. 48 px single-line buttons in ko/en/de/ta at 320, 390 and 200 % |
| P-02 | P2 | Letters → Numbers | The one screen reached from Letters used a 16 px gutter (every other screen 20), a pale section-number badge (Letters: filled orange), a smaller title, and a pill CTA (every other primary CTA: 12 px corners, 56 px) | Gutter, badge, title weight/size and CTA brought to the Letters/Home pattern; the in-card rail is unchanged, so `align:sections` still holds |
| P-03 | P2 | Word detail → example | The target word was boxed with 2 px padding, which pushed the particle away: **엄마가** rendered as *엄마 가* — a spacing error in the sentence that teaches the particle. It was also a different highlight from the word session's | Same highlighter band as `WordIntro`; no padding, no text moved |
| P-04 | P2 | Me | Four surface treatments for one kind of row (white + border, grey slab, peach slab, white card); *Daily letter goal* sat as close to the Level row as to its own chips | Link and toggle rows use the language row's surface; a full step of space before each setting that follows another block |
| P-05 | P3 | Me, dark | The stats divider used the raw `orange-100` ramp step: a bright yellow line across the dark card | Primary tint via `color-mix`, theme-correct in both |
| P-06 | P3 | Me | Backup / reset buttons kept their label on one line and could run past the column in long locales | Wrap inside the column |
| P-07 | P3 | Level Test intro | Left-aligned lines floating mid-screen, heading in orange (orange is reserved for the action and numerals) | Centred block, ink heading, the 20–30 questions · 8 min fact as one quiet badge |
| P-08 | P3 | Letters | On a one-lesson unit the count appeared twice — *0/6* beside the heading and *0/6* under the bar | Unit count only on units with more than one lesson |

## Content

| ID | Sev | Where | Finding | Fix |
| --- | --- | --- | --- | --- |
| C-01 | P2 | Settings → Korean font → 명조체, **all 32 locales** | "Strokes start thick, finish thin." That is not what defines Myeongjo; its defining trait is the contrast between **thin horizontals and thick verticals** (with serifs at stroke ends). A learner choosing a face to practise in was told the wrong thing about it | Rewritten in all 32 languages to "thin horizontals, thick verticals". Model translations — **native review pending**, same status as I-230 |
| C-02 | P3 | 바탕체 (ko) | "붓으로 쓰던 전통 서체 계열(궁서체 계통)" — 계열 and 계통 say the same thing twice, and the bracket claims a 궁서체 lineage the code comment in `fonts.ts` deliberately declines to claim | "붓글씨의 흐름을 살린 바탕체." |
| C-03 | P3 | 바탕체 (fil) | *pinakamahirap tapyasan* — *tapyasan* is "to chip/cut off", not "to trace" | *bakatin* |
| C-04 | P3 | Lesson 1 intro (ko) | "한글은 그림이 아니라 **글자로 이루어진** 알파벳이에요" is circular (an alphabet made of letters); "소리가 절반이에요" is ambiguous | "뜻을 그린 그림 글자가 아니라 소리를 적는 알파벳이에요", "소리 내어 읽는 게 공부의 절반이에요" — matching the English source |

Checked and clean: 을/를, 와/과 and (으)로 agreement after every word in the
3,864 example sentences (three hits, all false positives: 사과, 가을 are
themselves nouns); the 소리가 만날 때 pronunciations (읻따, 업따, 학꾜, 조타,
만타, 그러타).

## Verification

`typecheck`, `lint` 0; unit tests of every touched area pass; `curriculum:check`,
`copy:audit:check`, `copy:ledger:check` (the two changed Korean strings recorded
as read), `copy:fresh:check`, `copy:generated:check`, `i18n:check`,
`locale:content:check`, `locale:editorial:check`, `content:safety:check` (audit
regenerated), `content:inventory:check`, `letters:copy:check`, `tokens:check`,
`policy:runtime:check`, `align:sections:check` pass; `screens:audit:check` —
171 renders across 8 device profiles (320–430 px, dark, 200 % text) — nothing
clipped, overlapping or unreadable.

**Pre-existing, not from this pass** (each reproduced on the unmodified tree):
`content:fresh:check` needs the local content-cache; `modals:qa:check` reports
three 200 %-text clips in Telugu, where this machine's headless browser has no
Telugu font; `strokeMarkers.test.ts` and `wordNavigation.test.tsx` time out at
5 s under load and pass on rerun.

## Open — what this pass did not settle

- **Native review** of the 32 rewritten Myeongjo sentences (C-01).
- **Tab roots show a back arrow.** Deliberate (`routePolicy`, Android back), but
  on iOS a back chevron on a tab root reads as a stack that is not there. A
  product decision, not changed here.
- **Joyce quote** (`joyce-portals`) is cut after its antecedent: "His errors are
  volitional…" without "A man of genius makes no mistakes." Published in English
  only; worth restoring the first sentence.
- **Home** has a band of empty ground between the level card and the quote on
  tall phones. The quote is anchored to the mascot ground by design (§4 of
  `DESIGN_AUDIT.md`); revisit with the designer rather than by adding a card.
