# Persona Competente en Excavaciones y Zanjas — Spanish edition (`excavation-cp-es`)

Spanish edition of **Excavation & Trenching Competent Person** (`excavation-cp/`). Same 360 minutes, 10 modules,
lessons, blocks, interactions, ids, 4 hotspot scenes, 40 exam slots / 120 questions and answer keys. Only the
language changes. Translation rules and glossary: [TRANSLATION-GUIDE.md](TRANSLATION-GUIDE.md).

## What is translated
- Every module (m0–m9): narration, on-screen text, scenarios, feedback, knowledge checks, calculators' labels,
  storyboard notes (`sb.visual/build/notes`; `sb.search` stays English for the Articulate Content Library).
- Exam (120 questions, identical answer positions — checked option by option after the balancer), hotspot scenes
  (labels, why, fix), media alt text and captions, course metadata, field verification items, certificate wording
  (**pending the client's legal review**, marked in `content/course.js` and in the sign-off job aid).
- All 9 job aids (`jobaids/*.html` → PDFs), same page counts as the English.
- Text baked into the diagrams (egress, slopes, benching). The trench-box data plate stays in English (a real US
  equipment tag); the scene generator titles are Spanish.
- Player UI via `FP.t` (`js/i18n.js`); deliverable labels via `tools/labels.json`.

## Kept as written
OSHA citations (e.g. `1926.652(a)`), standard names, character names, *Riverside Medical Office* / *Riverside Avenue*,
slope ratios (¾ : 1, 1 : 1, 1½ : 1), US number format.

## Videos
3 of the 6 YouTube references were swapped to Spanish versions from the same channels, verified with oEmbed:
vid_m0 NAHBTV "Seguridad en Zanjas", vid_m5 and vid_m6 U.S. DOL/OSHA "Excavaciones en la Construcción".
3 stay English (no Spanish version on the same channel: Oregon OSHA, NAHB, NAXSA) and say "(video en inglés)"
(`dev/videos-english.txt`). Failing posters are Spanish branded title cards (`dev/title-cards.js`).

## Voices (Kokoro-82M, lang `es-419` — Latin-American pronunciation, seseo)
| Character | Voice | Speed | ≈wpm | Pitch |
|---|---|---|---|---|
| Tasha (narrator) | `ef_dora` (native) | 0.81 | 163 | 170 Hz |
| Ray | `em_santa` (native) | 0.80 | 148 | 133 Hz |
| Marco | `am_michael` speaking Spanish | 1.08 | 155 | 114 Hz |
| Dee | `af_jessica` speaking Spanish | 0.85 | 166 | 208 Hz |
| Wes | `am_onyx` speaking Spanish | 0.83 | 155 | 86 Hz |
| Nina | `af_kore` speaking Spanish | 1.04 | 160 | 148 Hz |
| Jordan / crew | `em_alex` (native) / `am_liam` | 0.82 / 0.84 | — | — |

Kokoro has three native Spanish voices; Marco was moved off `em_alex` because it sat too close to Ray, who shares
his scenes. The audition pack (`deliverables/excavation-cp-es/Excavation-CP-ES_Voice-Auditions.zip`, 4 options for
each of 6 speakers) should be checked by a native speaker; recast in `excavation-cp-es/voices.json` and rerun
`tools/build-audio.py`. Audition script: `excavation-cp-es/dev/audition-voices.py`.

## Checks
- `node excavation-cp-es/dev/compare-structure.js` — structure, ids, links, answer keys, citations identical to English.
- `node excavation-cp-es/dev/untranslated.js` — no 3+-word text left identical to English (only the project name).
- `COURSE=excavation-cp-es node tools/validate.js`, `smoke-test.js`, `exam-test.js pass|fail`.

## For a qualified bilingual reviewer
- Certificate wording and field-verification sign-off (legal review).
- Regional word choices (written for a general US Latin-American, mostly Mexican-American crew): *banqueta*
  (sidewalk/curb), *troca*, *rentadora* / *la renta*, *tepetate* (hardpan), *triplay*, *pozo de visita* (manhole),
  *cople*, *bailarina* (plate tamper), *deslave*, *escarbar*, *señalero/observador* (spotter), *separadores*
  (spreaders), *orejas de izaje* (lugs), *retiro/retroceso* (setback), *nomás*, *ahorita*.
- m9 adds "LEL" next to the English "LFL"; m8 reads 911 as "nueve once" in narration.
- `exam.js` has its own answer-order balancer copy: its keep-in-order pattern adds `Tipo|Roca estable` so the
  soil-type options keep the English positions.
- Voice casting (above).
