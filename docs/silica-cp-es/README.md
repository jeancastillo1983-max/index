# Persona Competente en Sílice — Spanish edition (`silica-cp-es`)

Spanish edition of **Silica Competent Person** (`silica-cp/`, 29 CFR 1926.1153). Same 75 minutes, 4 modules,
lessons, 96 blocks, interactions, ids, 2 hotspot scenes, 15 exam slots / 45 questions and answer keys.
Only the language changes. Translation rules and glossary: [TRANSLATION-GUIDE.md](TRANSLATION-GUIDE.md).

## What is translated
- Modules m1–m4: narration, on-screen text, scenarios, feedback, knowledge checks, storyboard notes
  (`sb.visual/build/notes`; `sb.search` stays English for the Articulate Content Library).
- Exam (45 questions, same answer positions; the answer-position balancer in `content/exam.js` also skips
  options starting with "Ninguno", the Spanish of "None"), hotspot scenes (labels, why, fix), media alt text and
  captions, course metadata (incl. `certPrefix`, `certStandards`, `passNote`), field verification items,
  certificate wording (**pending the client's legal review**, marked in `content/course.js`).
- All 5 job aids (`jobaids/*.html` → PDFs), 2 pages each like the English. The Table 1 card keeps the official
  English Table 1 equipment names under the Spanish ones so crews can match the printed standard.
- Text baked into the 5 illustrations (dust size, Table 1 row, restricted area, both hotspot scenes).
  HEPA, APF 10 and SHOP VAC stay as printed on US equipment.
- Player UI via `FP.t` (`js/i18n.js`); deliverable labels via `tools/labels.json`.

## Kept as written
OSHA citations (29 CFR 1926.1153, 1910.134 …), character names (Tasha, Ray, Dee, Marco, Jordan, Sal, Wes),
the project name *Riverside Medical Office*, US number format, "Table 1" names in parentheses where useful.

## Videos
2 of 10 swapped to Spanish versions from the same channels, verified with YouTube oEmbed:
`vid_m4_ask_osha` → CPWR "Pregúntele a OSHA" (U9SKCKmtmS8) and `vid_m2_tuckpointing` → Makita Tools USA
(R7Ig2uGkHXU). The other 8 have no Spanish version on their channel and say "(video en inglés)".
Details and poster decisions: `silica-cp-es/dev/videos.txt`.

## Voices (Kokoro-82M, lang `es-419`)
| Character | Voice (lang es-419, Latin-American) | Note |
|---|---|---|
| Tasha (narrator) | `ef_dora` (native) | ≈172 Hz, ≈170 wpm |
| Ray | `em_santa` (native) | slower, weathered |
| Marco | `em_alex` (native) | measured |
| Dee | `af_jessica` speaking Spanish | ≈213 Hz, clearly younger |
| Jordan (safety) | `am_eric` speaking Spanish | ≈154 Hz, distinct from Marco/Ray |
| Sal | `am_onyx` speaking Spanish | lowest (≈86 Hz) |
| Wes | `am_adam` speaking Spanish | brisk |
| Crew narrator | `am_liam` speaking Spanish | rare lines |

Kokoro has three native Spanish voices; four characters use English voices with Spanish phonemes. The audition
pack (`deliverables/silica-cp-es/Silica-CP-ES_Voice-Auditions.zip`, 4 options per character) needs a native
speaker's ear: change `silica-cp-es/voices.json` and rerun `tools/build-audio.py`.

## Checks
- `node silica-cp-es/dev/compare-structure.js` — structure, ids, links, answer keys, citations identical to English.
- `node silica-cp-es/dev/untranslated.js` — only the project name remains identical.
- `COURSE=silica-cp-es node tools/validate.js`, `smoke-test.js`, `exam-test.js pass|fail`.

## For a qualified bilingual reviewer
- Certificate wording and the field-verification sign-off statement (legal review).
- Term choices: *renglón* for a Table 1 row, *cubierta (shroud)*, *aspiradora común (shop vac)*, *martillo neumático*,
  *sierra de empuje (walk-behind saw)*, *taladro sacanúcleos*; checklist column "Falla" (for "Fix").
- Voice casting (above).
