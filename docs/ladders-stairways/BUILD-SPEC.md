# Ladders & Stairways Competent Person — Build Spec (course contract)

# v2 (Nov 30 2026) — CLIENT CHANGE: competent person level

The client redirected the course to **Ladders & Stairways Competent Person** (same folder, file prefix and preview URL).
**This section overrides §1–§5, §10 and §11 below wherever they differ.** §6–§9 (characters, facts, scenes, art) still apply.

**Learner = the competent person** (foreman / lead hand) who plans access, approves, corrects or stops the crew's use of ladders
and stairways, inspects ladders, trains the crew (1926.1060) and keeps the record — not the worker climbing. Every lesson,
scenario, sort, knowledge check and exam item is asked from that seat: "Do you approve this setup, send it back, or stop the
work?" Keep the decide-first strategy, Tasha's first-person voice, ≤60 words per body, `<cite>` receipts, Monday deliverables.
Tasha is the newly designated CP; Ray tests her authority; Nate (sub foreman) pushes schedule; Marco pushes the owner date.

**Modules (75 min incl. exam 10):**
| id | title | min | CP focus | Monday |
|---|---|---|---|---|
| m1 | Your authority and the access plan | 15 | 1926.32(f) existing + predictable hazards, authority for prompt corrective measures; access plan 1051(a) 19 in, (a)(1) spiral, (a)(2) double-cleat/two ladders at 25+ or two-way, (a)(3)–(4) clear access, (b) protection before work; selection call (duty rating, Type I or better = Upchurch policy*, nonconductive (b)(12)) | Access-plan card |
| m2 | Auditing stairways | 15 | What the CP checks and when: temporary vs permanent, 1052(a)(1) landings, (a)(4) doors, (a)(5) pans secured, (a)(6)–(7) projections/slippery, (b)(1)–(3) pan stairs filled/temporary treads, (c)(1) rails at 4+ risers/>30 in, (c)(3) 36 in, (c)(6) 30–37 in, (c)(11) 3 in, (c)(12) landing guardrails; hotspot `stair` as audit | Stairway audit checklist |
| m3 | Approve the setup, or send it back | 20 | Hotspot `ladders` as a CP walk with approve / send back / stop; 1:4, 3 ft or grab device, secured, footing, doorways, stepladder top, conductive near power; fixed ladders ≥24 ft (a)(19), (a)(18), (a)(24) 42 in; correcting a sub's crew | Access-plan card (setup approval side) |
| m4 | Inspect, tag out, train and stop work | 15 | (b)(15) periodic + after any occurrence; (b)(16)–(17) tag "Do Not Use" and withdraw; (b)(18) repairs; inspection log; 1060(a)(1)(i)–(v) training by a CP, (b) retraining; the record; stop work under schedule pressure (Marco/Nate) | Inspection checklist + tag-out log; training record + talk |

*Upchurch policy line "Type I or better on our jobs" stays, labeled in docs as **company policy for the client to confirm**.

**Exam:** 15 of 45 (pools of 3), areas m1 3 · m2 4 · m3 5 · m4 3. Critical (3), all CP decisions: **x05** (m2) a stairway without
required rails/unfilled pans is in use → close it/correct before use; **x09** (m3) approve or reject an extension-ladder setup to a
landing (3 ft / grab device, 1:4, secured); **x14** (m4) defective ladder found → tag "Do Not Use", withdraw, log. Also cover:
inspection after an occurrence, training must be by a CP (+ topics, retraining), stop/correct unsafe access by a sub under schedule
pressure. Answer positions spread (balance()). Cites only from §7.

**Field verification by the safety manager before designation (7 items in course.js meta.fieldVerification).**

