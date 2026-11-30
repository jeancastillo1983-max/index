# Guía de traducción — Persona Competente en Excavaciones y Zanjas (excavation-cp-es)

Spanish edition of `excavation-cp/`. Same 360 minutes, modules, lessons, blocks, interactions, ids,
exam slots and answer keys as the English course. **Only the language changes.**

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
- `cite` values and anything inside `<cite>…</cite>`: keep exactly (e.g. `1926.652(a)(1)`, `1926.651(c)(2)`, `Appendix B`).
  Standard names stay in English (OSHA, ANSI/ASSP Z490.1, "Subpart P" may be written "Subparte P", "Appendix A" → "Apéndice A"
  in running prose, but keep `<cite>` text and `cite` values exactly as written).
- Order of options, items, chapters, nodes, lessons. Count of everything. The `+` prefix that marks a correct exam
  option stays at the very start of the string.
- Light HTML (`<b> <em> <br> <cite> <span class="hl">`) kept in the same places.
- Character names: Tasha, Ray, Dee, Marco, Wes, Nina, Jordan. Project name **Riverside Medical Office** stays as is
  (you may say "el proyecto Riverside").
- Exam options: if the English option starts with a digit or "Subpart", the Spanish one must too (e.g. "5 pies",
  "Subparte P"); if it does not, the Spanish one must not start with a digit either (the answer-position balancer
  depends on it). Answer positions must stay identical — this is checked by a script.

## Voice and register
- US Latin-American Spanish for construction crews (foremen and lead hands). Plain, short sentences. Peer voice.
- **Tasha narrates in first person; address the learner as "tú"** (tienes, revisa, fíjate). Characters talk like
  people on a jobsite, not like a manual. Ray is blunt and old-school; Marco businesslike; Dee young and unsure; Wes (operator) proud and unhurried; Nina (pipe layer) direct and practical.
- Keep blocks short (aim ≤ 60 words per body, like the English). Don't pad.
- No anglicisms where a common jobsite word exists, but use the words crews actually use.

