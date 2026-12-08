# Excavation & Trenching Competent Person — Build Spec (course contract)

Course folder `excavation-cp/` · branch `claude/course-excavation-cp` · `meta.filePrefix` `Excavation-CP`.
This file is the course-specific version of `docs/BUILD-SPEC.md`. Block schema (§2–§5 there), runtime API, design
system and media rules are **identical** — read them there. Everything below is what is different for this course.
Every tool runs with `COURSE=excavation-cp`. Never edit `tools/*`, `fall-protection-cp/*`, or the synced player files.

---------------------------------------------------------------------------------------------------
## 1. Decisions

- Audience: foremen and lead hands being designated as excavation competent persons (federal OSHA only).
- 360 minutes total = 335 minutes of modules + 25-minute exam (`meta.examMinutes: 25`). SCORM 1.2.
- Same story world as Fall Protection CP: Riverside Medical Office, now the **site and foundation work**.
- Field sign-off by the safety manager (Jordan). Certificate wording is in `content/course.js`.
- No engine changes. The slope calculator is built from existing blocks (a `scenario` "calc drill" whose choices are
  computed answers, with worked math in the feedback, plus a `table` and numeric exam items) — see §4 M6.

## 2. Objectives (course level)
1. Explain the competent person's authority and duties under 1926.650(b) and 1926.651(k), and act on them under pressure.
2. Plan an excavation: locate and protect utilities, traffic, surface encumbrances and adjacent structures.
3. Walk an open trench and identify existing and predictable hazards: cave-in, egress, spoil, equipment, water, atmosphere, falls.
4. Classify soil with at least one visual and one manual test, and know what makes soil less stable.
5. Select and verify a protective system (slope, bench, shore, shield) from Appendices A–F, manufacturer tabulated data, or an RPE design.
6. Run a daily and after-event inspection, record it, and remove workers on evidence of a possible cave-in.
7. Respond to a cave-in without creating more victims, and stop work when it's needed.

## 3. Modules and minutes (335 + exam 25 = 360)

| id | title | min | build | lessons (id: title, minutes) |
|---|---|---|---|---|
| m0 | Start here: why you, why the dirt | 15 | Rise | l1 Why you (8) · l2 How this course works (7) |
| m1 | The wall that gave no warning | 30 | Rise + SL | l1 Monday on the storm lateral (10) · l2 What a cave-in really is (10) · l3 What you'd say to Ray (10) |
| m2 | The competent person in the hole: authority and duty | 30 | Rise + SL | l1 What the title actually means (10) · l2 Your duties, day by day (10) · l3 Authority when it's inconvenient (10) |
| m3 | Before the bucket: utilities, traffic and the street | 35 | Rise + SL | l1 811 and the locate ticket (12) · l2 Exposing a line safely (12) · l3 The street: traffic, pavement, neighbors (11) |
| m4 | Reading the open trench | 40 | SL | l1 Spot the hazards: storm lateral (12) · l2 Getting in and out; what sits at the edge (10) · l3 Equipment, loads and struck-by (8) · l4 Water and air (10) |
| m5 | Soil: what the dirt is telling you | 45 | SL | l1 Type A, B, C and stable rock (12) · l2 Visual tests (10) · l3 Manual tests (13) · l4 Classify the Riverside soils (10) |
| m6 | Protective systems: slope, shore or shield | 50 | SL | l1 When protection is required (10) · l2 Sloping and benching + calculator (14) · l3 Shoring (8) · l4 Shields and tabulated data (10) · l5 Choosing the system (8) |
| m7 | Daily inspection and changing conditions | 35 | SL + Rise | l1 When and what you inspect (10) · l2 After the storm (12) · l3 Find the errors in the log (13) |
| m8 | Cave-in rescue, pressure and stop work | 35 | SL | l1 The first five minutes of a cave-in (13) · l2 Crew talks (12) · l3 Ray's near miss and stop work (10) |
| m9 | Capstone: tie-in weekend on Riverside Avenue | 20 | SL | l1 The shift (20) — scored 10-decision scenario `m9-capstone` |