**Job aids (`ladders-stairways/jobaids/`):**
| file | content |
|---|---|
| `access-plan-card.html` (replaces ladder-pocket-card) | Front: access plan for a work area (19 in, points of access, 25+/two-way, protection before work, ladder selection incl. duty table and policy line). Back: setup approval checks (1:4 table, 3 ft/grab device, secured, footing, doorways, power, stepladders, fixed ladders ≥24 ft) with approve / send back / stop. |
| `stair-ladder-walk-checklist.html` → retitle **Stairway audit checklist** | CP audit of each stairway + corrective-action log. |
| `ladder-pre-use-inspection.html` → retitle **CP ladder inspection checklist + tag-out log** | Periodic / after-occurrence inspection, tag-out steps, Do Not Use tag, inspection & tag-out log. |
| `ladder-talk-training-record.html` | Crew training record (1060(a)(1)(i)–(v), trainer = CP) + 10-minute talk script + retraining triggers. |
| `field-verification-signoff.html` (new) | One page: the 7 observed CP tasks, observed/pass/redo, date, safety manager + candidate signatures, employer authority statement (1926.32(f)). |


Course folder `ladders-stairways/` · branch `claude/course-ladders-stairways` · `meta.filePrefix` `Ladders-Stairways`.
Follows the reference contract in `docs/BUILD-SPEC.md` (block schema §2–§5, design §10) unless this file says otherwise.
Every build tool runs with `COURSE=ladders-stairways`.

---------------------------------------------------------------------------------------------------
## 1. Audience, time, standards

- **Audience:** every field worker who uses ladders and stairways at Upchurch, plus the foremen and competent persons who
  must train them (1926.1060(a)(1): training by a competent person) and inspect ladders (1926.1053(b)(15)).
  Two tracks in one course: all content for everyone; "Foreman" callouts (`variant: 'tip'`, title starts "Foreman:") carry
  the train-and-inspect duties.
- **Time:** 75 minutes = M1 15 + M2 15 + M3 20 + M4 15 + exam 10. Mobile-first (phone in a truck).
- **Standards:** federal OSHA 29 CFR 1926 Subpart X (1926.1050–.1053, .1060); 1926.32(f); ANSI A14 duty ratings.
  Subpart M only where Subpart X points to it (landing guardrails 1926.1052(c)(12), roof hatch hole 1926.501(b)(4)).
- **Delivery:** SCORM 1.2 (HTML5 player), storyboard .docx, facilitator .pptx per module, job-aid PDFs, narration MP3s.

## 2. Objectives (course level)
1. Decide when a stairway or ladder is required and how many access points a crew needs (1051).
2. Pick the right ladder: type, length, duty rating, conductive vs nonconductive (1053(a)(1), (b)(3), (b)(4), (b)(12); ANSI A14).
3. Recognize stairway hazards: missing stair rails/handrails, unprotected landings, unfilled pan stairs, door swing (1052).
4. Set up and climb a ladder correctly: 1:4, 3 ft above the landing or secured with a grab device, level and stable footing,
   secured against displacement, doorways barricaded, stepladder rules, face the ladder, one hand always, no loads (1053(b)).
5. Inspect ladders and remove defective ones with a "Do Not Use" tag; know when fixed ladders need fall protection (1053(a)(18)–(19), (b)(15)–(17)).
6. (Foremen) Train the crew as a competent person and know when to retrain (1060).

## 3. Modules (minutes add to 65 + exam 10 = 75)

| id | title | min | lessons (min) | Monday deliverable |
|---|---|---|---|---|
| m1 | Getting up there: access and the right ladder | 15 | l1 Decide first: the 7:05 delivery (5) · l2 When you need a stair or ladder (5) · l3 Pick the ladder (5) | Ladder setup & selection pocket card |
| m2 | Stairways: rails, landings and pan stairs | 15 | l1 Decide first: Stair 2 at 6:40 (5) · l2 Rails, landings, doors (5) · l3 Pan stairs and temporary treads (5) | Stairway & ladder walk checklist |
| m3 | Set it up right, climb it right | 20 | l1 Decide first: Level 2 ladder walk (hotspot) (6) · l2 The 1:4 rule and 3 ft above (drag) (5) · l3 Stepladders, doorways, power (5) · l4 Climbing (4) | Pocket card (setup side) |
| m4 | Inspect, tag out and train the crew | 15 | l1 In service or tag out (sort) (5) · l2 Fixed ladder to the roof hatch (3) · l3 The crew talk (branching) + KC (7) | Pre-use ladder inspection job aid; ladder talk & training record |

