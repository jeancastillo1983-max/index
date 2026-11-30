# Guía de traducción — Persona Competente en Aparejos e Izaje (rigging-signal-person-es)

Spanish edition of `rigging-signal-person/` (English: *Rigging Competent Person*). Same 270 minutes (4.5 h),
9 modules + exam, lessons, blocks, interactions (including the course-local `slingcalc`, `hitchselect`, `signals`
in `content/blocks.js`), ids, exam slots and answer keys. **Only the language changes.**
Based on the Fall Protection Spanish guide (`docs/fall-protection-cp-es/TRANSLATION-GUIDE.md` on branch
`claude/course-fall-protection-cp-es`); its rules apply here, summarized below.

## What to translate (everything a learner, trainer or reviewer reads)
`title`, `tagline`, `objectives`, `kicker`, `text`, `body`, `heading`, `caption`, `alt`, `watchFor`, `narration`,
`question`, `stem`, option `text`, `fb`, `explain`, `label`, `hint`, `prompt`, `placeholder`, `intro`, `front`/`back`,
`items`, `headers`/`rows`, job-aid `title`/`desc`, scenario node `text`, choice `text`/`fb`, end `title`/`text`,
`clock.label`/`unit`, `stats` labels, `note`, toolbox `label`/`text`, commitment `examples`, scorecard `area`,
poll option `label`, `slingLabel`, preset `label`, scene hazard `label`/`why`/`fix`, quote/dialogue lines.
Storyboard notes `sb.visual`, `sb.build`, `sb.notes` → Spanish. **`sb.search` stays English.** `// comments` may stay English.

## What NEVER changes
- Keys and ids: `id`, `next`, node keys, `bucket`/`target` ids, `speaker`, `scene`, `media`, `src`, `file`, `pdf`, `hero`,
  `tone`, `outcome`, `verdict`, `variant`, `mode`, `type`, `correct`, `answer`, `tolerance`, `signal`/`signals` ids,
  `hitch`/`kind` ids, every number (`load`, `wll`, `angle`, `legs`, `D`, `d`, `x`, `y`, `score`, `time`, `minutes` …).
- `cite` values and anything inside `<cite>…</cite>`: keep exactly (`1926.251(a)(2)(i)`, `1926.1419(c)`, `ASME B30.9` …).
  OSHA citations (1926.251, 1926.1419–1422, 1926.1408, 1926.1425 …) and ASME names (B30.9 Slings, B30.10 Hooks,
  B30.26 Rigging Hardware) stay in English. "Subpart CC" may be "Subparte CC" in running prose; keep citations as written.
- Order and count of everything (options, items, chapters, nodes, lessons). The `+` prefix of a correct exam option stays
  at the very start of the string.
- Light HTML (`<b> <em> <br> <cite> <span class="hl">`) in the same places.
- Character names: Tasha, Ray, Dee, Marco, Jordan, Bev, Andre, Nico. Project name **Riverside Medical Office** (you may
  say "el proyecto Riverside").
- Exam options: if the English option starts with a digit, the Spanish must too (e.g. "4,700 libras"); if it does not,
  the Spanish must not start with a digit. (The answer-position balancer depends on it; positions are checked by script.)
- Jobsite signs baked into scene art (DANGER) stay English — they are the US jobsite markings; gloss them in text if needed.

## Voice and register
- Clear, plain US Latin-American Spanish for construction crews (foremen and lead hands). Short sentences. Peer voice.
- **Tasha narrates in first person; address the learner as "tú"** (revisa, fíjate, tienes). Characters talk like people on
  a jobsite: Ray blunt and old-school; Marco businesslike; Dee young and unsure; Bev calm and exact; Andre decisive; Nico clipped.
- Keep bodies ≤ 60 words like the English. Don't pad.

