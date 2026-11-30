# Persona Competente en Escaleras de Mano y Escaleras Fijas — Spanish edition (`ladders-stairways-es`)

Spanish edition of **Ladders & Stairways Competent Person** (`ladders-stairways/`). The learner is the competent
person; online exam, then field verification before the employer designates them. Same 75 minutes, 4 modules + exam, lessons,
blocks, interactions, ids, hotspot scenes (`stair`, `ladders`), exam slots / question pools and answer keys.
Only the language changes. Translation rules and glossary: [TRANSLATION-GUIDE.md](TRANSLATION-GUIDE.md).

## What is translated
- Every module (m1–m4): narration, on-screen text, scenarios, feedback, knowledge checks, storyboard notes
  (`sb.visual/build/notes`; `sb.search` stays English because the Articulate Content Library is English).
- Exam (same slots, same answer positions), hotspot scenes (labels, why, fix), media alt text and captions,
  course metadata, home facts, field verification items, certificate wording (**pending the client's legal
  review**, marked in `content/course.js`).
- All 5 job aids (`jobaids/*.html` → PDFs), same page counts as the English (1 / 2 / 2 / 2 / 2):
  access-plan card (*Tarjeta del plan de acceso*), CP ladder inspection checklist + inspection and tag-out log,
  stairway audit checklist, 10-minute crew training + crew training record, and the field verification sign-off
  with employer designation (*Firma de verificación en campo*). The training record and the sign-off are compliance
  forms: **client legal review required**, marked in the HTML. The defect tag reads **NO USAR**.
  "Type I or better" is marked as Upchurch company policy (client to confirm), as in the English.
- Text baked into illustrations and video title cards.
- Player UI via `FP.t` (`js/i18n.js`); deliverable labels via `tools/labels.json`.

## Kept as written
OSHA citations (e.g. `1926.1053(b)(1)`), ANSI A14 / ASSP names, ANSI duty types (IAA, IA, I, II, III),
character names, the project name *Riverside Medical Office*, US number format and US units
(pies, pulgadas, libras).

## Videos
All 5 YouTube references stay English: no Spanish version of these videos exists on the same channels
(U.S. Department of Labor/OSHA, American Ladder Institute, CPWR publish their Spanish ladder material in print only).
Titles and captions say "(video en inglés)". The three branded title cards (posters that failed the PPE rule)
were regenerated in Spanish (`ladders-stairways-es/dev/title-cards.js`).

## Voices (Kokoro-82M, lang `es-419`)
Kokoro-82M with `"lang": "es-419"` (espeak-ng Latin-American Spanish phonemes: seseo, matching the US Latin-American
text; plain `es` gives Castilian ceceo). 138 clips, 24.7 min, ≈158 wpm.

| Character | Voice | Why |
|---|---|---|
| Tasha (narrator) | `ef_dora` (native Spanish) | Clearest voice; carries almost all narration |
| Ray | `em_santa` (native) | Deeper, slower, weathered |
| Marco | `em_alex` (native) | Measured, businesslike |
| Dee | `af_jessica` speaking Spanish | Higher, younger; clearly distinct from Tasha |
| Nate | `am_michael` speaking Spanish | Friendly, a little quicker |
| Rosa | `af_sarah` speaking Spanish | Direct, steady |

Kokoro has only three native Spanish voices, so three characters use English voices with Spanish phonemes.
The audition pack (`deliverables/ladders-stairways-es/Ladders-Stairways-ES_Voice-Auditions.zip`) has 4 options per
character; a native speaker should listen and confirm (edit `voices.json`, rerun the build).
Build: `COURSE=ladders-stairways-es ~/.cache/fpcp-tts/venv/bin/python ladders-stairways-es/dev/build-audio-es.py`
(wraps `tools/build-audio.py` and rewrites written forms for speech only: 1:4 → "1 a 4", 6:30 a. m. → "seis y media
de la mañana", Tipo IA → "Tipo uno A", MEP, CPWR, pulg., lb). Auditions: `dev/audition-voices.py`.

## Checks
- `node ladders-stairways-es/dev/compare-structure.js` — structure, ids, links, answer keys and citations
  identical to the English course.
- `node ladders-stairways-es/dev/untranslated.js` — no 3+-word text left identical to the English.
- `COURSE=ladders-stairways-es node tools/validate.js`, `smoke-test.js`, `exam-test.js pass|fail`.

## For a qualified bilingual reviewer
- Certificate wording (legal review), the field verification sign-off and employer designation text
  (1926.32(f)), field verification items, and the 1926.1060 crew training record.
- Regional word choices: written for a general US Latin-American crew (e.g. *tablaroca*, *escalera de gato*,
  *peralte*, *agarradera*). "Escalera fija" is used for stairways (as in the course title); fixed ladders are
  *escaleras de gato* to keep the two apart.
- Voice casting.
