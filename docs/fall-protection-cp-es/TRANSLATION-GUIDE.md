# Guía de traducción — Persona Competente en Protección contra Caídas (fall-protection-cp-es)

Spanish edition of `fall-protection-cp/`. Same 360 minutes, modules, lessons, blocks, interactions, ids,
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
- `cite` values and anything inside `<cite>…</cite>`: keep exactly (e.g. `1926.502(d)(16)`, `ANSI/ASSP Z359.14`).
  Standard names stay in English (ANSI/ASSP Z359, OSHA, SHIB 03-24-2004, "Subpart M" may be written "Subparte M"
  in running prose but keep citations as written).
- Order of options, items, chapters, nodes, lessons. Count of everything. The `+` prefix that marks a correct exam
  option stays at the very start of the string.
- Light HTML (`<b> <em> <br> <cite> <span class="hl">`) kept in the same places.
- Character names: Tasha, Ray, Dee, Marco, Luis, Jordan. Project name **Riverside Medical Office** stays as is
  (you may say "el proyecto Riverside").
- Exam options: if the English option starts with a digit or "Subpart", the Spanish one must too (e.g. "6 pies",
  "Subparte M"); if it does not, the Spanish one must not start with a digit either (the answer-position balancer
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
| competent person / qualified person / authorized person | persona competente / persona calificada / persona autorizada |
| fall protection | protección contra caídas |
| personal fall arrest system (PFAS) | sistema personal de detención de caídas (PFAS) |
| full-body harness | arnés de cuerpo completo |
| lanyard / shock-absorbing (energy-absorbing) lanyard | eslinga / cordón amortiguador (eslinga con amortiguador) |
| self-retracting lifeline (SRL), SRL-LE | línea de vida autorretráctil (SRL), SRL-LE (para borde de avance) |
| horizontal lifeline / vertical lifeline | línea de vida horizontal / línea de vida vertical |
| anchor / anchorage / anchor point | anclaje / punto de anclaje |
| tie off / tied off | amarrarse / amarrado |
| D-ring, snaphook, carabiner, connector | anillo D, gancho de seguridad (mosquetón de gancho), mosquetón, conector |
| guardrail / top rail / midrail / toeboard | barandal (baranda) / riel superior / riel intermedio / rodapié |
| cable rail / perimeter cable | barandal de cable / cable perimetral |
| hole cover / floor hole / wall opening | cubierta de hueco / hueco en el piso / abertura en la pared |
| skylight | tragaluz |
| safety net | red de seguridad |
| leading edge | borde de avance |
| unprotected side or edge | lado o borde desprotegido |
| warning line / controlled access zone / safety monitor | línea de advertencia / zona de acceso controlado / monitor de seguridad |
| low-slope roof / steep roof | techo de poca pendiente / techo de mucha pendiente (empinado) |
| deck / metal deck / slab | losa / lámina de piso (deck metálico) / losa de concreto |
| free fall / deceleration distance / harness stretch / safety margin | caída libre / distancia de desaceleración / estiramiento del arnés / margen de seguridad |
| fall clearance / required clearance | distancia libre de caída / espacio libre requerido |
| swing fall | caída en péndulo (efecto péndulo) |
| suspension trauma / orthostatic intolerance | trauma por suspensión / intolerancia ortostática |
| rescue plan / self-rescue / assisted rescue | plan de rescate / autorrescate / rescate asistido |
| remove from service / tag out | retirar de servicio / etiquetar fuera de servicio |
| inspection / pre-use inspection | inspección / inspección antes de cada uso |
| stop work / stop-work authority | parar el trabajo / autoridad para parar el trabajo |
| foreman / superintendent / lead hand / apprentice / safety manager | capataz / superintendente / líder de cuadrilla (mano líder) / aprendiz / gerente de seguridad |
| crew / jobsite / huddle / toolbox talk | cuadrilla / obra / reunión de arranque / charla de seguridad (toolbox talk) |
| near miss | casi accidente |
| job aid / checklist | ayuda de trabajo / lista de verificación |
| knowledge check / exam / test-out | repaso de conocimientos / examen / prueba para saltar la lección |
| field verification | verificación en campo |
| hard hat, hi-vis vest, safety glasses, work boots, gloves | casco, chaleco de alta visibilidad, lentes de seguridad, botas de trabajo, guantes |
| rebar, crane, rigging, pour, concrete pump hose | varilla, grúa, aparejo (rigging), colado, manguera de la bomba de concreto |
| aerial lift, scaffold, ladder | plataforma elevadora, andamio, escalera |
| "field check" / "Monday" callouts | "Revisión en campo" / "Para el lunes" |
| myth / field truth | mito / verdad de campo |
| Gut check (reflection) | Pregúntate (reflexión) |

## Units and numbers
- Spell units in Spanish: `6 pies`, `42 pulgadas`, `5,000 libras`, `3.5 pies`, `200 libras`. Keep US number format
  (comma thousands, point decimals). Abbreviations where space is tight: `pies`, `pulg.`, `lb`.
- Times: `6:30 a. m.`; minutes `minutos`.
- Keep formulas/variable letters (L, DD, HS, H, A, SM, FF, RC) as they are; explain them in Spanish.

## YouTube videos
English-only videos stay. Add **"(video en inglés)"** to their caption (and to `title` in media.js if shown).

## Check your work
`COURSE=fall-protection-cp-es node tools/validate.js <modules>` must print no errors.
