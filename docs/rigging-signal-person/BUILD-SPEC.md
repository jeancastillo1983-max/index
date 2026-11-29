# Rigging Competent Person — Build Spec (course contract)

Course folder `rigging-signal-person/` · branch `claude/course-rigging-signal-person` · `meta.filePrefix` `Rigging-SignalPerson`.
Follows the reference contract in `docs/BUILD-SPEC.md` (§2–§5 block schema, §8 art style, §9 media, §10 design) and
`docs/NEW-COURSE-PLAYBOOK.md`. Everything below is specific to this course. Run every tool with `COURSE=rigging-signal-person`.

---------------------------------------------------------------------------------------------------
## 1. Purpose, audience, time  (REBUILT as a competent-person course, Nov 29 2026 — client direction)
- **Title:** Rigging Competent Person (folder/prefix unchanged). **Audience:** foremen and lead hands being designated as
  **competent persons** for rigging and crane lifts on Upchurch projects. Peer voice: Tasha is the newly designated rigging CP.
- **Total:** 270 min = 250 min of modules + 20 min final exam. Self-paced HTML5 / SCORM 1.2.
- **Competent person** = 29 CFR 1926.32(f): capable of identifying existing **and predictable** hazards AND authorized to take
  **prompt corrective measures**. Rigging-specific CP duties in the regs: the **daily before-use inspection of slings and all
  fastenings and attachments by a competent person designated by the employer**, and immediate removal of damaged or defective
  slings (1926.251(a)(6)); chain periodic inspection ≥ 12 months with records (1926.251(b)(6)). The CP also runs the lift zone and
  stops unsafe picks (prompt corrective measures). The CP is NOT automatically a qualified rigger, signal person or operator.
- **Knowledge component only.** Designation needs the employer's **field verification** (meta.fieldVerification, 8 items,
  `jobaids/field-verification-signoff.html`, signed by the safety manager) and the employer's grant of authority under 1926.32(f).
  This course does **not** qualify anyone as a signal person (1926.1428 practical test by a qualified evaluator) or as a qualified
  rigger. The CP's job regarding signal persons is to **confirm qualification documentation is on site** and the signal plan is set —
  not to evaluate them. No signal-person practical evaluation form in this course (client decision).

## 2. Objectives (course level)
1. Explain the competent person's authority and duty on a lift (1926.32(f)) and how it differs from operator, qualified rigger,
   signal person, lift director and qualified evaluator; use the stop.
2. Verify load weight (incl. rigging) and center of gravity; check sling tension at 60°, 45° and 30°; reject angles below 30°.
3. Approve or reject a rigging selection: rated load for the hitch and angle, choker/basket reductions, D/d, hardware use.
4. Perform the daily rigging inspection, remove damaged or untagged gear from service, and keep the records.
5. Know when a signal person is required, confirm their documentation and the signal plan, recognize the standard signals, and
   enforce one-voice, stop, and lost-communication rules.
6. Control the lift zone: power lines (20 ft up to 350 kV; Table A), swing-radius barricades, fall zone and load routes, tag lines.
7. Lead the crew: pre-lift meetings, crew qualification records, coaching, and stopping work under schedule pressure.

