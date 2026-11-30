# Guía de traducción — Persona Competente en Escaleras de Mano y Escaleras Fijas (ladders-stairways-es)

Spanish edition of `ladders-stairways/`. Same 75 minutes, modules, lessons, blocks, interactions, ids, exam slots
and answer keys as the English course. **Only the language changes.** Same rules as the Fall Protection Spanish
edition (`docs/fall-protection-cp-es/TRANSLATION-GUIDE.md`); the ladder-specific glossary is below.

## What to translate (everything a learner, trainer or reviewer reads)
- Module/lesson `title`, `tagline`, `objectives`, `kicker`, `text`, `body`, `heading`, `caption`, `alt`, `watchFor`,
  `narration`, `question`, option `text`, `fb`, `explain`, `label`, `hint`, `prompt`, `placeholder`, `intro`,
  `front`/`back`, `items`, `headers`/`rows`, job aid `title`/`desc`, scenario node `text`, choice `text`/`fb`,
  end `title`/`text`, clock labels/units, calculator labels, `stats` words, `note`, toolbox `label`/`text`,
  commitment `examples`, scorecard `area`, poll option `label`; scene `title`, `alt`, hazard/decoy `label`, `why`, `fix`;
  media `alt`, `title`, `why`, `caption`.
- Storyboard notes `sb.visual`, `sb.build`, `sb.notes` → Spanish. **`sb.search` stays English.**
- Job aids: every visible string; `<html lang="es">`; same layout and page count as the English PDF.

## What NEVER changes
- Keys and ids (`id`, `next`, node keys, `bucket`/`target`, `speaker`, `scene`, `media`, `src`, `file`, `pdf`, `hero`,
  `tone`, `outcome`, `verdict`, `variant`, `mode`, `type`, `correct`, `answer`, `tolerance`), numbers, `skips`, `required`.
- `cite` values and anything inside `<cite>…</cite>` (e.g. `1926.1053(b)(1)`, `1926.1052(c)(1)`, `ANSI A14.2`).
- Order and count of options, items, chapters, nodes, lessons. The `+` prefix of a correct exam option.
- Light HTML in the same places. Character names (Tasha, Ray, Dee, Marco, Nate, Rosa, Jordan); project name.
- Exam options: the answer-position balancer skips questions whose options all start with a digit or "Type".
  The Spanish options must give the same result (a "Tipo IA" option list must be treated like "Type IA";
  the Spanish `exam.js` balancer accepts `Tipo`). Answer positions are checked by `dev/compare-structure.js`.

## Voice and register
US Latin-American Spanish for construction crews. Plain, short sentences. Tasha narrates in first person and
addresses the learner as **tú**. Ray blunt and old-school; Marco businesslike; Dee young and unsure; Nate quick and
friendly; Rosa direct. Aim ≤ 60 words per block body.

## Glossary (use consistently)
| English | Español |
|---|---|
| ladder (portable) | escalera de mano / escalera portátil |
| extension ladder | escalera de extensión |
| stepladder | escalera de tijera |
| fixed ladder | escalera de gato (escalera vertical fija) |
| stairway / stairs | escalera fija (in running text "la escalera" when clear); Stair 2 → Escalera 2 |
| job-made ladder / double-cleated ladder | escalera hecha en obra / escalera de doble listón |
| single-rail ladder | escalera de un solo larguero |
| rung / step / cleat | peldaño / peldaño (escalón) / listón |
| side rail | larguero |
| top cap / top step | tapa superior / último peldaño |
| spreader (brace) / rear cross-bracing | separador / travesaños de atrás |
| feet / shoes / pads | zapatas / almohadillas |
| rung lock (dog) / rope and pulley / guide brackets | seguro de peldaño (uña) / cuerda y polea / guías |
| duty rating / Type IAA, IA, I, II, III | clasificación de carga / Tipo IAA, IA, I, II, III |
| special / extra heavy / heavy / medium / light duty | servicio especial / extra pesado / pesado / mediano / ligero |
| working length | largo de trabajo |
| 1:4 rule (1 out for every 4 up) | regla 1:4 (1 hacia afuera por cada 4 hacia arriba) |
| 3 ft above the landing | 3 pies por encima del descanso |
| grab rail / grab device | agarradera |
| tie off / secure / foot the ladder | amarrar / asegurar / sostener la escalera abajo |
| three points of contact | tres puntos de contacto |
| face the ladder | de frente a la escalera |
| overreach / belt buckle between the rails | estirarse de más / la hebilla entre los largueros |
| nonconductive / fiberglass / energized, live | no conductora / fibra de vidrio / energizado |
| blooming (fiberglass) | fibras expuestas ("florecimiento") |
| "Do Not Use" tag / tag out / withdraw from service | etiqueta "NO USAR" / etiquetar fuera de servicio / retirar de servicio |
| landing | descanso |
| handrail / stair rail / guardrail | pasamanos / baranda de escalera / barandal |
| top rail / midrail / balusters / screen | riel superior / riel intermedio / balaustres / malla |
| nosing / nosing line | nariz del escalón / línea de las narices |
| riser / tread / flight | peralte (contrahuella) / huella (escalón) / tramo |
| pan stairs / skeleton stairs / spiral stairs | escalera de bandejas / escalera de esqueleto / escalera de caracol |
| fill the pans to the top edge | rellenar las bandejas hasta el borde |
| door swing | el abanico (giro) de la puerta |
| ramp / runway / sloped embankment / personnel hoist | rampa / pasarela / talud / montacargas de personal |
| point of access / break in elevation | punto de acceso / desnivel (cambio de nivel) |
| roof hatch | escotilla del techo |
| ladder safety device / cage / well | dispositivo de seguridad para escalera / jaula / pozo |
| mezzanine | mezanine |
| competent person | persona competente |
| drywall / studs / drywall crew | tablaroca / postes (metálicos) / cuadrilla de tablaroca |
| panel (electrical) | tablero |
| gang box / ladder rack | caja de herramientas / rack de escaleras |
| hand line / bucket on a rope | soga / cubeta con cuerda |
| tool belt | cinturón de herramientas |
| training record / retraining | registro de capacitación / volver a capacitar |
| walk (inspection walk) / corrective action log | recorrido / bitácora de acciones correctivas |
| stairway audit / audit checklist | auditoría de la escalera fija / lista de auditoría |
| access plan / access-plan card | plan de acceso / tarjeta del plan de acceso |
| approve / send it back / stop the work | aprobar / regresarla / parar el trabajo |
| inspection and tag-out log / tag no. | bitácora de inspección y etiquetado / no. de etiqueta |
| field verification sign-off / designation / employer designation | firma de verificación en campo / designación / designación del empleador |
| prompt corrective measures (1926.32(f)) | medidas correctivas inmediatas |
| Observed / Pass / Redo | Observado / Pasa / Repetir |
| foreman / superintendent / apprentice / journeyman | capataz / superintendente / aprendiz / oficial |
| "field check" / "Monday" callouts | "Revisión en campo" / "Para el lunes" |
| job aid / knowledge check | ayuda de trabajo / repaso de conocimientos |

## Units and numbers
Spell units in Spanish: `19 pulgadas`, `3 pies`, `300 libras`; where tight `pies`, `pulg.`, `lb`. US number format.
Times `6:30 a. m.`. Ratios stay `1:4`.

## YouTube videos
English-only videos stay, with **"(video en inglés)"** in the title/caption, unless a verified Spanish version
from the same credible channel exists (verify with the YouTube oEmbed endpoint).

## Check your work
`COURSE=ladders-stairways-es node tools/validate.js <modules>` must print no errors; then the two `dev/` checkers.