Lesson minutes in each module must add up to the module's minutes (validator warns at ±3).

## 4. Activities per module (minimum; builders may add)
Every module opens with a decision the learner might get wrong, has ≥1 `field-check` callout and ends with a
`monday` callout + `download` of its job aid. Modules 1–8 have a `kc` with 3–5 MCQs. Use `narration` on most blocks,
`sb: {visual, search, build}` on interactive/visual blocks. ≤60 words per block body.

- **M0** hero; `charintro` (tasha, ray, wes, nina, dee, marco, safety); `coursemap`; `stats` (verified, §7); test-out explainer;
  how the exam works; field verification preview; download field verification sign-off.
- **M1** `story` `m1-story` (Wes tells the cave-in he saw 15 years ago — coworker buried to the chest in a 7-ft unprotected
  trench in "good clay", rescued by the fire department after a long dig; survived; no gore) with 2 choices; opening decision
  `scenario` `m1-monday` (Ray: "this clay stands all day — we've never had a cave-in"; Dee is about to climb in a 6-ft
  unprotected storm lateral); `cards` myth/field-truth `m1-myths` ("I'll see it coming", "clay stands", "short job", "I can dig him out");
  `stats` (soil weight); `video` vid_m1; `reflect`; crew talk practice `dialogue`.
- **M2** `mcq` decide-first; `accordion` CP definition (650(b)) — two halves: identify existing *and predictable* hazards +
  authority to fix them promptly; `sort` `m2-duties` (CP duty vs not-CP / RPE / operator); `timeline` a CP's day;
  `scenario` `m2-marco` (Marco wants Tasha to skip the morning inspection to start early); `cards` myth/truth;
  `testout` for experienced learners skipping l1.
- **M3** decide-first `poll`; `process` 811 ticket steps (call before you dig, wait the legal wait, confirm all utilities
  responded, marks and color code — APWA colors: red electric, yellow gas/oil/steam, orange communications, blue potable water,
  green sewer/storm drain, purple reclaimed water, pink temporary survey, white proposed excavation); `sequence` `m3-expose`
  (exposing a line); `scenario` `m3-gasline` (Wes's bucket is 3 ft from a yellow-marked gas line at the street tie-in;
  marks faded; branching); `labeled` street cross-section; `sort` `m3-street` (traffic/hi-vis, undermined pavement,
  adjacent structure); `monday` + download utility-locate-checklist.
- **M4** `hotspot` `m4-lateral` (scene `lateral`, rank: true); `hotspot` `m4-pit` (scene `pit`); `table` egress/spoil/
  atmosphere numbers; `mcq` ladder spacing (25 ft lateral travel → in a 100-ft trench at least 2 ladders if placed well);
  `sort` `m4-edge` (OK / fix it: spoil at 3 ft, pipe at 1 ft, excavator tracks at edge with stop log, …);
  `scenario` `m4-manhole` (sanitary manhole tie-in, atmosphere: test before entry > 4 ft, O2 < 19.5 %, flammable > 20 % LFL,
  H2S/CO; generator exhaust); `callout field-check`; download trench toolbox talk.
- **M5** decide-first `mcq`; `tabs` Type A/B/C/stable rock; `accordion` "no soil is Type A if…"; `process` manual tests;
  `sort` `m5-soils` (field observations → Type A / B / C / Stable rock); `match` `m5-layers` (diagram of a layered wall:
  tag the layers and the controlling classification); `scenario` `m5-classify` (Tasha classifies the street trench: sand,
  old fill, traffic vibration, water at 9 ft → Type C); download soil-classification-card.
