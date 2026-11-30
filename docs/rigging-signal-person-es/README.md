# Persona Competente en Aparejos e Izaje — Spanish edition (`rigging-signal-person-es`)

Spanish edition of **Rigging Competent Person** (`rigging-signal-person/`). Same 270 minutes (4.5 h), 9 modules + exam,
lessons, 199 blocks, interactions (including the course-local sling-angle calculator, hitch selector and hand-signal
drills in `content/blocks.js`), ids, 2 hotspot scenes, 35 exam slots / 105 questions and answer keys. Only the language
changes. Rules and glossary: [TRANSLATION-GUIDE.md](TRANSLATION-GUIDE.md).

## What is translated
- Modules m0–m8: narration, on-screen text, scenarios, feedback, knowledge checks, storyboard notes
  (`sb.search` stays English: the Articulate Content Library is English).
- `content/blocks.js`: the 19 Appendix A hand-signal names and descriptions, calculator/selector/drill UI, storyboard
  and deck describers.
- Exam (105 items, identical answer positions), scenes (labels, why, fix), media alt text and titles, course meta and
  overrides (examFormats, passNote, certStandards, fieldLead …), field verification items, certificate wording
  (**pending the client's legal review**, marked in `content/course.js`).
- 7 job aids (`jobaids/*.html` → PDFs), same page counts as the English.
- Text baked into 12 diagrams (`assets/art/dg-*.svg`, eyebolt), and SVG titles/aria labels of the signal figures and
  scenes. The **DANGER** sign in the lift-zone scene stays English (US jobsite marking).

## Kept as written
OSHA citations (1926.251, 1926.1419–1422, 1926.1408, 1926.1425 …), ASME names (B30.9, B30.10, B30.26), character
names, *Riverside Medical Office*, US number format (6,800 libras; 13.8 kV).

## Videos
2 of 12 swapped to Spanish versions from the same channel (USDepartmentofLabor, verified with YouTube oEmbed):
`vid_m0` → GR7nRnm-X8w, `vid_m6_powerline` → Wwk0rgBzOPI. 10 stay English (Crosby, Lift-All, Sims Crane and two
OSHA recreations have no Spanish version): titles say "(video en inglés)". List: `rigging-signal-person-es/dev/videos-english.txt`.

## Voices (Kokoro-82M, lang `es-419`: Latin-American pronunciation, "s" for c/z)
| Character | Voice | |
|---|---|---|
| Tasha (narrator) | `ef_dora` (native) | warm, clearest voice |
| Ray | `em_santa` (native) | deeper, slower |
| Marco | `em_alex` (native) | measured |
| Bev | `af_sarah` speaking Spanish | calm, exact |
| Andre | `am_onyx` speaking Spanish | deep, decisive |
| Nico | `am_echo` speaking Spanish | clipped |
| Dee | `af_jessica` speaking Spanish | young, higher |
| Jordan / Crew | `am_michael` / `am_liam` speaking Spanish | rare lines |

Kokoro has only three native Spanish voices. The audition pack
(`deliverables/rigging-signal-person-es/Rigging-SignalPerson-ES_Voice-Auditions.zip`, 4 options per character) needs a
native speaker's ear; change `rigging-signal-person-es/voices.json` and rerun `tools/build-audio.py`.

## Checks
`node rigging-signal-person-es/dev/compare-structure.js` · `node rigging-signal-person-es/dev/untranslated.js` ·
`COURSE=rigging-signal-person-es node tools/validate.js`, `smoke-test.js`, `exam-test.js pass|fail`.

## For a qualified bilingual reviewer
Certificate wording (legal), field verification items, signal descriptions vs Appendix A, regional terms (polines /
calzas for dunnage, aterrizar vs conectar a tierra, coca, jaula de pájaro, chueca, nomás), "PC" abbreviation in the crew
qualification record, voice casting.
