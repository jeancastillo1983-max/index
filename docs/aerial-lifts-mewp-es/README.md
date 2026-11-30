# Plataformas Elevadoras Móviles de Personal (MEWP) — Spanish edition (`aerial-lifts-mewp-es`)

Spanish edition of **Aerial Lifts & MEWPs: Operator and Occupant Safety** (`aerial-lifts-mewp/`). Same 300 minutes
(5 h), orientation + 9 modules + final exam, lessons, 220 blocks, interactions, ids, 4 hotspot scenes, 35 exam slots /
105 questions and answer keys. Only the language changes. Rules and glossary: [TRANSLATION-GUIDE.md](TRANSLATION-GUIDE.md).
`meta.lang: 'es'`, `meta.filePrefix: 'MEWP-ES'`, course id `MEWP-ES-2026`.

## What is translated
- Every module (m0–m9): narration, on-screen text, scenarios, feedback, knowledge checks, storyboard notes
  (`sb.visual/build/notes`; `sb.search` stays English for the Articulate Content Library).
- Exam (105 questions, same answer positions), hotspot scenes (labels, why, fix), media alt text, captions and credits,
  course metadata, field verification (practical evaluation) items and page, certificate wording and the hands-on
  evaluation requirement — **pending the client's legal review** (marked `PENDIENTE` in `content/course.js`).
- All 5 job aids (`jobaids/*.html` → PDFs, same page counts as the English), including the operator practical evaluation
  and familiarization record.
- Text baked into illustrations: ground control panel, power-line clearance diagram, platform anchor label, authorization
  path, inspection decal; the four hero crops made from them were re-rendered.
- Player UI via `FP.t` (`js/i18n.js`); deliverable labels via `tools/labels.json`.

## Videos
All 16 YouTube videos stay English: no Spanish version of the same video exists on the same channels (WorkSafe Victoria,
IPAF, JLG, Haulotte, WorkSafeBC, Genie, Manlift, Quick Reach, Drilling Contractor). Titles and captions say
"(video en inglés)"; the 12 branded title-card posters were regenerated in Spanish. Notes: `aerial-lifts-mewp-es/dev/videos-english.txt`.

## Voices (Kokoro-82M, `"lang": "es-419"` — Latin-American pronunciation, "s" not "θ")
| Character | Voice | Note |
|---|---|---|
| Tasha (narrator) | `ef_dora` (native) | ≈168 wpm |
| Ray | `em_santa` (native) | deeper, slower ≈152 wpm |
| Marco | `em_alex` (native) | measured ≈167 wpm |
| Dee | `af_jessica` speaking Spanish | highest pitch, young |
| Jordan (safety) | `am_eric` speaking Spanish | |
| Nina | `af_sarah` speaking Spanish | brisk |
| Vic | `am_onyx` speaking Spanish | deepest, deliberate |
| Owen | `am_echo` speaking Spanish | friendly |
| Crew narrator | `am_liam` speaking Spanish | rare lines |

Kokoro has only three native Spanish voices, so six characters use English voices with Spanish phonemes. A native speaker
should listen to `deliverables/aerial-lifts-mewp-es/MEWP-ES_Voice-Auditions.zip` (4 options per character) and confirm;
change `aerial-lifts-mewp-es/voices.json` and rerun `tools/build-audio.py`.

## Checks
- `node aerial-lifts-mewp-es/dev/compare-structure.js` — structure, ids, links, answer keys and citations identical to English.
- `node aerial-lifts-mewp-es/dev/untranslated.js` — only internal avatar notes, the project name and a build label remain.
- Preview: https://claude.ai/artifact/76yHsiTdx2L5Srv61mroqb
- `COURSE=aerial-lifts-mewp-es node tools/validate.js`, `smoke-test.js`, `exam-test.js pass|fail`.

## For a qualified bilingual reviewer
- Certificate wording and practical-evaluation requirement (legal review); field verification items; the practical
  evaluation form.
- Technical terms on the ground control panel illustration (e.g. SALE/ENTRA for telescope out/in, I/D for swing).
- Voice casting (above).
