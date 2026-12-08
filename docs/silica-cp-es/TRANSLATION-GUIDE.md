# Guía de traducción — Persona Competente en Sílice (silica-cp-es)

Spanish edition of `silica-cp/` (Silica Competent Person). Same 75 minutes, 4 modules, lessons, blocks,
interactions, ids, hotspot scenes, exam slots and answer keys as the English course. **Only the language changes.**
Adapted from the Fall Protection Spanish guide (`docs/fall-protection-cp-es/TRANSLATION-GUIDE.md`).

## What to translate (everything a learner, trainer or reviewer reads)
- Module/lesson `title`, `tagline`, `objectives`, `kicker`, `text`, `body`, `heading`, `caption`, `alt`, `watchFor`,
  `narration`, `question`, option `text`, `fb`, `explain`, `label`, `hint`, `prompt`, `placeholder`, `intro`,
  `front`/`back`, `items` (sequence/checklist), `headers`/`rows`, `title`/`desc` of job aids, scenario node `text`,
  choice `text`/`fb`, end `title`/`text`, `clock.label`/`clock.unit`, clearance `setup.label`, `fixes[].label/text`,
  `explain`, `stats` `value` (only if it contains words)/`label`/`source` description words, `note`, toolbox
  `label`/`text`, commitment `examples`, scorecard `area`, poll option `label`.
- Storyboard notes `sb.visual`, `sb.build`, `sb.notes` → Spanish. **`sb.search` stays English** (Articulate Content
  Library search terms are English).
- `// comments` in code may stay English.

## What NEVER changes
- Keys and ids: `id`, `next`, node keys, `bucket`/`target` ids, `speaker` ids, `scene`, `media`, `src`, `file`, `pdf`,
  `hero`, `tone`, `outcome`, `verdict` ('myth'/'truth'), `variant`, `mode`, `type`, `correct`, `answer`, `tolerance`,
  numbers (`L`, `DD`, `x`, `y`, `pct`, `score`, `time`, `severity`, `minutes`), `skips`, `required`.
- `cite` values and anything inside `<cite>…</cite>`: keep exactly (e.g. `1926.1153(f)(1)`, `29 CFR 1926.1153 Table 1`).
  Standard names stay in English (ANSI/ASSP Z359, OSHA, SHIB 03-24-2004, "Subpart M" may be written "Subparte M"
  in running prose but keep citations as written).
- Order of options, items, chapters, nodes, lessons. Count of everything. The `+` prefix that marks a correct exam
  option stays at the very start of the string.
- Light HTML (`<b> <em> <br> <cite> <span class="hl">`) kept in the same places.
- Character names: Tasha, Ray, Dee, Marco, Jordan, Sal, Wes (the generic narrator "Crew" becomes "Cuadrilla"). Project name **Riverside Medical Office** stays as is
  (you may say "el proyecto Riverside").
- Exam options: if the English option starts with a digit or "Subpart", the Spanish one must too (e.g. "50 µg/m³", "30 días"); if it does not, the Spanish one must not start with a digit either (the answer-position balancer
  depends on it). Answer positions must stay identical — this is checked by a script.

## Voice and register
- US Latin-American Spanish for construction crews (foremen and lead hands). Plain, short sentences. Peer voice.
- **Tasha narrates in first person; address the learner as "tú"** (tienes, revisa, fíjate). Characters talk like
  people on a jobsite, not like a manual. Ray is blunt and old-school; Marco businesslike; Dee young and unsure.
- Keep blocks short (aim ≤ 60 words per body, like the English). Don't pad.
- No anglicisms where a common jobsite word exists, but use the words crews actually use.

