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

---

## Second round (same day): tab roots, Home ground, quote, word notes

### UI

| ID | Where | Change |
| --- | --- | --- |
| P-09 | Letters, Words, Review, My Learning | **No back chevron on a tab root.** The tab bar is a switch, not a trail (`routePolicy.ts`), so a chevron on a sibling of Home described a stack that was not there. These four now carry a large left-aligned title (24 px, on the cards' left edge) in the same 56 px band. The phone's Back is unchanged — `resolveBack` still sends a tab root Home. `drawsBackControl`, `back:coverage`, `back-policy.spec` and `routePolicy.test` now say so |
| P-10 | Home | The quote **follows the content** instead of standing on the bottom edge, so no gap opens between the last card and it (it was 60 px at 390 × 844, over 150 px at 430 × 932). The leftover height is the peach ground beneath it, and when that ground is at least 80 px the mascot stands on it — a height container query, so it never adds scroll on a phone the content fills. The quote also moved onto the cards' 20 px rule (it was 16) |
| P-11 | Review, empty | Top-aligned under the new large title rather than centred in the leftover height, which left a 240 px hole between the screen's name and the only thing on it |

### Content

| ID | Where | Finding | Fix |
| --- | --- | --- | --- |
| C-05 | Joyce quote, 32 locales | Cut after its antecedent: "His errors are volitional…" with no "his" | First sentence restored from *Ulysses* ch. 9 ("A man of genius makes no mistakes."). Where a language would say the same noun twice and contradict itself (ko 실수/실수, de Fehler/Fehler, …) the first sentence takes the *mistake* word and the second keeps *error*, as the original does |
| C-06 | Word notes (`d.ko`), 99 | 75 of 99 mixed 해요체 and 합니다체; the rest of the product is 해요체 (`UX_COPY_STYLE_GUIDE.md`) | All 99 rewritten in 해요체 |
| C-07 | Word notes (`d.ko`) | Cited Korean forms unmarked: "공부는 공부하다가 되고" reads as the connective **-다가** ("while studying") | Every cited form in ‘ ’, literal glosses of idioms in “ ” |
| C-08 | 쓰다, 다리, 마디 (ko) | "같은 단어**이**" — particle error, three times | "같은 글자가" |
| C-09 | 고맙다, **32 locales** | "**Both** are ㅂ-irregular" — 감사하다 is not | The subject is 고맙다 |
| C-10 | 이르다, **32 locales** | "Three different **verbs**" — the taught sense (to be early) is an adjective | "three different words", the first named as an adjective |
| C-11 | 전, **32 locales** | "**before** a verb — 먹기 전에" — 전 follows the verb | "after a verb in -기" |
| C-12 | 싶다, all locales | 싶어하다 / 가고 싶어해요 — `-어 하다` after a phrase is written apart (한글 맞춤법 제47항 해설) | 싶어 하다 / 가고 싶어 해요 |
| C-13 | 마디 notes, all locales | Cited the example as "한 마디만 할게요" — 한마디 (짧은 말) is one word in 표준국어대사전 | Notes cite "한마디만 할게요". **The example sentence itself is not changed yet** — see Still open |
| C-14 | 일 (ko) | "일요일과 삼 일처럼 날을 세는 말" — 일요일 does not count days | "삼 일, 십오 일처럼 날수나 날짜를 세는 말" |
| C-15 | 모순 (ko) | "무엇도 뚫지 못하는 방패" says the shield pierces nothing | "어떤 것으로도 뚫을 수 없는 방패" |
| C-16 | 설상가상 (ko) | "서리가 더한다" (transitive verb with no object) | "서리가 더해진다" |
| C-17 | 되다, 금, 아직 (ko) | Circular: "안 돼요는 안 된다는 말", "금이 갔어요는 금이 생겼다는 말", "이미는 중립적인 '이미'" | Each says what it means |
| C-18 | 것, 아니다, 못 (ko) | "이름씨" beside "명사" everywhere else | 명사 |
| C-19 | 눈 (ko) | Presented vowel length as how speakers tell 눈/눈 apart | Length is the standard pronunciation, but contemporary speech barely keeps it; context does the work |
| C-20 | Letter mnemonics ㅇ, 아 | 합니다체 ("채워 줍니다", "채웁니다") | 해요체 |

Mechanical sweeps over every Korean learner-facing string (12,603: UI, word
meanings, examples, notes, letter and numbers copy, quotes): common misspellings
(되요, 몇일, 금새, -ㄹ께, 뵈요, 오랫만, -히/-이, 설겆이, 희안, 할려고, 왠/웬,
이였, 바램, 구지, 않되…), 이에요/예요 agreement, 을/를 · 이/가 · 은/는 · 와/과 ·
(으)로 after the corpus's own nouns, double spaces, stray spaces before
punctuation — **0 findings** after the fixes above.

### How the vocabulary change was built

`content:vocabulary` needs `content-cache/`, which is not on this machine and is
filled from live Wiktionary. Re-fetching would have changed POS, frequency and
level for words nobody asked to change. The build copies these strings
verbatim, so exactly the 254 changed strings were replaced in
`apps/web/src/data/generated/vocabulary*.json`, and everything downstream that
does not need the cache was regenerated by its own script: `content:corpus`
(content-hashed), `curriculum:build`, `copy:fresh`, `exercise:inventory`,
`content:inventory`, `examples:qa`, `worddetail:qa`, `content:qa`,
`content:safety:qa`. (`content:audit` and `leveltest:ambiguity` also need the
cache; no record they write holds a changed string.) Without the cache,
`examples:qa` flags 감사하다 and `content:inventory` counts 7,974 fewer fields — on
an untouched HEAD too — so `content/vocabulary/examples-qa.json` and
`docs/content-inventory.json` were kept as committed, not rewritten from a
cache-less run.
**Next time the cache is present, run `content:vocabulary:check`** to confirm
the pack is byte-identical to a fresh build.

### Still open

- **마디's example sentence** is still "한 마디만 할게요." Respacing it to "한마디만
  할게요." is not the fix: that is the example of the separate word 한마디 (the
  `duplicate-example` gates caught it), and it teaches the compound, not 마디. The
  right example counts speech with 마디 on its own — "몇 마디 나눴어요." — which needs
  a new recording (both voices, `audio:build`, an online TTS call) and a new
  example translation in 32 locales. Held for the owner's go-ahead.

- The 93 non-Korean sentence fixes in C-09–C-11 and the restored Joyce sentence
  are model translations; native review pending, as for I-230.