## 3. Modules (250 min)
| id | title | min | lessons (min) | must-have activities |
|---|---|---|---|---|
| m0 | Start here: why you, why now | 10 | l1 5, l2 5 | course map, charintro (incl. bev, andre, nico), why the CP matters on lifts, how designation works (knowledge + field verification + authority), poll, gut check; kc false |
| m1 | The competent person on a lift: your authority and your duty | 25 | l1 9, l2 8, l3 8 | decide-first; 1926.32(f) existing & predictable + prompt corrective measures; roles sort (CP / operator / qualified rigger / signal person / qualified evaluator / lift director); the operator's authority (1926.1418), anyone's stop (1417(y), 1419(j)); Bev+Tasha stop; Ray "just swing it over them" seed; myth/truth; KC |
| m2 | Check the load: weight, center of gravity, sling angles | 35 | l1 10, l2 10, l3 15 | as built, reframed: the CP checks the crew's numbers; `slingcalc` ×2; test-out; sling angle card; KC |
| m3 | Approve the rigging: slings, hitches and hardware | 30 | l1 10, l2 10, l3 10 | as built, reframed: approve/reject the crew's rigging plan; `hitchselect`; hardware; match; KC |
| m4 | Your daily inspection: in service or tagged out | 35 | l1 10, l2 15, l3 10 | 1926.251(a)(6) designated CP inspection each day before use; illustrated in-service/remove sort; checkreview of a log; tag-out authority & records; chain 12-month periodic; inspection checklist; KC |
| m5 | Signals and communication on your lift | 25 | l1 10, l2 8, l3 7 | when a signal person is required (1419(a)); check the documentation is on site (1428(a)) — don't evaluate; one `signals` identify drill (all 19) + one short perform drill; one voice, stop/emergency stop, lost communication (1419(f)); radio/voice protocol; signal mix-up scenario; hand-signal chart; KC |
| m6 | Control the lift zone | 35 | l1 12, l2 12, l3 11 | as built (power lines, swing radius, fall zone, tag lines, hotspot `liftzone`, "just swing it over them") — the CP owns the zone |
| m7 | Leading the crew: plans, pressure and stop work | 35 | l1 12, l2 12, l3 11 | RTU lift-planning scenario with clock; pre-lift meeting sequence; crew qualification records (qualified rigger for which tasks; signal person docs; training); stop work under schedule pressure (Marco scenario, stop-work scripts); coaching Dee; personnel hoisting awareness; pre-lift checklist + crew qualification record; KC |
| m8 | Capstone: one lift day as the competent person | 20 | l1 20 | scored capstone (10 decisions, CP-centered), hotspot `roofset`, commitment card, field verification download; kc false |
| exam | Final assessment | 20 | — | 35 slots × pool 3, 7 critical |

## 5. Exam (content/exam.js)
`rules:{ pass:0.8, attempts:3, criticalRequired:true, count:35 }`, `blueprint:{ count:35, critical:7, pool:3,
areas:{ m1:4, m2:5, m3:4, m4:6, m5:4, m6:7, m7:5 } }`. ≥70 % scenario stems; the learner is the competent person.
Critical (7): m1 CP authority — take prompt corrective measures / stop the unsafe pick (1926.32(f)) · m2 sling angle effect ·
m4 remove damaged or untagged rigging from service (1926.251(a)(2), (a)(6)) · m5 stop when communication is lost (1419(f)) ·
m6 fall zone (1425) · m6 power-line clearance (1408) · m7 stop work under schedule pressure.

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

