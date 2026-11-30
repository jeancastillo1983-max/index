# Persona Competente en Protección contra Caídas — Spanish edition (`fall-protection-cp-es`)

Spanish edition of **Fall Protection Competent Person** (`fall-protection-cp/`). Same 360 minutes, 10 modules,
lessons, blocks, interactions, ids, hotspot scenes, 40 exam slots / 120 questions and answer keys. Only the
language changes. Translation rules and glossary: [TRANSLATION-GUIDE.md](TRANSLATION-GUIDE.md).

## What is translated
- Every module (m0–m9): narration, on-screen text, scenarios, feedback, knowledge checks, storyboard notes
  (`sb.visual/build/notes`; `sb.search` stays English because the Articulate Content Library is English).
- Exam (120 questions, same answer positions), hotspot scenes (labels, why, fix), media alt text and captions,
  course metadata, field verification items, certificate wording (**pending the client's legal review**,
  marked in `content/course.js`).
- All 10 job aids (`jobaids/*.html` → PDFs), same page counts as the English.
- Text baked into four illustrations (mezzanine fall, guardrail diagram, Dee's clearance, building sign).
  Scene signage **HOLE / COVER** stays in English: those are the US jobsite markings (1926.502(i)(4)); the
  text glosses them as HUECO / CUBIERTA.
- Player UI (buttons, exam screens, certificate, captions bar, outline rail) via `FP.t` (`js/i18n.js`).
- Deliverable labels (storyboard, decks, audio README, audition README) via `tools/labels.json`.

## Kept as written
OSHA citations (e.g. `1926.502(d)(16)`), standard names (ANSI/ASSP Z359, A10.32), character names,
the project name *Riverside Medical Office*, US number format (5,000 libras; 3.5 pies).

## Videos
14 of the 22 YouTube references were swapped to Spanish-language versions from the same credible channels
(US Department of Labor/OSHA, Oregon OSHA, CPWR), each verified with YouTube oEmbed. 8 stay English
(no Spanish version on the same channel): their titles and captions say "(video en inglés)".
Posters that failed the PPE rule were replaced by Spanish branded title cards. See `content/media.js`.

## Voices (Kokoro-82M, lang `es-419` — Latin-American seseo; plain `es` is Castilian)
| Character | Voice | Why |
|---|---|---|
| Tasha (narrator) | `ef_dora` (native Spanish, es-419) | Strongest, clearest voice; ≈170 wpm |
| Ray | `em_santa` (native) | Deeper, slower (≈141 wpm), weathered |
| Marco | `em_alex` (native) | Measured, businesslike (≈172 wpm) |
| Dee | `af_jessica` speaking Spanish | Highest pitch (≈212 Hz vs Tasha 171 Hz): clearly distinct young voice |
| Luis | `am_puck` speaking Spanish | Lowest, quiet and reflective (≈110 Hz, ≈143 wpm) |
| Crew narrator | `am_liam` speaking Spanish | Rare lines |

Kokoro has only three native Spanish voices, so two characters use English voices with Spanish phonemes.
The audition pack (`deliverables/fall-protection-cp-es/FallProtection-CP-ES_Voice-Auditions.zip`) has 4 options
per character; a native speaker should listen and confirm (change `fall-protection-cp-es/voices.json`, rerun
`tools/build-audio.py`). Audition script: `fall-protection-cp-es/dev/audition-voices.py`.

## Checks
- `node fall-protection-cp-es/dev/compare-structure.js` — structure, ids, links, answer keys and citations
  identical to the English course.
- `node fall-protection-cp-es/dev/untranslated.js` — no 3+-word text left identical to the English.
- `COURSE=fall-protection-cp-es node tools/validate.js`, `smoke-test.js`, `exam-test.js pass|fail`.

## For a qualified bilingual reviewer
- Certificate wording (legal review), field verification items, the 1926.503 training record job aid.
- Regional word choices: written for a general US Latin-American crew (e.g. *tablaroca*, *triplay*, *cimbra*);
  Ray keeps a colloquial voice ("mija").
- Voice casting (above).