## Glossary (use consistently)
| English | Español |
|---|---|
| rigging / rigging equipment / to rig | aparejos / equipo de aparejo / aparejar (armar el aparejo) |
| lift / pick / crane lift | izaje / maniobra (izaje) / izaje con grúa |
| competent person / qualified rigger / qualified signal person | persona competente / aparejador calificado / señalero calificado |
| crane operator / lift director / tag line | operador de grúa / director del izaje / cabo guía (tag line) |
| sling (wire rope, alloy chain, synthetic web, roundsling) | eslinga (de cable de acero, de cadena de aleación, sintética de banda (reata), redonda sintética) |
| shackle (screw pin, bolt-type) / pin | grillete (de perno roscado, de perno con tuerca y chaveta) / perno |
| hook / hook latch (safety latch) / throat opening | gancho / pestillo (seguro) del gancho / abertura de la garganta |
| eyebolt (shouldered / plain shank) | cáncamo (con hombro / de vástago liso) |
| spreader / lifting beam | separador / viga de izaje (balancín) |
| hitch: vertical / choker / basket / bridle | enganche vertical / de ahorque (choker) / de canasta / brida de 2 ramales |
| sling angle (from horizontal) / leg tension | ángulo de eslinga (desde la horizontal) / tensión por ramal |
| rated load / WLL / rated capacity | capacidad nominal (WLL) / carga de trabajo / capacidad nominal |
| identification tag | etiqueta de identificación |
| center of gravity (CG) | centro de gravedad (CG) |
| D/d ratio | relación D/d |
| load chart | tabla de cargas |
| pre-shift / daily inspection | inspección antes de cada turno / inspección diaria |
| remove from service / tag out | retirar de servicio / etiquetar fuera de servicio |
| broken wires, kink, birdcage, crushing, heat damage | alambres rotos, coca (doblez), jaula de pájaro, aplastamiento, daño por calor |
| cut, burn, red core yarns showing | cortadura, quemadura, hilos rojos (de advertencia) visibles |
| stretched link, gouge | eslabón estirado, muesca (raspón profundo) |
| bent shackle, side load | grillete doblado, carga lateral |
| signal person / hand signals / standard method | señalero / señales manuales / método estándar |
| emergency stop / all stop | parada de emergencia / parar todo |
| radio signals / dedicated channel / lost communication | señales por radio / canal dedicado / pérdida de comunicación |
| fall zone / swing radius / counterweight | zona de caída de la carga / radio de giro / contrapeso |
| barricade | barricada (barrera) |
| power lines / minimum clearance / line of demarcation / dedicated spotter | líneas eléctricas / distancia mínima / línea de demarcación / observador dedicado |
| encroachment | invasión (acercamiento) de la distancia mínima |
| boom / jib / outriggers / mats | pluma / plumín (jib) / estabilizadores / tapetes (cama de apoyo) |
| hoist / main hoist / auxiliary hoist (whipline) | izar / malacate principal / malacate auxiliar (whipline) |
| stop work / stop-work authority | detener el trabajo / autoridad para detener el trabajo |
| pre-lift meeting | reunión antes del izaje |
| rooftop unit (RTU) | unidad de techo (RTU) |
| curtain-wall panel | panel de muro cortina |
| rebar bundle | atado de varilla |
| foreman / superintendent / lead hand / apprentice / safety manager / connector (ironworker) | capataz / superintendente / líder de cuadrilla / aprendiz / gerente de seguridad / conector (herrero) |
| crew / jobsite / huddle | cuadrilla / obra / reunión de arranque |
| near miss | casi accidente |
| job aid / checklist | ayuda de trabajo / lista de verificación |
| knowledge check / exam / test-out | repaso de conocimientos / examen / prueba para saltar la lección |
| field verification | verificación en campo |
| hard hat, hi-vis vest, safety glasses, work boots, gloves | casco, chaleco de alta visibilidad, lentes de seguridad, botas de trabajo, guantes |
| "field check" / "Monday" callouts | "Revisión en campo" / "Para el lunes" |
| myth / field truth | mito / verdad de campo |

## Hand-signal names (COURSE.signals in content/blocks.js; use these exact names everywhere)
| id | Español |
|---|---|
| stop | Parar |
| emergency-stop | Parada de emergencia |
| hoist | Izar (subir la carga) |
| lower | Bajar (la carga) |
| raise-boom | Subir la pluma |
| lower-boom | Bajar la pluma |
| swing | Girar |
| extend-boom | Extender la pluma telescópica |
| retract-boom | Retraer la pluma telescópica |
| raise-boom-lower-load | Subir la pluma y bajar la carga |
| lower-boom-raise-load | Bajar la pluma y subir la carga |
| dog-everything | Asegurar todo |
| move-slowly | Mover despacio |
| main-hoist | Usar el malacate principal |
| whipline | Usar el malacate auxiliar (whipline) |
| travel | Desplazar / desplazar la torre |
| travel-both-tracks | Desplazar con orugas, ambas orugas |
| travel-one-track | Desplazar con orugas, una oruga |
| trolley-travel | Desplazar el carro |

## Units and numbers
- Spell units in Spanish: `6,800 libras`, `20 pies`, `14 pies`, `13.8 kV`, `60°`. Keep US number format (comma thousands,
  point decimals). Tight spaces: `lb`, `pies`, `pulg.`.
- Times: `6:30 a. m.`; `minutos`.
- Formula letters (W, V, D, d, CG, WLL) stay; explain them in Spanish.

## YouTube videos
English-only videos stay; add **"(video en inglés)"** to their caption and to the media `title`.

## Checks
- `COURSE=rigging-signal-person-es node tools/validate.js <modules>` — no errors.
- `node rigging-signal-person-es/dev/compare-structure.js` — identical structure, ids, answer keys and citations.
- `node rigging-signal-person-es/dev/untranslated.js` — no 3+-word strings still identical to the English.