## 6. Story world
Riverside Medical Office (shared world, docs/BUILD-SPEC.md §6) — now in the steel-topping-out and enclosure phase. 90-ton hydraulic
mobile crane on the east lot; River Road runs along the north side with a **13.8 kV distribution line** about 30 ft from the
property line. Picks: roof steel and mechanical screen dunnage (W12×26 beams, 30 ft), a **6,800 lb rooftop unit** (RTU) with a
spreader bar and four lifting lugs, **unitized curtain-wall panels** (about 1,100 lb each, lifting clips, landed at each floor),
**rebar bundles** (#5 bars, double-wrap choker). 6:45 a.m. pre-lift meeting at the crane.
Characters: **Tasha** narrates (lead hand, newly designated rigging competent person; "I"). **Ray** foreman, 28 years — thread: "Just swing it over them, it's
up for a second" (M1 hint → M6 branching → M8 he calls the stop himself). **Dee** apprentice on tag lines, learning to rig.
**Marco** superintendent (schedule). **Jordan** (`safety`) safety manager, signs the field verification. New: **Bev** (`bev`) crane
operator, 24 years in the seat — calm, exact, will not move the hook on a signal she can't trust; stops for anyone's stop.
**Andre** (`andre`) qualified signal person (Option 1 third-party card). **Nico** (`nico`) ironworker connector at the top of the frame.
Signal mix-up thread: M5/M7 — Ray and Andre both signal the same lift; Bev stops. Tone: peer voice, decide first, ≤60 words per
body, citations as `<cite>` receipts in feedback, every risk paired with a doable action, "field-check" and "monday" callouts, no gore.

## 7. Verified facts (with citations)
Full detail with source URLs: **`docs/rigging-signal-person/facts-subpart-cc.md`** and **`facts-rigging.md`** — builders MUST read both
and use only facts/cites found there (osha.gov reg text; ASME/manufacturer items marked SECONDARY are taught as "per ASME B30.x /
manufacturer guidance" and never as OSHA requirements). Key points and corrections to common teaching:
- **Roles:** qualified rigger = a rigger who meets the qualified-person criteria (1926.1401); no federal card — employer judges for the
  specific job (1926.32(m), OSHA FAQ/2014 interpretation); required for A/D rigging (1926.1404(r)(1)) and when workers are in the fall zone
  (1926.1425(c)(3)). Qualified evaluator (third party / not a third party) defined in 1401. "Signal person", "spotter", "swing radius",
  "lift director" are NOT defined in 1401 (only "dedicated spotter (power lines)", who must meet 1428).
- **Operator authority:** stop and refuse to handle loads until a qualified person determines safety is assured = **1926.1418**.
  Anyone may give stop/emergency stop; operator must obey (1926.1417(y), 1926.1419(j)).
- **Signals:** signal person required when the point of operation is not in full view of the operator, the operator's view in the
  direction of travel is obstructed, or site-specific safety concerns (1926.1419(a)). Standard Method hand signals = 1926.1419(c);
  chart posted on equipment or in the vicinity = 1926.1422. One signal person at a time except stop (1419(h), (j)). Lost communication →
  operator safely stops until communication restored and a proper signal given and understood (**1926.1419(f)**). Directions from the
  operator's perspective (1419(k)). Radio: tested on site, dedicated channel, hands-free for operator (1926.1420). Voice signals: agree
  before operations; function+direction → distance/speed → function+stop (1926.1421). Appendix A = **19** signals.
- **Signal person qualification (1926.1428):** Option 1 third-party qualified evaluator (portable) / Option 2 employer's qualified
  evaluator (not portable); documentation available at the site listing each type of signaling; requirements: know the signals used
  (Standard Method if hand signals), competent in applying them, basic understanding of equipment operation and limitations incl. crane
  dynamics of swinging/raising/lowering/stopping loads and boom deflection, know 1419–1422 and 1428; oral or written test AND practical
  test; retraining + reassessment when actions show they don't meet the requirements (see facts file for exact paragraphs).
- **Power lines:** identify work zone and determine if any part could get within **20 ft of a line up to 350 kV** (1926.1408(a));
  options: deenergize & ground, keep 20 ft, or Table A distance; Table A: ≤50 kV 10 ft · >50–200 15 · >200–350 20 · >350–500 25 ·
  >500–750 35 · >750–1,000 45 · >1,000 kV set by utility/registered engineer. >350 kV up to 1,000 kV trigger = 50 ft (1926.1409).
  Encroachment prevention (1408(b)): planning meeting; nonconductive tag lines; elevated warning line, barricade or line of signs PLUS one
  of: proximity alarm, dedicated spotter, range-control warning device, range limiter, insulating link (1408(b)(4)). Assume energized
  unless utility confirms (1408(e)); utility gives voltage within 2 working days (1408(c)). Traveling: Table T (1926.1411).
- **Work area control:** 1926.1424(a): train workers on swing-radius hazards, mark/barricade the area (signs/markings if barriers
  infeasible); operator doesn't rotate while knowing someone is in an out-of-view hazard area until a pre-arranged signal confirms safe.
- **Keep clear of the load:** 1926.1425(a) route loads to avoid workers under them; (b) no one in the fall zone except hooking/unhooking/
  guiding, initial attachment, concrete hopper/bucket; (c) then: materials rigged to prevent displacement, self-closing latches, rigged
  by a qualified rigger. Tag line or restraint line when needed to prevent hazardous rotation (1926.1417(w)).
- **Personnel hoisting (1926.1431, awareness):** only when conventional means are more hazardous or not possible; ≤50 % of rated
  capacity; platform 5× intended load; trial lift and proof test 125 % held 5 min; >20 mph wind needs qualified person; pre-lift meeting.
- **1926.251:** (a)(1) never over rated capacity; (a)(2)(i)–(iii) permanently affixed, legible ID marking with recommended safe working
  load — **not used without it**; (a)(3) unused rigging removed from immediate work area; (a)(6) each day before use, sling and attachments
  inspected by a competent person; damaged/defective slings removed immediately. Chain: periodic inspection ≥ every 12 months with record
  (b)(6); wear per Table H-1 (b)(5). Wire rope: remove when broken wires > 10 % of total wires in any 8 diameters (1926.251(c)(4)(iv)); the
  "10 in one lay / 5 in one strand" rule is ASME B30.9 (and 1910.184) — teach as ASME; eyes not formed with clips or knots (c)(4)(iii); pad
  sharp edges (c)(9). Kinking, crushing, birdcaging, heat damage = ASME B30.9 removal criteria (+ OSHA sling guidance). Synthetic web
  (1926.251(e)): marked with manufacturer, rated capacities per hitch, material; remove for acid/caustic burns, melting/charring, snags/
  punctures/tears/cuts, broken or worn stitches, distorted fittings. Temperature limits differ by source — teach "follow the tag/
  manufacturer; keep synthetics away from heat".
- **Hooks (ASME B30.10, SECONDARY):** throat opening increase > 5 % (max 1/4 in), any visible twist, wear > 10 %, cracks, missing ID →
  remove; crane hooks need latches closing the throat (1926.1433(d)(4)); self-closing latches when workers are in the fall zone
  (1926.1425(c)(2)). **Shackles/eyebolts (Crosby, SECONDARY):** never replace a pin with a bolt; side load 45° → 70 %, 90° → 50 %;
  shoulder eyebolts loaded in the plane of the eye: 45° → 30 %, 90° → 25 %; plain shank eyebolts in-line only.
- **Math:** load angle factor 1/sin θ: 90° 1.000 · 60° 1.155 · 45° 1.414 · 30° 2.000; avoid < 30°. Choker ≈ 75 % (wire) / 80 % (chain,
  synthetic) of vertical at choke angle ≥ 120°; sharper choke angles: 90–120° 87 %, 60–89° 74 %, 30–59° 62 %, 0–29° 49 % of the choker
  rating (OSHA sling tables page). Basket, vertical legs = 2× vertical (wire rope ratings assume D/d ≥ 25); D/d efficiency per
  manufacturer chart (8:1 = 84 %). Weights: steel 490 lb/ft³, W-shapes = designation lb/ft (W12×26 = 26 lb/ft), concrete 150 lb/ft³,
  rebar #4 0.668 · #5 1.043 · #8 2.670 lb/ft. Shorter leg of an unequal bridle carries more of the load.

## 8. Scenes (content/scenes.js) and art (assets/art/)
Style: docs/BUILD-SPEC.md §8 (flat, three-quarter, palette, 2–3 px #22303C strokes). PPE on every figure (hard hat, hi-vis, glasses,
boots, gloves when handling) except the specific hazard taught. Scenes 1600×900; equipment 400×300; signal figures 400×400.
- Scene `liftzone` (`assets/art/scene-liftzone.svg`, east lot, steel pick): hazards `worker-under-load`, `power-line-close`,
  `no-tag-line`, `damaged-sling`, `swing-radius-open`, `hook-latch-missing`, `two-signalers`; decoys `barricade-good`, `signal-person-good`.
- Scene `roofset` (`assets/art/scene-roofset.svg`, RTU landing on the roof): hazards `hand-under-rtu`, `shackle-bolt-pin`,
  `eyebolt-side-load`, `sling-sharp-edge`, `signal-no-view`, `rtu-no-tagline`; decoys `spreader-bar-good`, `tagline-good`.
- Signal figures `assets/art/sig-<id>.svg` (400×400, one worker in full PPE, motion arrows) — the **19** Appendix A signals: hoist, lower,
  main-hoist, whipline, raise-boom, lower-boom, move-slowly, raise-boom-lower-load, lower-boom-raise-load, swing, stop, emergency-stop,
  dog-everything, travel, travel-both-tracks, travel-one-track, extend-boom, retract-boom, trolley-travel. (No one-hand telescoping
  signals: those are ASME B30.5, not OSHA.)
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
`crew-qualification-record` (M7: qualified riggers and their tasks, signal person documentation on site, training dates) ·
`stop-work-scripts` (M7) · `field-verification-signoff` (course-level, the 8 meta.fieldVerification items; safety manager signs).
(Removed: signal-person-practical-evaluation, field-evaluation-form.)

## 11. Outputs
`deliverables/rigging-signal-person/`: `Rigging-SignalPerson_SCORM12.zip`, `_Storyboard.docx`, `powerpoint/*.pptx`, `job-aids/*.pdf`,
`_Narration-MP3.zip`, `_Voice-Auditions.zip`; preview `dist/rigging-signal-person/artifact/`.
