# Aerial Lifts & MEWPs: Operator and Occupant Safety — Build Spec (course contract)

Course folder `aerial-lifts-mewp/` · branch `claude/course-aerial-lifts-mewp` · `meta.filePrefix` `MEWP` · run every tool with
`COURSE=aerial-lifts-mewp`. This file follows the shared contract in `docs/BUILD-SPEC.md` (block schema §2–§5, scene
format §8, media §9, design §10). Only the course-specific parts are here. Verified facts with sources:
`docs/aerial-lifts-mewp/FACTS-VERIFIED.md` (authoritative — if this file and that one disagree, that one wins).

---------------------------------------------------------------------------------------------------
## 1. Audience, time, delivery
- Operators and occupants of scissor lifts (ANSI Group A) and boom lifts (Group B) on Upchurch jobs, and the foremen who
  supervise them. Mixed experience: apprentices to 25-year operators (test-outs respect the experienced).
- 300 minutes total: ten modules (280 min) + final exam (20 min). Self-paced, SCORM 1.2, phone-readable.
- **This is the theory component only.** Operator authorization also needs hands-on training, a practical evaluation by a
  qualified evaluator (job aid: operator practical evaluation form) and familiarization on each make/model before use
  (ANSI/SAIA A92.24; A92.22). Say this in M0, M3 (familiarization), M9 and on the certificate.

## 2. Objectives (course level)
1. Explain how MEWP incidents happen (tip-over, falls/ejection incl. catapult, crushing/entrapment and struck-by, electrocution) and the control for each.
2. Classify a MEWP by ANSI group and type and name the federal rules that apply (boom lifts 1926.453; scissor lifts as mobile scaffolds 1926.451/.452(w)).
3. Perform a pre-start inspection and function test and remove a defective MEWP from service; explain frequent/annual inspections and familiarization.
4. Complete a workplace risk assessment: ground and slope, overhead structures, power lines, wind and weather, traffic, rescue.
5. Use fall protection correctly (guardrails; harness + lanyard to the platform anchor on booms; never to adjacent structures) and stay within rated capacity.
6. Drive and position safely: travel rules, elevated travel, crush and entrapment, secondary guarding.
7. Keep at least the minimum approach distance to energized lines (10 ft up to 50 kV, more above).
8. Carry out the rescue plan: ground controls, emergency lowering, suspended-worker response.
9. (Supervisors) assign trained operators and briefed occupants, verify familiarization, and stop unsafe lifts.