Activities per module (minimum):
- **M1** decide-first scenario opener (Nate's crew of 14 + electricians, one ladder at the mezzanine), poll, 19-inch rule sort
  ("needs a stair or ladder?"), double-cleat / two-ladder decision mcq, ANSI duty-rating calculator-style mcq (worker 210 lb + tools
  + material vs Type I/II), ladder-type tabs (step, extension, fixed, job-made double-cleat), myth/field-truth cards, test-out,
  field-check, Monday callout + download, KC (3–4).
- **M2** decide-first scenario (Dee wants to carry studs up unfilled pan stairs), **hotspot `stair`** scene, labeled diagram of
  stair rail vs handrail heights (art `m2-stair-rails.svg`), sort (stairway compliant / fix before use), myth cards, field-check,
  Monday + download, KC.
- **M3** **hotspot `ladders`** scene (decide-first), **match drag** on `m3-ladder-setup.svg` (1:4 base, 3 ft extension, secured top,
  level footing, clear area), "set the base" quick-math mcqs (working length 16 ft → base 4 ft; 20 ft → 5 ft), process (5 steps of
  extension-ladder setup incl. the elbow/arm test as a field habit, not a rule), stepladder rules cards, doorway & energized-parts
  scenario with clock (Rosa at the panel), sequence (climbing), quote/dialogue, field-check, Monday, KC.
- **M4** **sort "In service / Tag it out"** with equipment art (`equip-*.svg`), checkreview of an inspection log, fixed ladder to
  roof hatch text + mcq (24 ft rule), **branching crew talk** scenario (Tasha trains Dee and Nate's new hire, Ray pushes back),
  toolbox talk builder, commitment card, two downloads, KC.

## 4. Exam blueprint (content/exam.js)
`COURSE.setExam({ rules: { pass: 0.8, attempts: 3, criticalRequired: true, count: 15 }, blueprint: { count: 15, critical: 3, pool: 3,
areas: { m1: 3, m2: 4, m3: 5, m4: 3 } }, slots: [...] })` — 15 slots × 3 interchangeable questions = 45 items. Slot ids `x01`–`x15`.
Critical (3): **x05** (m2) stair rail/handrail required at 4+ risers or > 30 in rise · **x09** (m3) extension ladder to a landing:
3 ft above or secured + grab device, at 1:4 · **x14** (m4) defective ladder: tag "Do Not Use" and withdraw.
Scenario stems (Riverside, characters) for ≥ 11 slots. Include ≥ 2 numeric (1:4 base distance), ≥ 1 sequence, ≥ 2 hotspot
(scenes `stair`, `ladders`), ≥ 2 multi. Pass 80% (12/15) AND all critical. `meta.examMinutes = 10`.

## 5. Story beats (Riverside, interior finish phase)
- Building topped out; roof membrane done. Interior: drywall (Nate's crew, 12 + 2 new hires) Levels 1–3, MEP rough-in Level 4
  (Rosa, electricians; plumbers; sprinkler fitters). Stair 1 permanent and complete. **Stair 2: steel pan stairs, concrete fill
  not poured** (scheduled next week). Roof access by a **fixed ladder (about 12 ft climb) to a roof hatch** above Level 4.
  A **mezzanine mechanical platform** on Level 2 (8 ft up) reached by an extension ladder.
- M1: 7:05 a.m. delivery — 14 drywallers + 6 electricians need the Level 2 mezzanine; only one single ladder. Nate: "They'll
  take turns." (Need: double-cleated ladder or two ladders at 25+ or two-way traffic; at 20 people here two-way traffic is the
  trigger.) The 19-inch rule: the step-down from the loading dock (24 in) has no stair; a 16 in curb does not need one.
- M2: Stair 2. Dee carries studs up the unfilled pans; one side of the flight has no stair rail (rail removed for a delivery);
  landing at Level 3 has an open side; a door at the Level 2 landing swings across it. Tasha closes it and gets wood treads fitted.
- M3: Level 2 ladder walk (hotspot). Nate's guy on the top cap of a 6 ft stepladder; a folded stepladder leaned against a wall;
  extension ladder to the mezzanine 1 ft short of the landing, not tied; ladder in front of the corridor door; aluminum extension
  ladder by an open electrical panel (Rosa stops it); Dee climbing with a box of fittings in one hand. Ray: "I've used a
  stepladder folded my whole life."
- M4: Tasha inspects the ladder rack, tags two out; Ray wants to "tape the split rail". Fixed ladder to the roof hatch: hatch
  is a hole when open (guard it). Crew talk: Tasha trains Dee and Nate's new hire (Jules, unnamed narrator line ok) — branching.
- Tone, voice and rules: docs/BUILD-SPEC.md §6 (peer voice, decide first, ≤60 words, receipts, action for every risk, no gore).

## 6. Characters (content/course.js)
| id | name | role | voice (voices.json) |
|---|---|---|---|
| tasha | Tasha | Lead hand, competent person, **narrator** ("I") | af_heart |
| ray | Ray | Foreman, 28 years in; "it's always been fine" | am_fenrir |
| dee | Dee | Second-year apprentice | af_bella |
| marco | Marco | Superintendent | am_michael |
| nate | Nate | Drywall foreman (sub), crew of 12; yellow hat. look base marco | am_onyx |
| rosa | Rosa | Journeyman electrician; orange hat. look base dee | af_sarah |
| safety | Jordan | Safety manager (signs field verification) | am_eric |
| narrator | Crew | generic | am_liam |

## 7. Verified facts (use exactly these; cite with `<cite>` in feedback)
Source: 29 CFR 1926 Subpart X text as published on osha.gov (mirror of the CFR; eCFR host unreachable from the build
container), read Nov 29 2026. "Three points of contact" is NOT in the regulation: present it as the field habit that
satisfies 1053(b)(20)–(22) (face the ladder; at least one hand; no load that could cause a fall).

**1926.1050 scope & definitions**
- (a) Applies to all stairways and ladders used in construction, alteration, repair (incl. painting/decorating) and demolition.
  Ladders used on or with scaffolds: additional rules in Subpart L. Excludes integral components of Subpart CC equipment.
- (b) Defined: cleat; double-cleat ladder (center rail, for simultaneous two-way traffic); job-made ladder; fixed ladder;
  portable ladder; point of access; stairrail system; handrail; maximum intended load; single-rail ladder; lower levels;
  riser height; tread depth; nosing; step stool; extension trestle ladder.
- Unprotected sides and edges: stairway side with no stairrail or wall ≥ 36 in high; landing/ladder platform edge with no wall
  or guardrail ≥ 39 in high.

**1926.1051 general**
- (a) Stairway or ladder required at every personnel point of access with a **break in elevation of 19 in or more**, unless a
  ramp, runway, sloped embankment or personnel hoist is provided.
- (a)(1) **Spiral stairways that will not be a permanent part of the structure shall not be provided.**
- (a)(2) **Double-cleated ladder or two or more separate ladders** when ladders are the only access/exit for **25 or more
  employees**, or when a ladder serves **simultaneous two-way traffic**.
- (a)(3) Single point of access: keep it clear; if work/equipment restricts it, provide and use a second point of access.
- (a)(4) Two or more points of access: keep at least one clear.
- (b) Install all stairway and ladder fall protection systems **before** employees begin the work that needs them.

**1926.1052 stairways**
- (a)(1) Temporary stairways: landings ≥ 30 in (direction of travel) × ≥ 22 in wide at every **12 ft or less** of vertical rise.
- (a)(2) Stairs 30°–50° from horizontal. (a)(3) Riser height and tread depth uniform in each flight; variation ≤ **¼ in**.
- (a)(4) Door or gate opening directly onto a stairway: provide a platform; the door swing must not reduce the platform's
  effective width to **less than 20 in**.
- (a)(5) Metal pan landings and treads secured in place before filling. (a)(6) Free of hazardous projections (protruding nails).
  (a)(7) Slippery conditions eliminated before use.
- (b)(1) **Pan stairs: no foot traffic** (except for stair construction) unless pans are temporarily fitted with **wood or other
  solid material at least to the top edge of each pan**. (b)(2) Skeleton metal stairs: no use until secured temporary treads and
  landings cover the full area. (b)(3) Temporary treads: wood or other solid material, full width and depth.
- (c)(1) **4 or more risers or rising more than 30 in, whichever is less:** at least **one handrail** and **one stairrail system
  along each unprotected side or edge**.
- (c)(2) Winding/spiral: handrail offset so nobody walks where the tread is < 6 in wide.
- (c)(3)(i) Stairrails installed after March 15, 1991: **≥ 36 in** from top of rail to tread surface at the forward edge (nosing line).
- (c)(4) Midrails, screens, mesh or balusters between top rail and steps; balusters/openings ≤ 19 in apart/wide.
- (c)(5) Handrails and stairrail top rails withstand **200 lb** within 2 in of the top edge, downward or outward.
- (c)(6) **Handrail height 30–37 in** (from upper surface of handrail to tread surface in line with the riser face at the tread's
  forward edge). (c)(7) Stairrail top edge that also serves as handrail: 36–37 in.
- (c)(8) Surfaced against punctures/snags; (c)(9) adequate handhold; (c)(10) ends not a projection hazard.
- (c)(11) Temporary handrails: ≥ **3 in** clearance from walls, stairrails and other objects.
- (c)(12) Unprotected sides and edges of **stairway landings: guardrail systems** (Subpart M criteria: 42 in ± 3).

**1926.1053(a) ladders, construction**
- (a)(1) Self-supporting portable: ≥ **4×** maximum intended load (Type IA metal/plastic **3.3×**); non-self-supporting: ≥ 4×
  (IA 3.3×), tested at 75½° from horizontal; fixed: two 250-lb loads between consecutive attachments, each rung 250 lb.
- (a)(3)(i) Rungs/cleats/steps **10–14 in** apart center to center (portable and fixed); step stools 8–12 in; extension trestle
  base 8–18 in, extension section 6–12 in.
- (a)(4) Clear width between side rails: fixed ≥ 16 in; portable ≥ **11½ in**.
- (a)(7) Ladders not tied or fastened together to make longer sections unless designed for it.
- (a)(8) Stepladders: a metal spreader or locking device. (a)(10) Two or more ladders to an elevated area: offset with a landing.
- (a)(12) Wood ladders: no opaque coating except identification/warning labels on one face of one side rail.
- (a)(18) Climb < 24 ft but top > 24 ft above lower levels: cage, well, ladder safety device or SRL.
- (a)(19) **Total length of climb ≥ 24 ft**: fixed ladders equipped with (i) ladder safety devices; or (ii) self-retracting
  lifelines and rest platforms at intervals ≤ 150 ft; or (iii) a cage or well, and multiple ladder sections each ≤ 50 ft.
  (Current text as published; no amendment note on (a)(19).)
- (a)(24) Fixed ladder side rails extend 42 in above the access level/landing (through or side-step).

**1926.1053(b) use**
- (b)(1) Portable ladder to an upper landing: side rails **≥ 3 ft above the landing**; if not possible, secure the top to a rigid
  support that won't deflect and provide a grasping device (e.g., grabrail).
- (b)(2) Free of oil, grease, slipping hazards. (b)(3) Not loaded beyond max intended load or **manufacturer's rated capacity**.
- (b)(4) Used **only for the purpose for which designed** (basis for: no folded/leaned stepladder; no ladder as a plank or brace).
- (b)(5)(i) Non-self-supporting: horizontal distance top support → foot ≈ **¼ of the working length** (1:4; ≈ 75½°).
  (b)(5)(ii) Wood job-made ladders with spliced rails: 1/8. (b)(5)(iii) Fixed ladders: pitch ≤ 90°.
- (b)(6) **Stable and level surfaces** unless secured. (b)(7) Slippery surfaces: secured or slip-resistant feet (feet are not a
  substitute for care in placing/lashing).
- (b)(8) In **passageways, doorways, driveways** or where traffic can displace them: **secure the ladder or barricade**.
- (b)(9) Area around **top and bottom kept clear**. (b)(10) Both rails at the top supported equally.
- (b)(11) Not moved, shifted or extended while occupied.
- (b)(12) **Nonconductive side rails** if the worker or ladder could contact exposed energized electrical equipment.
- (b)(13) **Top or top step of a stepladder not used as a step.** (b)(14) Rear cross-bracing not climbed unless designed for it.
- (b)(15) **Inspected by a competent person** for visible defects periodically and after any occurrence that could affect safe use.
- (b)(16) Portable ladders with structural defects (broken/missing rungs, cleats or steps; broken or split rails; corroded
  components; other faulty components): **immediately marked defective or tagged "Do Not Use"** and **withdrawn from service**
  until repaired. (b)(17) Fixed ladders: same, by tag, marking or blocking. (b)(18) Repairs restore original design criteria.
- (b)(19) **Single-rail ladders shall not be used.** (b)(20) **Face the ladder** going up or down. (b)(21) **At least one hand**
  grasping the ladder while moving. (b)(22) **No object or load that could cause loss of balance.**

**1926.1060 training**
- (a) Training program for each employee using ladders and stairways, as necessary. (a)(1) **Trained by a competent person** in:
  (i) nature of fall hazards in the work area; (ii) erecting, maintaining, disassembling the fall protection systems used;
  (iii) proper construction, use, placement and care in handling of all stairways and ladders; (iv) maximum intended
  load-carrying capacities of ladders used; (v) the standards in Subpart X. (b) **Retraining as necessary** to maintain knowledge.
- Competent person 1926.32(f): identifies existing and predictable hazards and is authorized to take prompt corrective measures.

**ANSI A14 duty ratings** (A14.1 wood, A14.2 metal, A14.5 fiberglass): rating = person + clothing/PPE + tools + materials.
Type IAA special duty 375 lb · Type IA extra heavy duty 300 lb · Type I heavy duty 250 lb · Type II medium duty 225 lb ·
Type III light duty 200 lb (household; do not use on our jobs). Upchurch rule for the course: Type I or better; Type IA for trades
carrying material. Type IAA (375 lb) exists for metal (A14.2) and fiberglass (A14.5); wood (A14.1) lists IA–III.
Extension ladder overlap: sources disagree by length band — teach "follow the overlap on the ladder's label; typically at least
3 ft on common lengths". Do not teach a band table. 1:4 ≈ 75.5° from horizontal (ANSI A14 set-up pitch; 1053(a)(1)(ii) test angle).
OSHA Portable Ladder QuickCard (OSHA 3246): base ¼ of working length out; extend 3 ft above the support; don't stand on the top
three rungs of an extension ladder (QuickCard practice, not a 1926 rule). Elbow/arm test = field habit (NIOSH "anthropometric
method"), not a regulation.

### 7a. Statistics (lead fills after verification; content builders: use only what is listed here)
Only these, with these source lines:
- About **20% of workers' fall injuries involve ladders**; among **construction workers ~81%** of fall injuries treated in US
  emergency departments involve a ladder; **113** ladder-fall deaths in 2011, **57%** in construction. Source: CDC MMWR 63(16),
  "Occupational Ladder Fall Injuries — United States, 2011" (2014).
- **About 1 in 4** fatal falls to a lower level in private construction involved ladders (24%, 2011–14). Source: BLS TED 2016.
- **423** construction deaths from falls, slips and trips in 2023 (38.5% of construction deaths). Source: BLS TED 2025.
- **Ladders (1926.1053) is in OSHA's Top 10 most-cited standards: #5 in FY2026 (preliminary, Oct 2025–Aug 2026);** #3 in FY2025.
  Source: osha.gov/top10citedstandards. Do not quote citation counts.
Videos verified via oEmbed (for media builder): GuPdykagKMg "OSHA 5 Things to Know about Ladder Safety" (USDepartmentofLabor);
sWuOBu3GjHw "Single and Extension Ladder Safety" (AmericanLadderInst); tcsdVup8NzA "Stepladder Safety" (AmericanLadderInst);
jeeKSlteKZY "Safe Ladder Use In Construction" (CPWR); 5QY8MKxehmQ "Don't Fall For It" (CPWR); XiG2UHC8R7w "Ladder Safety"
(Oregon OSHA). No official stairway video found.

## 8. Scenes (content/scenes.js) — ids are fixed; the exam references them
Art style: docs/BUILD-SPEC.md §8 (flat, 1600×900, palette, PPE on every figure — only the taught hazard is missing).
Generator: write a course-local generator in `ladders-stairways/dev/scene-gen/` that `require`s `../../../tools/scene-gen/lib.js`
(do NOT edit tools/). Output to `ladders-stairways/assets/art/`.

**`stair`** — `assets/art/scene-stair.svg`, "Stair 2, 6:40 a.m." Steel pan stair, two flights with a mid landing, Level 2 door.
- hazards: `pan-unfilled-in-use` (worker on empty pans, sev 3, 1052(b)(1)); `stairrail-missing` (open side, no stairrail, 4+
  risers, sev 3, 1052(c)(1)); `handrail-missing` (no handrail either side on lower flight — may be same flight, other side, sev 2,
  1052(c)(1)(i)); `landing-edge-open` (Level 3 landing side, no guardrail, sev 3, 1052(c)(12)); `door-swing-landing` (door swings
  over the landing/top step with no platform, sev 2, 1052(a)(4)); `stair-materials` (stud bundle and cords stored on treads, sev 1,
  1051(a)(3) / 1052(a)(6)–(7)).
- decoys: `stairrail-good` (other flight: stairrail with midrail, 36 in), `pan-wood-filled` (pans fitted with wood to top edge).

**`ladders`** — `assets/art/scene-ladders.svg`, "Level 2, 9:15 a.m." Drywall interior, mezzanine platform, corridor door, panel.
- hazards: `step-top-cap` (worker standing on top cap of 6 ft stepladder, sev 3, 1053(b)(13)); `step-folded-leaning` (closed
  stepladder leaned on a wall and climbed, sev 2, 1053(b)(4)); `ext-short-landing` (extension ladder to the mezzanine, rails end
  below/at the landing, not tied, sev 3, 1053(b)(1)); `ladder-doorway` (ladder in front of corridor door, no lock/barricade, sev 2,
  1053(b)(8)); `metal-near-panel` (aluminum extension ladder next to an open energized panel, sev 3, 1053(b)(12)); `carry-load`
  (Dee climbing with a box in one hand, sev 2, 1053(b)(21)–(22)); `base-unstable` (ladder feet on a pile of drywall offcuts/bucket,
  sev 2, 1053(b)(6)); `broken-rung` (ladder in use with a cracked rung, sev 2, 1053(b)(16)).
- decoys: `ext-good` (fiberglass extension, 1:4, 3 ft above, tied), `step-good` (fully open, locked, worker below the second step
  from the top, facing the ladder).

Scene object fields (per docs/BUILD-SPEC.md §8): `{ src, w:1600, h:900, title, alt, hazards:[{id,x,y,w,h,severity,label,why,fix,cite}], decoys:[{id,x,y,w,h,label,why}] }`.
Voice of `why`/`fix`: Tasha, peer, ≤ 30 words each, `fix` is a doable action.

## 9. Art & media files (fixed names — builders reference these)
**Diagrams/equipment (art builder, `assets/art/`):**
- `riverside-interior.svg` — cutaway of Riverside in interior finish phase; markers for M1 `labeled` (Stair 1, Stair 2 pan
  stairs, Level 2 mezzanine, Level 4 MEP, roof hatch & fixed ladder, loading dock step).
- `m1-ladder-types.svg` — step ladder, extension ladder, fixed ladder, job-made double-cleat ladder, side by side, labeled by letter only.
- `m1-duty-label.svg` — a ladder duty-rating label (Type IA, 300 lb) as a sticker (signage text allowed).
- `m2-stair-rails.svg` — stair section elevation: handrail 30–37 in, stairrail 36 in, midrail, landing guardrail 42 in, nosing line,
  rise > 30 in / 4 risers bracket. Used by M2 `labeled`/`match`; no numbers baked in (the tags carry them).
- `m3-ladder-setup.svg` — extension ladder against a mezzanine edge: base distance, working length, 3 ft extension, tie-off at
  top, level footing, clear zone; drop targets at known % positions (document them in a comment at the top of the SVG:
  `<!-- targets: t-ratio x,y; t-ext x,y; t-tie x,y; t-foot x,y; t-clear x,y; t-length x,y -->`).
- `m3-stepladder.svg` — open stepladder with "do not stand" top cap and top step, spreaders locked, rear cross-bracing.
- `m4-roof-hatch.svg` — fixed ladder from Level 4 to a roof hatch, hatch open with railing, ~12 ft climb.
- Equipment items for the M4 sort (400×300 each): `equip-ladder-good.svg`, `equip-ladder-broken-rung.svg`,
  `equip-ladder-split-rail.svg`, `equip-ladder-missing-foot.svg`, `equip-ladder-bent-rail.svg`, `equip-step-loose-spreader.svg`,
  `equip-ladder-no-label.svg`, `equip-ladder-paint.svg` (wood ladder painted opaque), `equip-ladder-mud.svg` (drywall mud on
  rungs — clean, then in service), `equip-ladder-corroded.svg`.
- `m4-talk.svg` — Tasha and crew at a ladder rack (toolbox talk illustration, everyone in PPE).

**Media (media builder, `content/media.js`, `assets/img/`, `assets/video/`, `assets/CREDITS.md`):**
images `img_course_hero, img_m1_hero, img_m2_hero, img_m3_hero, img_m4_hero, img_exam_hero, img_stepladder, img_ext_ladder,
img_fixed_ladder, img_stairway, img_pan_stairs, img_ladder_inspect, img_toolbox_talk, img_drywall` (licensed photos, PPE rule).
videos `vid_m1, vid_m2, vid_m3, vid_m3_step, vid_m4` (YouTube via oEmbed; credible channels). A missing id renders nothing —
builders may reference any wishlist id; the media builder fills what it can and reports gaps.

## 10. Job aids (`ladders-stairways/jobaids/*.html`, print CSS `jobaid.css`, PDFs → `jobaids/pdf/`)
| file | module | content |
|---|---|---|
| `ladder-pocket-card.html` | M1, M3 | Front: when you need a ladder/stair (19 in), pick the ladder (types, duty table IAA–III, nonconductive near power). Back: setup (1:4 table by working length, 3 ft above, secure, level, clear, doorways), stepladder rules, climbing. |
| `stair-ladder-walk-checklist.html` | M2 | Competent person walk: stairways (rails, handrails, landings, pans filled, door swing, clear), ladders (setup, condition, access points, 25+/two-way), corrective action log. |
| `ladder-pre-use-inspection.html` | M4 | Pre-use inspection for portable step/extension ladders + tag-out steps ("Do Not Use", withdraw, tell CP) + periodic CP inspection log. |
| `ladder-talk-training-record.html` | M4 | 10-minute ladder & stairway talk script for foremen (covers 1060(a)(1)(i)–(v)) + training record (name, date, trainer = competent person, topics, observed setup) + retraining triggers. |
Module `jobAids` entries: `{ title, file: 'jobaids/<f>.html', pdf: 'jobaids/pdf/<f>.pdf', desc }`.

## 11. File ownership (parallel builders write only their files)
| builder | files |
|---|---|
| lead | content/course.js, docs/ladders-stairways/*, voices.json, integration, builds, commits |
| media | content/media.js, assets/img/*, assets/video/*, assets/CREDITS.md |
| scenes | dev/scene-gen/*, assets/art/scene-*.svg, content/scenes.js |
| art | assets/art/ (all non-scene SVGs listed in §9), dev/art-gen/* |
| m1, m2, m3, m4 | content/mN.js only |
| exam | content/exam.js |
| job aids | jobaids/*.html (not jobaid.css) |
Shared player files in the course folder are synced copies — never edit (`node tools/sync-engine.js ladders-stairways`).
Validate: `COURSE=ladders-stairways node tools/validate.js mN`.