## Glossary (use consistently)
| English | Español |
|---|---|
| respirable crystalline silica (RCS) | sílice cristalina respirable |
| silica dust / dust / visible dust | polvo de sílice / polvo / polvo visible |
| silicosis, lung cancer, COPD, kidney disease, TB | silicosis, cáncer de pulmón, EPOC, enfermedad renal, tuberculosis (TB) |
| permissible exposure limit (PEL) / action level (AL) | límite de exposición permisible (PEL) / nivel de acción (AL) |
| 8-hour time-weighted average (TWA) | promedio ponderado en el tiempo de 8 horas (TWA) |
| µg/m³ | µg/m³ (microgramos por metro cúbico) |
| Table 1 / Table 1 row / specified exposure control methods | Tabla 1 / renglón (fila) de la Tabla 1 / métodos de control de exposición especificados |
| alternative exposure control methods / exposure assessment / air monitoring / objective data | métodos alternativos de control / evaluación de la exposición / monitoreo del aire / datos objetivos |
| engineering controls / work practices | controles de ingeniería / prácticas de trabajo |
| wet cutting / water delivery / water to the blade | corte en húmedo / supresión con agua / agua continua a la hoja (al disco) |
| shroud / dust collector / dust extractor | cubierta (shroud) / colector de polvo / extractor de polvo |
| vacuum with HEPA filter / 99% or greater filter efficiency / filter-cleaning mechanism | aspiradora con filtro HEPA / eficiencia de filtro del 99 % o más / mecanismo de limpieza del filtro |
| airflow (cfm) | flujo de aire (cfm, pies cúbicos por minuto) |
| shop vac | aspiradora común (shop vac) |
| handheld power saw, walk-behind saw, stationary masonry saw | sierra eléctrica portátil (handheld power saw), sierra de empuje (walk-behind saw), sierra de mampostería fija (stationary masonry saw) |
| core drill / core rig, rotary hammer, handheld and stand-mounted drill | taladro sacanúcleos (core drill), rotomartillo, taladro manual y montado en base |
| jackhammer / chipping tool | martillo neumático (rompedor) / herramienta de cincelado |
| grinder / tuckpointing / mortar removal | esmeriladora / rejuntado (tuckpointing) / remoción de mortero |
| enclosed cab | cabina cerrada |
| respirator / APF 10 / half-mask / filtering facepiece | respirador / APF 10 (factor de protección asignado) / media cara / respirador de pieza facial filtrante |
| respiratory protection program / fit test / medical evaluation | programa de protección respiratoria / prueba de ajuste / evaluación médica |
| written exposure control plan (ECP) | plan escrito de control de exposición |
| housekeeping / dry sweeping / compressed air / wet methods | limpieza / barrer en seco / aire comprimido / métodos húmedos |
| restricted access / restrict access | acceso restringido / restringir el acceso |
| medical surveillance / 30 or more days a year / PLHCP | vigilancia médica / 30 días o más al año / profesional de la salud autorizado (PLHCP) |
| recordkeeping / records | mantenimiento de registros / registros |
| hazard communication | comunicación de peligros |
| competent person, frequent and regular inspections, prompt corrective measures | persona competente, inspecciones frecuentes y regulares, medidas correctivas inmediatas |
| subcontractor / sub | subcontratista |
| foreman / superintendent / lead hand / apprentice / safety manager | capataz / superintendente / líder de cuadrilla / aprendiz / gerente de seguridad |
| crew / jobsite / huddle / toolbox talk | cuadrilla / obra / reunión de arranque / charla de seguridad |
| slab / control joint / core hole / penetration / adhesive / moisture reading | losa / junta de control / perforación (hueco de núcleo) / penetración / adhesivo / lectura de humedad |
| owner / open clinic / air intake | dueño / la clínica abierta / toma de aire |
| stop work | parar el trabajo |
| job aid / checklist | ayuda de trabajo / lista de verificación |
| knowledge check / exam / test-out | repaso de conocimientos / examen / prueba para saltar la lección |
| field verification | verificación en campo |
| hard hat, hi-vis vest, safety glasses, work boots, gloves | casco, chaleco de alta visibilidad, lentes de seguridad, botas de trabajo, guantes |
| "field check" / "Monday" callouts | "Revisión en campo" / "Para el lunes" |
| myth / field truth | mito / verdad de campo |
| Gut check (reflection) | Pregúntate (reflexión) |

Table 1 equipment/task names: write the Spanish and keep the English name recognizable in parentheses the first
time in a block where it helps the crew match the printed Table 1 (e.g. "sierra de empuje (walk-behind saw)").

## Units and numbers
- Spell units in Spanish: `20 pies`, `14 pies`, `4 horas`, `50 µg/m³`. Keep US number format
  (comma thousands, point decimals). Abbreviations where space is tight: `pies`, `pulg.`, `lb`.
- Times: `6:30 a. m.`; minutes `minutos`.
- Keep formulas/variable letters (L, DD, HS, H, A, SM, FF, RC) as they are; explain them in Spanish.

## YouTube videos
English-only videos stay. Add **"(video en inglés)"** to their caption (and to `title` in media.js if shown).

## Check your work
`COURSE=silica-cp-es node tools/validate.js <modules>` must print no errors.