- **M6** decide-first `poll`; `table` Appendix B Table B-1; **slope calculator** `scenario` `m6-slopecalc` (calc drill: 4–5 problems,
  e.g. Type C 1½:1, 8 ft deep, 4-ft bottom → top width 28 ft; Type B 1:1, 6 ft → top 16 ft; Type A ¾:1, 10 ft → top 19 ft;
  the street: Type C, 11 ft → 37 ft top width, wider than the street lane → slope is not an option there); `process` benching;
  `labeled` trench box (tabulated-data plate, depth rating, spreaders, ladder inside, gap backfilled, 18-in above
  rule for sloped-above-box per Appendix B); `match` `m6-box` (tag box parts/rules on diagram); `scenario` `m6-select`
  (branching protective-system selection for three excavations: elevator pit, storm lateral, street tie-in — App F logic);
  `cards`; download protective-system-selection guide.
- **M7** decide-first `mcq`; `accordion` warning signs (tension cracks, bulging, sloughing/spalling, boiling/heaving at the
  bottom, water seeping, sunken spoil, box shifting); `hotspot` `m7-rain` (scene `lateral-rain`); `checkreview`
  `m7-log` (Upchurch daily excavation inspection log with 4–5 errors: inspected after crew entered; "Type A" for previously
  disturbed fill; spoil 1 ft; no re-inspection after rain; box depth rating less than trench depth); `scenario` short
  "remove the crew"; download daily-excavation-inspection checklist.
- **M8** `scenario` `m8-rescue` with `clock` (unit sec or min) — Nina's partner partially buried at the end of the box:
  stop equipment, keep everyone out, call 911 and say "trench rescue", shut down nearby vibration, account for crew,
  ladder for others to exit, don't let untrained coworkers jump in, meet responders with info; scoring by time; `process`
  first five minutes; `dialogue` + `scenario` crew talks: `m8-talk-pressure` (Marco + permit window) and
  `m8-talk-never` (Ray: "we've never had a cave-in"); `toolbox` `m8-toolbox`; `commitment` `m8-commit`; Ray's near miss
  `story`; download cave-in-emergency-plan + stop-work-scripts.
- **M9** `scenario` `m9-capstone` `scored: true`, 10 decisions with `score`, `area`, `cite` (utilities, soil, system,
  box rating, egress, spoil, atmosphere, rain re-inspection, struck-by, stop work); debrief; final `commitment`/`reflect`;
  download field-verification-signoff.

## 5. Exam (content/exam.js)
`COURSE.setExam({ rules: { pass: 0.8, attempts: 3, criticalRequired: true, count: 40 }, blueprint: {...}, slots: [...] })`.
Blueprint: `{ count: 40, critical: 8, pool: 3, areas: { m2: 4, m3: 4, m4: 7, m5: 6, m6: 8, m7: 5, m8: 6 } }`.
Slot ids x01–x40 in area order: m2 x01–x04 · m3 x05–x08 · m4 x09–x15 · m5 x16–x21 · m6 x22–x29 · m7 x30–x34 · m8 x35–x40.
Critical (8): x05 utilities (locate + exact location before digging near) · x09 egress within 25 ft at ≥ 4 ft ·
x10 atmospheric testing > 4 ft where hazardous atmosphere reasonably expected · x11 spoil/equipment ≥ 2 ft from edge ·
x22 protective system at 5 ft or more (unless stable rock) · x23 RPE design over 20 ft · x30 daily inspection + removal on
cave-in signs · x35 stop work. ≥ 28 slots scenario-based (`scenario: true`), Riverside characters. Formats: mc, multi,
numeric (slope widths), sequence (rescue first steps, exposing a utility), hotspot (scenes `lateral`, `street`, `pit`, `lateral-rain`).
Same helpers and "+" option shorthand as `fall-protection-cp/content/exam.js`.

## 6. Story world

Riverside Medical Office (see `content/course.js` project facts): the site, foundation and utility work. Elevator pit 8 ft
below slab; storm lateral to the detention vault (north lot, stiff clay, 6–7 ft); sanitary lateral and the city main tie-in
11 ft deep under Riverside Avenue (old fill and sand, traffic vibration, groundwater ~9 ft); one-weekend lane-closure permit
that can't move. Rhythm: 6:30 huddle, Tasha inspects before anyone goes in.

