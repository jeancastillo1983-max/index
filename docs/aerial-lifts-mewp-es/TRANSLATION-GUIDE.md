# Guía de traducción — Plataformas Elevadoras Móviles de Personal (aerial-lifts-mewp-es)

Spanish edition of `aerial-lifts-mewp/`. Same 300 minutes (5 h), modules, lessons, blocks, interactions, ids, hotspot
scenes, 35 exam slots / 105 questions and answer keys. **Only the language changes.**

The general rules (what to translate, what never changes, exam option rules, units, register) are those of the Fall
Protection Spanish edition: `docs/fall-protection-cp-es/TRANSLATION-GUIDE.md` (branch `claude/course-fall-protection-cp-es`).
This file adds the MEWP vocabulary and the decisions specific to this course.

## MEWP glossary (use consistently)
| English | Español |
|---|---|
| MEWP / aerial lift | plataforma elevadora (MEWP) / plataforma elevadora |
| boom lift / articulating boom / telescopic boom | elevador de pluma / brazo articulado / pluma telescópica |
| scissor lift / vertical mast lift | plataforma de tijera / elevador de mástil vertical |
| Group A/B, Type 1/2/3 | Grupo A/B, Tipo 1/2/3 |
| pre-start (pre-use) inspection / function test | inspección previa al uso / prueba de funciones |
| familiarization | familiarización |
| workplace risk assessment | evaluación de riesgos del lugar de trabajo |
| firm and level ground / slope / soft ground | terreno firme y nivelado / pendiente / terreno blando |
| tip-over | volcadura |
| rated (platform) capacity | capacidad de la plataforma (capacidad nominal) |
| entrapment / crush / overhead crush | atrapamiento / aplastamiento / aplastamiento contra algo arriba |
| harness and restraint lanyard tied to the platform anchor | arnés y cordón de restricción amarrado al anclaje de la plataforma |
| catapult effect | efecto catapulta |
| power lines / 10-foot distance | líneas eléctricas / distancia de 10 pies |
| ground controls / emergency lowering / auxiliary power | controles de tierra / descenso de emergencia / energía auxiliar |
| rescue plan | plan de rescate |
| operator / occupant | operador / ocupante |
| competent person / qualified evaluator | persona competente / evaluador calificado |
| practical evaluation / hands-on training | evaluación práctica / capacitación práctica |
| rental fleet technician | técnico de la flota de renta |
| glazing foreman / electrical foreman | capataz de vidrieros / capataz de electricistas |

## Decisions in this course
- OSHA citations (1926.453, 1926.21(b)(2), 1926.416(a), …) and ANSI/SAIA A92.20/.22/.24 names stay exactly as written.
- Units in Spanish words (pies, pulgadas, libras). Wind speed shows "mph" on screen; narration says "millas por hora".
- Module-level `citations` lists and `cite` values stay as in English (checked by `dev/compare-structure.js`).
- Exam: the answer-order rule in `content/exam.js` also recognizes "Grupo"/"Tipo", so slot x04 keeps the English answer positions.
- Machine decal words that are real US markings stay in English in the job aids ("GROUND", "INDOOR ONLY") with the Spanish
  meaning in parentheses. Illustration text (ground control panel, clearance diagram, authorization path) is translated.
- Videos: no Spanish version of any of the 16 videos exists on the same channel (see `aerial-lifts-mewp-es/dev/videos-english.txt`);
  all keep "(video en inglés)". Title-card posters regenerated in Spanish (`dev/make-title-cards.js`).

## Check your work
`COURSE=aerial-lifts-mewp-es node tools/validate.js`, `node aerial-lifts-mewp-es/dev/compare-structure.js` (IDENTICAL),
`node aerial-lifts-mewp-es/dev/untranslated.js`.