## Glossary (use consistently)
| English | Español |
|---|---|
| competent person / qualified person / registered professional engineer (PE) | persona competente / persona calificada / ingeniero profesional registrado (PE) |
| excavation / trench | excavación / zanja |
| cave-in / collapse / wall failure | derrumbe / colapso / falla de la pared |
| protective system | sistema de protección |
| sloping / benching (bench) | talud (inclinar las paredes) / banqueo, escalonado (banco, escalón) |
| shoring / hydraulic shoring / timber shoring / shores, uprights, wales | apuntalamiento / puntales hidráulicos / apuntalamiento de madera / puntales, largueros verticales, largueros horizontales (wales) |
| shield / trench box / trench shield | escudo / caja de zanja / escudo de zanja (trench box) |
| tabulated data / manufacturer's data | datos tabulados / datos del fabricante |
| soil type A / B / C, stable rock | suelo tipo A / B / C, roca estable |
| cohesive / granular soil, fissured, layered, submerged | suelo cohesivo / granular, fisurado, en capas (estratificado), sumergido |
| unconfined compressive strength (tsf) | resistencia a la compresión no confinada (tsf, toneladas por pie cuadrado) |
| pocket penetrometer, thumb test, ribbon/thread test, dry strength, plasticity, wet shaking | penetrómetro de bolsillo, prueba del pulgar, prueba del listón/hilo, resistencia en seco, plasticidad, prueba de agitación en húmedo |
| previously disturbed soil / fill | suelo previamente removido / relleno |
| vibration | vibración |
| spoil / spoil pile (keep 2 ft back from the edge) | material excavado (spoil) / montón de material excavado (a 2 pies del borde como mínimo) |
| surcharge load | sobrecarga |
| face / wall / lip / edge / bottom of the trench | cara / pared / labio / borde / fondo de la zanja |
| tension crack / sloughing / bulging / heaving / boiling | grieta de tensión / desprendimiento / abombamiento / levantamiento del fondo / ebullición (agua y arena que brotan del fondo) |
| ladder / ramp / stairway / means of egress (within 25 ft) | escalera / rampa / escalera fija / medio de salida (a no más de 25 pies) |
| hazardous atmosphere / oxygen deficient / confined space / air monitoring / gas meter | atmósfera peligrosa / deficiencia de oxígeno / espacio confinado / monitoreo del aire / medidor de gases |
| water accumulation / dewatering / pump | acumulación de agua / desagüe (abatimiento del agua) / bomba |
| utility locate / 811 / one-call / marks / tolerance zone / pothole, daylighting / vacuum excavation | localización de servicios públicos / 811 / centro de llamada única / marcas / zona de tolerancia / sondeo, descubrir la línea / excavación por vacío (hidroexcavación) |
| gas line, water main, sewer main, lateral, storm drain, power line | línea de gas, tubería principal de agua, colector de drenaje (alcantarillado), lateral, drenaje pluvial, línea eléctrica |
| tie-in | conexión (empalme) |
| excavator / bucket / swing / operator / dump truck | excavadora / cucharón / giro / operador / camión de volteo |
| traffic control / flagger / barricade / lane closure | control de tráfico / banderero / barricada / cierre de carril |
| daily inspection / after rain / after every hazard-increasing event | inspección diaria / después de la lluvia / después de cualquier evento que aumente el peligro |
| remove workers / get out | sacar a los trabajadores / salir |
| rescue / emergency plan / call 911 / no one goes in after them | rescate / plan de emergencia / llamar al 911 / nadie entra a sacarlos |
| entrapment / buried | atrapado / sepultado |
| stop work / stop-work authority | parar el trabajo / autoridad para parar el trabajo |
| foreman / superintendent / lead hand / apprentice / safety manager / pipe layer | capataz / superintendente / líder de cuadrilla / aprendiz / gerente de seguridad / tubero (tubera) |
| crew / jobsite / huddle / toolbox talk | cuadrilla / obra / reunión de arranque / charla de seguridad (toolbox talk) |
| near miss | casi accidente |
| job aid / checklist | ayuda de trabajo / lista de verificación |
| knowledge check / exam / test-out | repaso de conocimientos / examen / prueba para saltar la lección |
| field verification | verificación en campo |
| hard hat, hi-vis vest, safety glasses, work boots, gloves | casco, chaleco de alta visibilidad, lentes de seguridad, botas de trabajo, guantes |
| "field check" / "Monday" callouts | "Revisión en campo" / "Para el lunes" |
| myth / field truth | mito / verdad de campo |
| Gut check (reflection) | Pregúntate (reflexión) |

Slope ratios stay as written (¾ : 1, 1 : 1, 1½ : 1; H:V = horizontal:vertical → "horizontal : vertical").
Depth triggers: 5 pies (sistema de protección), 4 pies (medio de salida; prueba de atmósfera), 20 pies (diseño por ingeniero profesional registrado).

## Units and numbers
- Spell units in Spanish: `5 pies`, `20 pies`, `2 pies`, `25 pies`, `18 pulgadas`, `1.5 tsf`, `3,000 libras`. Keep US number format
  (comma thousands, point decimals). Abbreviations where space is tight: `pies`, `pulg.`, `lb`.
- Times: `6:30 a. m.`; minutes `minutos`.
- Keep formulas/variable letters (H, V, depth, width inputs) as they are; explain them in Spanish.

## YouTube videos
English-only videos stay. Add **"(video en inglés)"** to their caption (and to `title` in media.js if shown).

## Check your work
`COURSE=excavation-cp-es node tools/validate.js <modules>` must print no errors.

Also: `node excavation-cp-es/dev/compare-structure.js` (must say IDENTICAL) and `node excavation-cp-es/dev/untranslated.js`.