| id | name | role | voice & arc |
|---|---|---|---|
| tasha | Tasha | Lead hand, newly designated excavation CP | Narrator ("I"). Learner's stand-in. |
| ray | Ray | Foreman, 28 yrs | "We've never had a cave-in." "This clay stands all day." Pushes to skip the box at 5½ ft. Near miss in M8 (wall sloughs at the open end of the box seconds after he stepped out to grab a fitting). Comes around. |
| wes | Wes | Excavator operator, 22 yrs | Reads dirt through the bucket. Sets spoil on the edge to keep the swing short; swings over people; proud but responds to a straight ask. Tells the M1 story. |
| nina | Nina | Pipe layer, utility crew lead | Lives in the bottom of the trench. Trusts the box; steps out its open end to set pipe. Partner partially buried in M8 rescue (survives). |
| dee | Dee | Apprentice | Watches what the crew does. Almost climbs into the unprotected lateral in M1. |
| marco | Marco | Superintendent | City permit window, owner pressure. Responds to the right argument (a cave-in shuts the street and the job). |
| safety | Jordan | Safety manager | Designates CPs, signs field verification. |

Ray thread: M1 "clay stands" → M4 his crew sets pipe outside the box → M6 wants no box at 5½ ft → M7 after the rain "it'll be fine"
→ M8 near miss, nobody hurt → M9 Ray backs Tasha's stop-work.
Tone: peer voice, decide first, citations as `<cite>` receipts, every risk paired with a doable action, no gore.

## 7. Verified facts (use these; source: OSHA's published text of 29 CFR 1926 Subpart P, osha.gov/laws-regs/regulations/standardnumber/1926/…, read Nov 29 2026 — same text as the eCFR)

- **Competent person** 1926.650(b) (and 1926.32(f)): capable of identifying existing and predictable hazards in the surroundings or
  working conditions that are unsanitary, hazardous or dangerous, AND has authorization to take prompt corrective measures to eliminate them.
- **Trench** 650(b): narrow excavation, deeper than wide, width at bottom ≤ 15 ft (forms/structures that reduce it to ≤ 15 ft make it a trench).
  **Protective system**: protects from cave-ins, material falling or rolling from a face or into the excavation, or collapse of adjacent
  structures — support, sloping/benching, shield and other systems. **RPE**: registered in the state where work is performed (any state's PE
  counts for manufactured systems/tabulated data in interstate commerce). **Tabulated data**: tables and charts approved by an RPE and used to
  design and construct a protective system. **Cave-in**: soil/rock separating from a side, or soil lost from under a shield/support, moving
  suddenly in enough quantity to entrap, bury or injure. **Shield** = trench box/trench shield. **Shoring**, **support system**, **benching**,
  **sloping** as defined there.
- 651(a) surface encumbrances that create a hazard removed or supported.
- 651(b)(1) estimated utility locations determined before opening; (b)(2) utilities contacted within established/customary local response
  times (811); if they can't respond within 24 h (unless state/local law says longer) or can't establish exact location, proceed with
  caution using detection equipment or other acceptable means; (b)(3) as the excavation approaches the estimated location, the **exact location
  determined by safe and acceptable means** (hand digging, vacuum excavation); (b)(4) exposed installations protected, supported or removed.
  Tolerance zones and wait times are **state law** (say "your state's tolerance zone, often 18–24 inches" and "your state's wait time").
  APWA uniform color code (red electric, yellow gas/oil/steam, orange communications, blue potable water, green sewer/drain, purple
  reclaimed, pink temporary survey, white proposed excavation).
- 651(c)(1)(i) structural ramps for employees designed by a competent person; for equipment, by a competent person qualified in structural design.
- **651(c)(2) stairway, ladder, ramp or other safe means of egress in trench excavations 4 ft or more deep, no more than 25 ft of lateral
  travel.** Ladder side rails extend at least 3 ft above the landing — 1926.1053(b)(1) (Subpart X).
