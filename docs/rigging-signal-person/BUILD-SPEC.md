# Rigging & Signal Person — Build Spec (course contract)

Course folder `rigging-signal-person/` · branch `claude/course-rigging-signal-person` · `meta.filePrefix` `Rigging-SignalPerson`.
Follows the reference contract in `docs/BUILD-SPEC.md` (§2–§5 block schema, §8 art style, §9 media, §10 design) and
`docs/NEW-COURSE-PLAYBOOK.md`. Everything below is specific to this course. Run every tool with `COURSE=rigging-signal-person`.

---------------------------------------------------------------------------------------------------
## 1. Purpose, audience, time
- **Audience:** crew members and foremen who rig loads and signal cranes on Upchurch projects.
- **Total:** 270 min = 250 min of modules + 20 min final exam. Self-paced HTML5 / SCORM 1.2.
- **This is the knowledge component only.** Qualification also needs: (a) for a **signal person**, a practical test and
  documentation by a **qualified evaluator** (third party, Option 1, or the employer's own, Option 2) under 29 CFR 1926.1428;
  (b) for a **qualified rigger**, the employer's determination that the person meets the qualified-person criteria for the
  rigging being done, shown by demonstrated ability (1926.1401). Both go on `jobaids/field-evaluation-form.html`
  (meta.fieldVerification, 8 items). Certificate wording: `COURSE.meta.certificate` (verbatim).

## 2. Objectives (course level)
1. Name who does what on a pick (operator, qualified rigger, signal person, lift director, qualified evaluator) and use the stop.
2. Estimate load weight and center of gravity; calculate sling tension at 60°, 45° and 30° and explain why low angles are dangerous.
3. Select a sling, hitch and hardware whose rated load for that hitch and angle exceeds the load (choker and basket reductions, D/d).
4. Inspect slings, shackles and hooks before each shift and remove damaged or untagged gear from service.
5. Give and read the standard hand signals (Appendix A), run voice/radio signals, and know when a signal person is required.
6. Control the lift zone: power-line clearance (20 ft up to 350 kV; Table A beyond), swing-radius barricades, fall zone, tag lines.
7. Plan and run a lift: pre-lift meeting, trial lift, one signal person at a time, stop when communication is lost.

## 3. Modules (250 min) — ids, minutes, key activities
| id | title | min | lessons (min) | must-have activities |
|---|---|---|---|---|
| m0 | Start here: every pick, every time | 10 | l1 5, l2 5 | course map, characters (charintro incl. bev, andre, nico), how qualification works (knowledge + practical), poll, gut check |
| m1 | Who does what on a pick | 20 | l1 7, l2 7, l3 6 | decide-first opener; roles sort (operator / qualified rigger / signal person / lift director / qualified evaluator / competent person); Bev's authority to stop (quote, dialogue); myth/field-truth cards; KC 3–5 |
| m2 | Know the load: weight, center of gravity, sling angles | 35 | l1 10, l2 10, l3 15 | decide-first ("which sling sees more tension"); weight estimating table + numeric practice; CG labeled diagram + sequence; **`slingcalc`** sling-angle/tension calculator with live diagram (60/45/30 → 1.155/1.414/2.0); test-out; monday: sling angle card; KC |
| m3 | Slings, hitches and hardware | 30 | l1 10, l2 10, l3 10 | tabs: wire rope / chain / synthetic; **`hitchselect`** hitch-and-capacity selector (vertical, choker, basket, bridle; D/d); hardware: shackle orientation, eyebolts (shoulder, in-plane), swivel hoist rings; match-to-diagram; KC |
| m4 | Inspect it or tag it out | 35 | l1 10, l2 15, l3 10 | decide-first; illustrated **inspection sort** (in service / remove — slings, shackles, hooks; eq-*.svg art); checkreview (inspection log errors); process (frequent vs periodic); monday: rigging inspection checklist; KC |
| m5 | Signals: one clear voice to the operator | 35 | l1 10, l2 15, l3 10 | decide-first (when is a signal person required); **`signals`** identify mode + perform mode (illustrated figures for every Appendix A signal); radio/voice protocol (sequence: function, direction, distance/speed, stop); signal mix-up scenario; monday: hand-signal chart; KC |
| m6 | Control the lift zone | 35 | l1 12, l2 12, l3 11 | power lines (20 ft / Table A, encroachment prevention, dedicated spotter) with table + scenario; swing radius barricades; fall zone & keeping clear of the load; tag lines; **hotspot** `liftzone` (rank); branching "Just swing it over them" (Ray); KC |
| m7 | Plan the lift, run the lift | 30 | l1 10, l2 10, l3 10 | lift-planning branching scenario (RTU pick, with clock); pre-lift meeting sequence; signal person qualification (Option 1/2, documentation, retraining) + practical evaluation; personnel hoisting awareness (1926.1431) cards; monday: pre-lift checklist + signal person practical evaluation form; KC |
| m8 | Capstone: lift day at Riverside | 20 | l1 20 | scored capstone scenario (10 decisions, debrief by area), hotspot `roofset`, commitment card; kc: false |
| exam | Final assessment | 20 | — | 35 slots × pool 3, 7 critical |

Every module 1–7 has a `kc` with 3–5 questions; m0 and m8 have none. Module `jobAids` link the job aids below.

## 4. Course-local block types (content/blocks.js)
Registered with `FP.register` in the browser and described in `COURSE.blockTypes[type] = { label, required:[…], interactive:true,
storyboard(b) → {on:[], logic:[]}, deck(b) → [{title, bullets, notes}] }` so validate, storyboard and decks handle them.
- `slingcalc` — `{ id, title, intro, load (lb), legs (2|3|4, default 2), angle (deg from horizontal, start), wll (rated load per leg, vertical, lb),
  slingLabel?, predict?:{ angle, legs, load } (learner enters tension per leg first, ±3 % tolerance), presets?:[{label, angle}], explain, cite }`.
  Live SVG: hook, legs at θ, load; slider 15°–90°; readout = load angle factor 1/sin θ (3 decimals), tension per leg = (W / n_eff) × factor,
  horizontal component; turns red when tension > wll or θ < 30°. 3- and 4-leg bridles: `carryLegs` (default 2) — "rate as if only two legs carry it".
  Completes after the prediction is checked (or the learner has tried all presets).
- `hitchselect` — `{ id, title, intro, sling:{ kind:'wire'|'chain'|'web'|'round', vertical (lb), label }, tasks:[{ prompt, load (lb), angle?, D?, d?,
  best:'vertical'|'choker'|'basket'|'basket-angle'|'bridle', ok?:[…], fb }], explain, cite }`. Learner picks a hitch per task; the panel shows
  the hitch diagram and the math (choker = 0.75 wire / 0.80 chain & synthetic at choke angle ≥ 120°; basket vertical legs = 2 × vertical;
  basket/bridle at angle = 2 × vertical × sin θ; optional D/d efficiency for wire rope); green when capacity ≥ load. Completes after all tasks.
- `signals` — `{ id, title, intro, mode:'identify'|'perform', rounds:[{ signal:'<id>' | signals:['move-slowly','hoist'], prompt?, options?:[ids] }], explain? }`.
  Signal library `COURSE.signals` (in blocks.js): `{ id: { name, how, art:'assets/art/sig-<id>.svg', note? } }` for every Appendix A signal.
  identify: figure → pick the name (4 options). perform: situation (e.g. "Bring it up, slowly") → tap the figure(s) in order. Feedback quotes `how`.

## 5. Exam (content/exam.js)
`COURSE.setExam({ rules:{ pass:0.8, attempts:3, criticalRequired:true, count:35 }, blueprint:{ count:35, critical:7, pool:3,
areas:{ m1:3, m2:6, m3:4, m4:5, m5:7, m6:6, m7:4 } }, slots:[…] })`. ≥70 % scenario stems (Riverside, characters).
Critical slots (7): m2 sling angle effect (lower angle → higher tension) · m4 removal criteria (damaged/untagged sling out of service) ·
m5 emergency stop signal (anyone, obey) · m5 signal person required when the point of operation/load is out of the operator's view ·
m6 fall zone (never under a suspended load) · m6 power-line clearance (20 ft up to 350 kV unless Table A/utility) · m7 stop when communication is lost.
Formats: mc, multi, numeric (sling tension), sequence (pre-lift / radio protocol), hotspot (`liftzone`).

## 6. Story world
Riverside Medical Office (shared world, docs/BUILD-SPEC.md §6) — now in the steel-topping-out and enclosure phase. 90-ton hydraulic
mobile crane on the east lot; River Road runs along the north side with a **13.8 kV distribution line** about 30 ft from the
property line. Picks: roof steel and mechanical screen dunnage (W12×26 beams, 30 ft), a **6,800 lb rooftop unit** (RTU) with a
spreader bar and four lifting lugs, **unitized curtain-wall panels** (about 1,100 lb each, lifting clips, landed at each floor),
**rebar bundles** (#5 bars, double-wrap choker). 6:45 a.m. pre-lift meeting at the crane.
Characters: **Tasha** narrates (lead hand, qualified rigger; "I"). **Ray** foreman, 28 years — thread: "Just swing it over them, it's
up for a second" (M1 hint → M6 branching → M8 he calls the stop himself). **Dee** apprentice on tag lines, learning to rig.
**Marco** superintendent (schedule). **Jordan** (`safety`) safety manager, runs practical evaluations. New: **Bev** (`bev`) crane
operator, 24 years in the seat — calm, exact, will not move the hook on a signal she can't trust; stops for anyone's stop.
**Andre** (`andre`) qualified signal person (Option 1 third-party card). **Nico** (`nico`) ironworker connector at the top of the frame.
Signal mix-up thread: M5/M7 — Ray and Andre both signal the same lift; Bev stops. Tone: peer voice, decide first, ≤60 words per
body, citations as `<cite>` receipts in feedback, every risk paired with a doable action, "field-check" and "monday" callouts, no gore.

## 7. Verified facts (with citations) — see §7 below, filled from docs/rigging-signal-person/facts-*.md
(Builders: use only numbers listed in §7. If you need a number that is not there, verify it in the eCFR/manufacturer source first and add it.)

## 8. Scenes (content/scenes.js) and art (assets/art/)
Style: docs/BUILD-SPEC.md §8 (flat, three-quarter, palette, 2–3 px #22303C strokes). PPE on every figure (hard hat, hi-vis, glasses,
boots, gloves when handling) except the specific hazard taught. Scenes 1600×900; equipment 400×300; signal figures 400×400.
- Scene `liftzone` (`assets/art/scene-liftzone.svg`, east lot, steel pick): hazards `worker-under-load`, `power-line-close`,
  `no-tag-line`, `damaged-sling`, `swing-radius-open`, `hook-latch-missing`, `two-signalers`; decoys `barricade-good`, `signal-person-good`.
- Scene `roofset` (`assets/art/scene-roofset.svg`, RTU landing on the roof): hazards `hand-under-rtu`, `shackle-bolt-pin`,
  `eyebolt-side-load`, `sling-sharp-edge`, `signal-no-view`, `rtu-no-tagline`; decoys `spreader-bar-good`, `tagline-good`.
- Signal figures `assets/art/sig-<id>.svg` (400×400, one worker in full PPE, motion arrows): hoist, lower, main-hoist, whipline,
  raise-boom, lower-boom, move-slowly, raise-boom-lower-load, lower-boom-raise-load, swing, stop, emergency-stop, dog-everything,
  travel, travel-both-tracks, travel-one-track, extend-boom, retract-boom, extend-boom-one-hand, retract-boom-one-hand, trolley-travel.
- Equipment `assets/art/eq-*.svg` (400×300): wire rope `eq-wr-good, eq-wr-broken-wires, eq-wr-kink, eq-wr-birdcage, eq-wr-crushed,
  eq-wr-heat`; chain `eq-ch-good, eq-ch-stretched, eq-ch-gouge, eq-ch-no-tag`; synthetic `eq-web-good, eq-web-cut, eq-web-burn,
  eq-web-no-tag, eq-web-red-core, eq-round-good`; hardware `eq-shackle-good, eq-shackle-bent, eq-shackle-bolt-pin, eq-hook-good,
  eq-hook-no-latch, eq-hook-throat-open, eq-hook-twisted, eq-eyebolt-shoulder`.
- Diagrams `assets/art/dg-*.svg` (800×500): `dg-hitch-vertical, dg-hitch-choker, dg-hitch-basket, dg-hitch-bridle, dg-cg, dg-dd-ratio,
  dg-shackle-load, dg-eyebolt-angle, dg-fall-zone, dg-swing-radius, dg-power-line, dg-roles` (no baked-in text except short labels).

## 9. Media (content/media.js) — ids builders may use (missing ids render nothing)
images `img_course_hero, img_m0_hero … img_m8_hero, img_exam_hero, img_mobile_crane, img_tower_crane, img_steel_pick, img_wire_rope_sling,
img_chain_sling, img_synthetic_sling, img_shackle, img_crane_hook, img_eyebolt_or_hoist_ring, img_spreader_bar, img_tag_line,
img_power_lines_crane, img_signal_person, img_rebar_bundle, img_rooftop_unit, img_curtain_wall, img_ironworker_connector, img_barricade,
img_outriggers` · videos `vid_m0 … vid_m8, vid_m5_signals, vid_m6_powerline`.

## 10. Job aids (jobaids/*.html → jobaids/pdf/*.pdf; style jobaids/jobaid.css, Letter, 0.5 in margins)
`hand-signal-chart` (M5) · `sling-angle-capacity-card` (M2/M3) · `pre-lift-checklist` (M7) · `rigging-inspection-checklist` (M4) ·
`signal-person-practical-evaluation` (M5/M7, per-signal pass/redo + oral/written + practical, evaluator Option 1/2) ·
`field-evaluation-form` (course-level, the 8 meta.fieldVerification items; evaluator, date, signature).

## 11. Outputs
`deliverables/rigging-signal-person/`: `Rigging-SignalPerson_SCORM12.zip`, `_Storyboard.docx`, `powerpoint/*.pptx`, `job-aids/*.pdf`,
`_Narration-MP3.zip`, `_Voice-Auditions.zip`; preview `dist/rigging-signal-person/artifact/`.