## 3. Modules (minutes add to 280 + exam 20 = 300)
| id | title | min | lessons (min) | must-have activities | Monday item |
|---|---|---|---|---|---|
| m0 | Start here: the lift is not the hazard, the day is | 15 | l1 Why this matters (8) · l2 How this course works + what the practical is (7) | hero, charintro (tasha, ray, dee, marco, nina, vic, owen, safety), poll, stats (verified), coursemap, "theory + hands-on + practical eval + familiarization" process block, reflect | callout monday: "find the manual box on your lift" |
| m1 | How MEWPs hurt people | 25 | l1 Decide first: four calls (8) · l2 The four killers (10) · l3 Catapult and ejection (7) | decide-first scenario opener, sort (incident → cause bucket: tip-over / fall-ejection / crush-entrapment / electrocution), myth cards, stats, video, kc 3–5 | checklist: "four questions before you go up" |
| m2 | Know your machine: groups, types and the rules | 30 | l1 Decide first: which rules apply? (8) · l2 Group A/B, Type 1/2/3 (12) · l3 Which OSHA rule (10) | **MEWP group/type classifier sort** (illustrated machine cards → 1A/3A/3B/1B/2B buckets or Group then Type), labeled diagram of a boom lift and a scissor lift (match block), table rule map, testout, kc | job aid optional: quick ID card (checklist block ok) |
| m3 | Pre-start inspection and familiarization | 35 | l1 Decide first: Ray skips the walkaround (7) · l2 **Inspection walk: boom lift** (10) · l3 **Inspection walk: scissor lift** (8) · l4 Function test, frequent/annual, familiarization (10) | hotspot scenes `boom-inspect` and `scissor-inspect`, sequence (pre-start order), checkreview (find errors on a filled-out pre-start sheet), dialogue Owen familiarization, kc | **job aid: pre-start inspection checklist** |
| m4 | Plan the lift: the workplace risk assessment | 35 | l1 Decide first: north lot after rain (7) · l2 **Spot the hazard: north lot** (10) · l3 Ground, slope, wind, weather (8) · l4 **Workplace risk assessment scenario** (10) | hotspot `northlot` (rank on), branching scenario (Nina's curtain-wall setup: risk assessment calls), cards myth/truth (wind, slope), poll, kc | **job aid: workplace risk assessment form** |
| m5 | On the platform: fall protection and capacity | 30 | l1 Decide first: Ray ties to the beam (7) · l2 Guardrails, harness, lanyard, platform anchor (10) · l3 **Load/occupants capacity check** (13) | scenario or sort for tie-off points (platform anchor ✔, building beam ✖, guardrail top rail ✖ unless manufacturer anchor, adjacent pole ✖), **capacity check scenario** (people + tools + materials vs. rated load, restricted/unrestricted, extension deck), myth cards (body belt), kc | callout monday: "read the capacity decal out loud" |
| m6 | Driving and positioning: tip-over, crush and entrapment | 35 | l1 Decide first: Dee drives under the duct (7) · l2 **Spot the hazard: atrium** (10) · l3 Travel rules, elevated travel, pothole/curb (8) · l4 Crush, entrapment and secondary guarding (10) | hotspot `atrium`, branching scenario (Dee's overhead approach), sequence (approach to an overhead structure), cards, video, kc | checklist "overhead approach" |
| m7 | Power lines: the 10-foot rule and beyond | 25 | l1 Decide first: the north line (6) · l2 Minimum approach distances (10) · l3 If contact happens (9) | decide-first scenario (Vic + boom near the 13.2 kV line), table of approach distances (verified), sort (safe/unsafe setups), process "if the boom contacts a line", kc | **job aid: power-line clearance card** |
| m8 | Rescue: getting them down | 25 | l1 Decide first: the platform won't come down (6) · l2 Ground controls, emergency lowering, suspended worker (8) · l3 **Rescue clock scenario** (11) | process (rescue plan elements), **clock scenario** (clock: minutes, warnAt) — operator incapacitated at height and/or occupant ejected and suspended from lanyard; labeled ground-control panel; kc | **job aid: MEWP rescue plan** |
| m9 | Leading the lift: one shift at Riverside | 25 | l1 Roles: operator, occupant, supervisor (6) · l2 Crew talk (5) · l3 **Scored capstone** (10) · l4 The practical evaluation + what's next (4) | toolbox (crew talk builder), dialogue crew talks, **scored capstone scenario (~10 decisions, score 10 each, area mN, cite)**, commitment card, download practical eval form | **job aid: operator practical evaluation form** |

Module kc: modules m1–m8 need `kc` with 3–5 questions (m0 and m9 do not).
"Decide first": open most lessons with a choice (mcq, poll, scenario) before the teaching.
Crew talks: dialogue blocks between characters in most modules (Tasha with Ray/Nina/Vic/Dee/Marco/Owen).

## 4. Block schema
Exactly the shared contract (docs/BUILD-SPEC.md §4). Interactive blocks need a course-unique `id` prefixed by module
(`m4-hs-northlot`). Put `narration` on most blocks and `sb: {visual, search, build}` on interactive/visual blocks.
≤60 words per body. Citations only as `<cite>` or `cite:` receipts. There is no MEWP calculator block: the capacity check
is a `scenario` (choices are load plans; feedback shows the arithmetic) — put the Storyline variables in `sb.build`
(e.g. `PlatformLoad = people + tools + materials; Over = PlatformLoad > RatedLoad`). Do not edit player files.

## 5. Exam
`content/exam.js` — same format as fall-protection-cp/content/exam.js (helpers mc/multi/num/seq/hot, `balance`).
`COURSE.setExam({ rules: { pass: 0.8, attempts: 3, criticalRequired: true, count: 35 }, blueprint: { count: 35, critical: 7, pool: 3, areas: { m1: 3, m2: 4, m3: 5, m4: 5, m5: 5, m6: 5, m7: 4, m8: 4 } }, slots: [...] })`.
35 slots × 3 = 105 items; ≥70% scenario stems (Riverside, characters). Critical slots (7):
pre-start inspection & remove from service (m3) · ground conditions/slope (m4) · fall protection anchored to the platform (m5) ·
never exceed rated capacity (m5) · entrapment / secondary guarding / overhead crush (m6) · power-line clearance (m7) · rescue plan (m8).
Pass = 80% (28/35) AND all 7 critical correct. 3 attempts. `meta.examMinutes = 20`.
Hotspot exam items may use only the scene/hazard ids in §8.

## 6. Story world
Riverside Medical Office (same building as the Fall Protection course), now in the **envelope phase**: curtain wall on
the east and north faces from 60-ft telescopic and 45-ft articulating boom lifts; MEP rough-in in the three-story atrium
from 26–32 ft electric scissor lifts working under ductwork, the sprinkler main and bar joists; two atrium skylights set
from a boom reaching over the parapet; the north parking lot slopes toward River Road (about 4°) with soft fill behind
the new curb after two days of rain; an energized 13.2 kV distribution line runs along River Road about 30 ft from the
north face. The owner wants it dried in before the first freeze; glazing is the critical path. 6:30 a.m. huddle.

Crew (ids in content/course.js): **tasha** narrator ("I"), lead hand and the site's MEWP supervisor · **ray** foreman,
28 years in · **dee** second-year apprentice, new to scissor lifts · **marco** superintendent, schedule pressure, responds
to the right argument · **safety** = Jordan, safety manager, signs practical evaluations, owns the rescue plan ·
new: **nina** glazing foreman (curtain-wall sub, runs two booms) · **vic** electrical foreman (atrium scissors; knows the
13.2 kV line) · **owen** rental fleet technician (qualified mechanic; delivers machines, annual inspections, familiarization).

Threads (keep consistent):
- **Ray's beam tie-off** (M1 → M5 → M9): Ray clips his lanyard to the building steel from the boom basket "because it's
  stronger than that little ring". M1: seen. M5: Tasha explains why (the boom moves away from the steel: if the machine
  moves or the boom drops, he is pulled out or left hanging from the building; 1926.453(b)(2)(iv)). M9: he coaches a new
  glazier to the platform anchor.
- **Dee and the duct** (M3 → M6): Dee had only a two-minute walk-through on the scissor. M6: raising while driving under the
  atrium duct, her hands on the controls, the guardrail closes on the duct; the secondary guarding (pressure bar) cuts
  the function. Near miss, nobody hurt. M3 shows the familiarization she should have had (Owen).
- **Nina's north-lot setup** (M4 → M7): boom on the slope after rain, near the line, with a glass unit on the platform.
  Risk assessment fixes it: mats/relocate, wind check (manufacturer limit), spotter, line distance, load.
- **The stuck platform** (M8): Ray at about 40 ft at the curtain wall feels unwell and can't run the controls; Tasha uses the
  ground controls / emergency lowering per the rescue plan. Never graphic.

Tone: peer voice; decide first; citations as receipts; ≤60 words per block; every risk paired with a doable action;
no gore; respect experience (test-outs). Every module ends with something usable Monday.

## 7. Facts (use only these; details and sources in FACTS-VERIFIED.md)
See `docs/aerial-lifts-mewp/FACTS-VERIFIED.md`. Binding decisions from the fact check:
- Cite 1926.453(b)(2) paragraphs as numbered there: (i) daily control test · (ii) authorized persons · (iii) no belting off to
  adjacent structures · (iv) stand firmly on the floor, no sitting/climbing on the edge, no planks/ladders · (v) body belt/lanyard
  attached to boom or basket (since 1998 body belts are prohibited for **fall arrest**, 1926.502(d); a belt is allowed only as restraint —
  course rule: full-body harness + lanyard attached to the platform/manufacturer anchor) · (vi) manufacturer load limits ·
  (vii) brakes, outriggers on pads/solid surface, wheel chocks on an incline · (viii) no moving with workers elevated unless designed for it ·
  (ix) upper and lower controls; lower controls override upper · (x) no climbers · (xi) don't alter insulation · (xii) boom cradled/outriggers stowed before travel.
  Field modification: (a)(2) manufacturer or equivalent entity (e.g. NRTL) certification.
- Scissor lifts are **scaffolds** (1926.451, 1926.452(w), 1926.454 training) per OSHA letters 2000 and Hazard Alert OSHA 3842 (Feb 2016):
  guardrails are the fall protection; 1926.451(g)(1) 10 ft trigger; top rail 38–45 in (after 1/1/2000); riding rules 1926.452(w)(6)
  (surface within 3°, height ≤ 2× base width unless designed/tested, ≤ 1 ft/s). Follow the manufacturer if it provides anchors.
- Power lines: cite **1926.416(a)(1),(a)(3)** (no employee near a circuit unless protected) + **OSHA Aerial Lifts fact sheet / Hazard Alert 3842:
  at least 10 ft from energized lines (up to 50 kV)**. For lines over 50 kV use 1926.600(a)(6) as the related equipment rule
  (10 ft + 0.4 in per kV over 50 kV) and say "call the utility, get the voltage in writing". Subpart CC (crane Table A) excludes aerial lifts
  (1926.1400(c)(5)) — don't cite Table A as binding. Always treat lines as energized until the utility confirms otherwise.
- ANSI: name the standards without edition years (ANSI/SAIA A92.20, A92.22, A92.24; effective June 1, 2020). Group A/B, Type 1/2/3;
  outdoor rated wind 28 mph (12.5 m/s), indoor-only units 0 wind; frequent inspection every 3 months or 150 hours (whichever first);
  annual inspection no later than 13 months after the last. Say "load sensing is required on most new MEWPs". Training records:
  keep at least as long as training is valid (employer policy; Upchurch keeps 4 years). Don't quote ANSI text verbatim.
- Stats you may use: NIOSH — 87 deaths from aerial/scissor lifts 2011–2014, 48 of them falls (all industries, BLS data);
  CPWR — 142 construction deaths and 1,450 injuries 2011–2016 [secondary source].
Builders must not introduce a number that is not in that file. If you need
one, WebSearch a primary source, and add it with its source to your report so the lead adds it to the file.

## 8. Hotspot scenes (content/scenes.js; 1600×900; ids fixed — the exam uses them)
Format as docs/BUILD-SPEC.md §8 (`COURSE.addScene(id, {src, w, h, title, alt, hazards:[{id,x,y,w,h,label,why,fix,cite,severity}], decoys:[…]})`).
Each scene owner writes its scene into its **own file** `content/scenes-<scene>.js`? **No** — the engine loads only
`content/scenes.js`. So: each owner writes the `COURSE.addScene(...)` call into `aerial-lifts-mewp/dev/scenes/<scene>.js`;
the lead concatenates them into content/scenes.js (`node aerial-lifts-mewp/dev/merge-scenes.js`). Art: `assets/art/scene-<scene>.svg`.
Draw scenes with a generator in `aerial-lifts-mewp/dev/scene-gen/<scene>.js` that may `require('../../../tools/scene-gen/lib.js')`
(its `worker()` figure always wears hard hat, hi-vis, glasses, gloves and boots; add a harness when the person is in a boom basket).
- `boom-inspect` (M3; owner m3): 45-ft articulating boom lift, stowed, north lot, pre-start walkaround. Hazards:
  `boom-tire-damage`, `boom-hyd-leak`, `boom-decal-missing` (capacity decal missing on the platform), `boom-gate-tied` (entry gate tied open),
  `boom-anchor-damaged` (lanyard anchorage bent), `boom-estop-broken` (platform e-stop cracked/missing), `boom-manual-missing` (manual box empty),
  `boom-pin-retainer` (missing pin retainer at a boom pivot). Decoys `boom-annual-decal-ok`, `boom-fuel-cap-ok`.
- `scissor-inspect` (M3; owner m3): 26-ft electric slab scissor in the atrium. Hazards: `sc-pothole-guard` (pothole bar bent, won't deploy),
  `sc-rail-pin-missing` (fold-down rail pin missing), `sc-gate-broken` (entry gate won't latch), `sc-charger-cord` (frayed charger cord),
  `sc-arm-crack` (crack at a scissor arm weld), `sc-controls-loose` (platform control box hanging by its cable), `sc-deck-pin` (extension deck lock pin missing).
  Decoys `sc-safety-arm-stowed`, `sc-manual-present`.
- `northlot` (M4; owner m4): outdoor, north face curtain wall; boom lifts on the sloped lot; power line along River Road. Hazards:
  `nl-power-line` (boom tip within 10 ft of the 13.2 kV line), `nl-slope` (lift set up across the slope / chassis visibly out of level),
  `nl-soft-ground` (wheel on soft fill at the new curb, no mats), `nl-tie-beam` (worker clipped to the building steel instead of the platform),
  `nl-overload` (three workers + glass unit + crates on one platform), `nl-wind` (flag and windsock straight out; glass unit acting as a sail),
  `nl-overhead-crush` (operator raising under the entry-canopy steel), `nl-traffic` (delivery truck path under the boom, no barricade).
  Decoys `nl-barricade-ok`, `nl-harness-ok` (worker in another basket clipped to the platform anchor).
- `atrium` (M6; owner m6): three-story atrium, scissor lifts under ductwork, sprinkler main and joists. Hazards:
  `at-overhead-duct` (occupant's head and hands near the duct while raising), `at-climb-rails` (worker standing on the midrail),
  `at-ladder-on-platform` (stepladder on the deck), `at-floor-opening` (lift driving toward an uncovered floor opening / slab step-down),
  `at-drive-debris` (elevated drive over cords and debris), `at-gate-open` (gate propped open), `at-ground-pinch` (worker on the ground reaching into the scissor stack),
  `at-overhang-load` (pipe sticks far past the rails, loading one side). Decoys `at-gate-closed-ok`, `at-spotter-ok`.

## 9. Media wishlist (content/media.js; ids are fixed, missing ids render nothing)
Images: `img_course_hero, img_m0_hero … img_m9_hero, img_exam_hero, img_boom_lift, img_boom_articulating, img_scissor_lift,
img_scissor_indoor, img_vertical_mast, img_curtain_wall, img_glazing, img_power_lines, img_rough_terrain, img_harness,
img_lanyard_platform, img_inspection, img_toolbox_talk, img_atrium_mep, img_skylight, img_ground_mats, img_parking_lot, img_wind_flag`.
Videos: `vid_m1, vid_m2, vid_m3, vid_m4, vid_m5, vid_m6, vid_m7, vid_m8` (+ extras `vid_*_alt`) from OSHA/DOL, NIOSH, CPWR, IPAF,
SAIA, ARA, manufacturers (JLG, Genie, Skyjack), state OSHA plans — verified by oEmbed.
PPE rule: everyone in a boom basket wears a harness with the lanyard to the platform; scissor occupants inside guardrails.
Photos showing a person in a boom basket without a harness/lanyard, or anyone without hard hat/hi-vis/glasses/boots, are
cropped (no people) or rejected.

## 10. Design
Synced player (Upchurch brand). Art palette and stroke per docs/BUILD-SPEC.md §8. Equipment art 400×300; scenes 1600×900.
MEWP colors: boom lift chassis safety orange `#F26B1D` or caution yellow `#FFC629`; scissor deck blue-gray `#4A5B6C` with
yellow scissor stack; ground mats wood `#C89B5C`. No text baked into art except signage/decals (e.g. "CAPACITY 500 LB").

## 11. Outputs (all with COURSE=aerial-lifts-mewp)
`deliverables/aerial-lifts-mewp/`: `MEWP_SCORM12.zip`, `MEWP_Storyboard.docx`, `powerpoint/MEWP_M0…M9_*.pptx`,
`job-aids/*.pdf`, `MEWP_Narration-MP3.zip`, `MEWP_Voice-Auditions.zip`, README.md. Preview: `dist/aerial-lifts-mewp/artifact/`.

### Job aids (aerial-lifts-mewp/jobaids/*.html, using jobaid.css; Letter; owner in brackets)
- `pre-start-inspection-checklist.html` [m3] — boom + scissor, front/back, defect tag-out section.
- `workplace-risk-assessment.html` [m4] — A92.22-style risk assessment form + filled Riverside north-lot example page.
- `power-line-clearance-card.html` [m7] — pocket card: voltage → minimum distance (verified table), what to do on contact.
- `mewp-rescue-plan.html` [m8] — template + filled Riverside example (ground controls, emergency lowering, suspended worker, roles, equipment, times).
- `operator-practical-evaluation.html` [m9] — A92.24-style practical evaluation + familiarization record (per make/model), evaluator signature.
Each module's `jobAids: [{title, file, pdf: 'jobaids/pdf/<name>.pdf', desc}]` and a `download` block near the end.