- 651(d) employees exposed to public vehicular traffic wear warning vests / high-visibility garments.
- 651(e) no one under loads handled by lifting or digging equipment; stand away from vehicles being loaded or unloaded.
- 651(f) warning system (barricades, hand or mechanical signals, stop logs) when mobile equipment operates next to or approaches the edge and
  the operator lacks a clear, direct view of the edge; grade away from the excavation if possible.
- **651(g)(1)(i) where oxygen deficiency (< 19.5 % O2) or a hazardous atmosphere exists or could reasonably be expected (landfill areas,
  hazardous substances stored nearby — and in practice sewers, gas lines, engine exhaust), test the atmosphere before employees enter
  excavations greater than 4 ft deep.** (g)(1)(ii) ventilation or respiratory protection; (g)(1)(iii) keep flammable gas ≤ 20 % of the
  lower flammable limit; (g)(1)(iv) retest as often as necessary. (g)(2)(i) emergency rescue equipment (breathing apparatus, harness and
  line, basket stretcher) readily available where hazardous atmospheres exist or may develop, attended when in use; (g)(2)(ii) bell-bottom
  pier holes / deep confined footings: harness with a separate, individually attended lifeline.
- 651(h)(1) no work in excavations with accumulated or accumulating water unless adequate precautions (special support/shield, water removal,
  harness and lifeline); (h)(2) water removal equipment monitored by a competent person; (h)(3) diversion ditches/dikes; excavations subject
  to runoff from heavy rains require competent-person inspection.
- 651(i)(1) shoring/bracing/underpinning where adjoining structures are endangered; (i)(2) no excavation below a footing/foundation/retaining
  wall base that could pose a hazard unless support system, stable rock, or RPE approval; (i)(3) sidewalks, pavements and appurtenant
  structures not undermined unless supported.
- 651(j)(1) protection from loose rock or soil (scaling, barricades); **651(j)(2) materials and equipment kept at least 2 ft from the edge,
  or retaining devices, or both.**
- **651(k)(1) daily inspections of excavations, adjacent areas and protective systems by a competent person — before the start of work and as
  needed throughout the shift, and after every rainstorm or other hazard-increasing occurrence** (required when employee exposure can
  reasonably be anticipated). **(k)(2) where the CP finds evidence of a possible cave-in, protective-system failure, hazardous atmosphere or
  other hazardous condition, exposed employees are removed from the hazardous area until precautions are taken.** OSHA does not require a
  written inspection record; Upchurch requires one (say so plainly).
- 651(l) walkways where employees or equipment cross over excavations; guardrails per 1926.502(b) where walkways are 6 ft or more above lower
  levels. Edge falls at excavations 6 ft+ not readily seen: 1926.501(b)(7) (guardrail, fences or barricades; wells, pits, shafts barricaded or covered).
- **652(a)(1) each employee in an excavation protected from cave-ins by an adequate protective system except (i) entirely in stable rock, or
  (ii) less than 5 ft deep and the competent person's examination shows no indication of a potential cave-in.** (a)(2) systems resist all
  loads intended or reasonably expected.
- 652(b) sloping/benching options: (b)(1) 1½H:1V (34°) max, cut to Type C configurations of Appendix B; (b)(2) Appendices A and B;
  (b)(3) other tabulated data (written, RPE identified, copy at jobsite); (b)(4) RPE design (written, copy at jobsite).
- 652(c) support/shield options: (c)(1) timber per Appendices A and C; aluminum hydraulic per (c)(2) manufacturer data, Appendix D only when
  manufacturer data can't be used; (c)(2) **manufacturer's tabulated data — follow all specs, recommendations and limitations; deviation
  only with manufacturer's specific written approval; data kept at the jobsite**; (c)(3) other tabulated data; (c)(4) RPE design.
