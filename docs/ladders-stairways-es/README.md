# Escaleras de mano y escaleras fijas — Spanish edition (`ladders-stairways-es`)

Spanish edition of **Ladders & Stairways** (`ladders-stairways/`). Same 75 minutes, 4 modules + exam, lessons,
blocks, interactions, ids, hotspot scenes (`stair`, `ladders`), exam slots / question pools and answer keys.
Only the language changes. Translation rules and glossary: [TRANSLATION-GUIDE.md](TRANSLATION-GUIDE.md).

## What is translated
- Every module (m1–m4): narration, on-screen text, scenarios, feedback, knowledge checks, storyboard notes
  (`sb.visual/build/notes`; `sb.search` stays English because the Articulate Content Library is English).
- Exam (same slots, same answer positions), hotspot scenes (labels, why, fix), media alt text and captions,
  course metadata, home facts, field verification items, certificate wording (**pending the client's legal
  review**, marked in `content/course.js`).
- All 4 job aids (`jobaids/*.html` → PDFs), same page counts as the English (1 / 2 / 2 / 2):
  pocket card, 60-second pre-use inspection + competent person log, stairway & ladder walk, 10-minute talk +
  training record (the training record is a compliance form: **client review required**, marked in the HTML).
  The defect tag reads **NO USAR**.
- Text baked into illustrations and video title cards.
- Player UI via `FP.t` (`js/i18n.js`); deliverable labels via `tools/labels.json`.

## Kept as written
OSHA citations (e.g. `1926.1053(b)(1)`), ANSI A14 / ASSP names, ANSI duty types (IAA, IA, I, II, III),
character names, the project name *Riverside Medical Office*, US number format and US units
(pies, pulgadas, libras).

## Videos
VIDEOS: TODO (lead fills in: which videos were swapped to Spanish versions from the same channel, which stay
English with "(video en inglés)", posters/title cards).

## Voices (Kokoro-82M, lang `es`)
VOICES: TODO (lead fills in the cast table from `ladders-stairways-es/voices.json` and the audition pack).

## Checks
- `node ladders-stairways-es/dev/compare-structure.js` — structure, ids, links, answer keys and citations
  identical to the English course.
- `node ladders-stairways-es/dev/untranslated.js` — no 3+-word text left identical to the English.
- `COURSE=ladders-stairways-es node tools/validate.js`, `smoke-test.js`, `exam-test.js pass|fail`.

## For a qualified bilingual reviewer
- Certificate wording (legal review), field verification items, the 1926.1060 training record job aid.
- Regional word choices: written for a general US Latin-American crew (e.g. *tablaroca*, *escalera de gato*,
  *peralte*, *agarradera*). "Escalera fija" is used for stairways (as in the course title); fixed ladders are
  *escaleras de gato* to keep the two apart.
- Voice casting.