- **Over 20 ft**: Appendix B Table B-1 note — sloping/benching for excavations greater than 20 ft must be designed by an RPE; Appendix C and D
  cover trenches not exceeding 20 ft; Appendix F: excavations over 20 ft deep must be designed by an RPE under 652(b) and (c).
  (Cite as "1926.652(b)–(c); App. B, F".)
- 652(d) damaged materials/equipment examined by a CP; if in doubt, out of service until an RPE approves.
- 652(e)(1) support members securely connected, installed/removed to protect workers, never loaded beyond design, removal from the bottom up,
  backfill with removal; (e)(2)(i) dig no more than 2 ft below the bottom of support members, only if designed for full depth and no sign of
  soil loss from behind or below.
- 652(f) no one works on the face of a sloped/benched excavation above other employees unless those below are protected.
- **652(g)(1)(iv) no employees in shields while they are installed, removed or moved vertically**; (g)(1)(iii) protected from cave-ins when
  entering or exiting the shield; (g)(1)(i) not loaded beyond design; (g)(1)(ii) installed to restrict lateral movement; (g)(2) dig no more
  than 2 ft below the bottom of a shield, only if rated for the full depth and no sign of soil loss.
- **Appendix A**: classify each deposit using **at least one visual and at least one manual analysis**, by a competent person.
  Stable rock = natural solid mineral matter excavated with vertical sides that stays intact. **Type A** cohesive, unconfined compressive
  strength (UCS) ≥ 1.5 tsf (clay, silty clay, sandy clay, clay loam; caliche, hardpan) — but **no soil is Type A if fissured, subject to
  vibration (heavy traffic, pile driving…), previously disturbed, part of a layered system dipping into the excavation at 4H:1V or steeper,
  or subject to other factors**. **Type B** cohesive UCS > 0.5 and < 1.5 tsf; granular cohesionless (angular gravel, silt, silt loam,
  sandy loam…); previously disturbed (unless Type C); Type A soil that is fissured or vibrated; dry unstable rock; layered dipping less
  steep than 4H:1V. **Type C** cohesive UCS ≤ 0.5 tsf; granular (gravel, sand, loamy sand); submerged soil or soil from which water is
  freely seeping; submerged unstable rock; layered dipping 4H:1V or steeper. **Layered**: classify by the weakest layer (a more stable layer
  under a less stable one may be classified separately). Reclassify when conditions change.
  Visual tests: particle size, clumps, cracks/spalling, utilities and previously disturbed soil, layering and dip, water seeping, vibration sources.
  Manual tests: **plasticity** (roll a moist sample to a 1/8-in thread; if a 2-in length can be held by one end without tearing → cohesive;
  crews often call this the ribbon/thread test) · **dry strength** · **thumb penetration** (Type A readily indented by the thumb but penetrated
  only with very great effort; Type C easily penetrated several inches; test a fresh clump of spoil as soon as practicable) · **other strength
  tests**: pocket penetrometer or hand-operated shearvane (read in tsf) · **drying test** (sample about 1 in thick, 6 in diameter; cracks →
  fissured). Plate-bearing tests are engineering tests, not a CP field test — mention only as "your engineer's tools".
- **Appendix B Table B-1 (≤ 20 ft)**: stable rock vertical 90° · Type A ¾:1 (53°) · Type B 1:1 (45°) · Type C 1½:1 (34°).
  Short-term (open ≤ 24 h) Type A ½:1 (63°) only for excavations ≤ 12 ft deep. Type A unsupported vertical lower portion max 3½ ft
  (excavations ≤ 8 ft; 8–12 ft use 1:1 with 3½-ft max vertical). Supported or shielded vertical lower portions: the support/shield extends
  at least 18 in above the top of the vertical side. Benching: Appendix B figures — Type A and Type B benches (Type B benching only in
  cohesive soil, per figure B-1.2 note); Type C has no benching configurations. If distress shows, cut back at least ½H:1V flatter.
  **Slope math**: horizontal setback per side = depth × ratio (H:V). Top width = bottom width + 2 × depth × ratio.
  Type C 8 ft deep, 4-ft bottom → 4 + 2×12 = **28 ft**. Type B 6 ft, 4-ft bottom → 16 ft. Type A ¾:1, 10 ft, 4-ft bottom → 19 ft.
  Street: Type C 11 ft, 4-ft bottom → 4 + 33 = **37 ft** (a two-lane street is ~24 ft — sloping can't fit → shield).
- Appendix C timber shoring, trenches ≤ 20 ft, tables C-1.1–1.3 / C-2.1–2.3 by soil type (mixed oak / Douglas fir); members inadequate if
  surcharge > 2 ft of soil or equipment > 20,000 lb etc. Appendix D aluminum hydraulic shoring ≤ 20 ft (D-1.1 Type A, D-1.2 Type B
  vertical shores, D-1.3 Type B wales, D-1.4 Type C wales; Type C needs sheeting). Appendix E figures: aluminum hydraulic shoring,
  pneumatic/hydraulic shoring, trench jacks (screw jacks), trench shields. Appendix F: Figure 1 Preliminary decisions, Figure 2 Sloping
  options, Figure 3 Shoring and shielding options.
- Physics/statistics: see §7a (filled in from OSHA/CPWR/CGA sources by the lead; m0/m1 builders use only these).

### 7a. Statistics (verified Nov 29 2026 — use ONLY these, with these sources)
- "One cubic yard of dirt can weigh more than 3,000 pounds – about the weight of a compact car." — NIOSH Science Blog/Bulletin
  "Preventing Trenching Fatalities" (June 6 2019), https://www.cdc.gov/niosh/bulletin/2019/trenching.html
- 2003–2017: 373 trenching deaths; more than 80 % in construction. — NIOSH Trenching and Excavation Safety page (2026),
  https://www.cdc.gov/niosh/topics/trenching/
- 2013–2017: 97 trenching fatalities in construction, an average of 19 per year (low 10 in 2014, high 33 in 2016); 28 at street and
  highway construction sites; no downward trend 2008–2018. — NIOSH bulletin (BLS CFOI data).
- "Trench collapses, or cave-ins, pose the greatest risk to workers' lives." — OSHA, https://www.osha.gov/trenching-excavation
  OSHA National Emphasis Program on Trenching and Excavation, CPL 02-00-161 (2018). Annual Trench Safety Stand Down (NUCA, June).
- "A trench can collapse or cave-in at any moment." — NIOSH topic page. "Call 811 before digging so that utility lines can be marked." — NIOSH bulletin.
- Do NOT use: "39 deaths in 2022", "22 in the first half of 2022", CGA DIRT "every 6 minutes", rescuer-death percentages (not verified).

## 8. Hotspot scenes (content/scenes.js — scenes builder; ids fixed so modules and exam can reference them)
Same format and flat style as docs/BUILD-SPEC.md §8 (1600×900, palette, 2–3 px strokes, everyone in full PPE except the hazard taught).
Art generated by a course-local generator `excavation-cp/dev/scene-gen/*.js` (may `require('../../../tools/scene-gen/lib')`) writing
`excavation-cp/assets/art/scene-*.svg`. Add soil colors: clay #9C6B4A, sand #D8C08A, fill #8E7F6A, wet #6E5A48.

- `lateral` — Storm lateral, north lot, 7:10 a.m. (6½ ft deep, stiff clay, no protection yet). Hazards:
  `unprotected-walls` (vertical walls, worker inside, no box/slope) · `spoil-at-edge` (spoil pile right at the lip) · `no-egress` (no ladder;
  nearest ladder lying on the ground far away) · `under-bucket` (worker under the loaded bucket) · `tension-crack` (crack parallel to the edge,
  2–3 ft back) · `water-pooling` (water in the bottom, pump not running) · `pipe-rolling` (pipe stacked at the edge, no chocks).
  Decoys `cones-ok` (cones/barricade around the work), `locate-marks-ok` (fresh paint marks and flags).
- `street` — Riverside Ave sanitary tie-in, 11 ft deep, trench box, lane closure. Hazards: `box-too-short` (box top well below grade, vertical
  soil above not sloped back) · `gap-behind-box` (open gap between box and wall, not backfilled) · `worker-outside-box` (Nina setting pipe beyond
  the open end) · `undermined-pavement` (asphalt slab overhanging the cut) · `gas-line-unsupported` (exposed yellow gas line spanning the
  trench with no support) · `no-hivis-traffic` (worker at the lane edge without a vest) · `truck-at-edge` (dump truck backing to the edge, no spotter or stop log).
  Decoys `ladder-in-box-ok` (ladder inside the box, 3 ft above), `paint-marks-ok`.
- `pit` — Elevator pit excavation, 8 ft deep, sand and old fill, sloped. Hazards: `slope-too-steep` (one face at ~1:1 in sand) ·
  `generator-exhaust` (generator parked at the edge, exhaust into the pit; untested atmosphere) · `edge-no-barrier` (unbarricaded 8-ft edge by a
  walkway) · `worker-on-face-above` (worker on the slope above another) · `seepage-face` (water freely seeping from the face) ·
  `footing-undermined` (temporary tower-crane pad/site wall footing undercut at the edge). Decoys `ramp-ok`, `spoil-set-back-ok`.
- `lateral-rain` — Same lateral the morning after a storm, box now in place. Hazards: `sloughing-face` · `crack-widened` · `water-in-box`
  · `bulging-wall` · `spoil-slid` (spoil slumped toward the edge) · `box-shifted` (box tilted, gap opened). Decoys `ladder-ok`, `pump-running-ok`.

Each hazard: `{ id, x, y, w, h, label, why, fix, cite, severity }` in Tasha's voice (why = why it matters, fix = what you do now).

## 9. Media wishlist (content/media.js + assets/CREDITS.md — media builder)
Images: `img_course_hero, img_m0_hero … img_m9_hero, img_exam_hero, img_trench_box, img_hydraulic_shoring, img_sloped_excavation,
img_benching, img_excavator, img_utility_marks, img_trench_ladder, img_spoil_pile, img_soil_test, img_pipe_laying, img_street_work,
img_vacuum_excavation, img_gas_monitor`. Videos: `vid_m0, vid_m1, vid_m2, vid_m3, vid_m4, vid_m5, vid_m6, vid_m6_box, vid_m7, vid_m8`
(OSHA/DOL, NIOSH/CDC, CPWR, NUCA, 811/CGA, shoring manufacturers), verified via oEmbed, posters in assets/video/ (PPE rule applies —
non-compliant posters become branded title cards). Missing ids render nothing, so content may reference them all.

Job aids (jobaids/*.html, Letter, `jobaid.css`; PDFs → jobaids/pdf/): `daily-excavation-inspection.html`, `soil-classification-card.html`,
`protective-system-selection.html`, `utility-locate-checklist.html`, `field-verification-signoff.html`, `cave-in-emergency-plan.html`,
`stop-work-scripts.html`, `cp-authority-card.html`, `trench-toolbox-talk.html`.
Module mapping: m0 field-verification-signoff · m2 cp-authority-card · m3 utility-locate-checklist · m4 trench-toolbox-talk · m5 soil card ·
m6 selection guide · m7 daily inspection · m8 cave-in-emergency-plan + stop-work-scripts · m9 field-verification-signoff.

## 10. Design
Unchanged (synced player: Upchurch branding, tokens.css). Do not restyle.

## 11. Outputs (all `COURSE=excavation-cp`, under `deliverables/excavation-cp/`)
SCORM 1.2 zip, master storyboard .docx, facilitator decks (pptx), job-aid PDFs, narration MP3 package + voice auditions, preview artifact.
