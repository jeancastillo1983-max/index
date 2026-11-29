# Silica Competent Person — Build Spec (course contract)

Course folder `silica-cp/` · branch `claude/course-silica-cp` · `meta.filePrefix` `Silica-CP` · 75 minutes incl. a 10-minute exam.
This spec follows the reference contract in `docs/BUILD-SPEC.md` (block schema §2–§5, design §10, outputs §11 are
identical — read them there). This file holds what is specific to this course: §1 objectives, §2 modules and minutes,
§3 activities per module, §4 file ownership, §5 exam blueprint, §6 story world, §7 verified facts, §8 scenes,
§9 media wishlist, §10 job aids, §11 voices.

Build every tool with `COURSE=silica-cp`. Validate with `COURSE=silica-cp node tools/validate.js <ids>`.

---------------------------------------------------------------------------------------------------
## 1. Audience and objectives

Audience: foremen and lead hands designated as the competent person (CP) who implements the employer's written
silica exposure control plan (ECP) under 29 CFR 1926.1153(g)(4). Federal OSHA only. Experienced trades people:
respect experience, use test-outs, no lectures. Mobile-friendly (≤60 words per block body).

By the end the learner can:
1. Explain why respirable crystalline silica (RCS) matters (silicosis, lung cancer, COPD, kidney disease) and that the
   dangerous dust is the dust you can't see; state the PEL (50 µg/m³) and action level (25 µg/m³), 8-hour TWA.
2. Describe the CP's role: frequent and regular inspections of job sites, materials and equipment to implement the ECP,
   with authority to take prompt corrective measures.
3. Match a task and tool to its Table 1 row: the required engineering/work-practice controls and the respirator (APF)
   for ≤4 hr and >4 hr per shift, indoors vs outdoors, and apply the multi-task 4-hour rule.
4. Recognize when Table 1 isn't fully and properly implemented (or the task isn't listed) and the alternative
   exposure-assessment route (PEL, performance or scheduled monitoring) applies.
5. Check an ECP for its required elements and keep it current; run the daily inspection; stop dry sweeping and
   compressed-air cleanup; restrict access and protect bystanders, including from other employers' dust.
6. Lead the crew and subs: handle refusal of controls under schedule pressure; know when medical surveillance is
   triggered (respirator 30+ days/year), the respirator program link (1910.134), training (1926.1153(i) + HazCom) and records.

---------------------------------------------------------------------------------------------------
## 2. Modules and minutes (total 75)

| id | title | min | build |
|---|---|---|---|
| m1 | The dust you can't see | 15 | Rise + Storyline |
| m2 | Table 1: match the task to the controls | 20 | Storyline |
| m3 | The written plan and the daily walk | 15 | Storyline + Rise |
| m4 | Leading the crew: subs, respirators, medical, training | 15 | Storyline |
| exam | Final assessment | 10 | LMS / Storyline quiz |

Lesson minutes inside a module must add up to the module minutes. 3 lessons per module is typical (5–8 min each).
Module m1 also does the course orientation (character intro, course map, how the course works).
Every module 1–4 has `kc` (knowledge check, 3–4 MCQ) and at least one `monday` callout + a job aid or script.

---------------------------------------------------------------------------------------------------
## 3. Activities per module (required — builders may add more)

**m1 The dust you can't see (15)** — owner: M1 builder
- l1 "Decide first: what's in the air at 7:05" (~5): hero; `poll` or `mcq` decide-first ("Sal's core rig is running wet, the
  floor looks clean. Is anyone over the action level?" — answer: you can't tell by looking); `charintro` (tasha, ray, dee,
  marco, safety, sal, wes); `coursemap`; Tasha quote; `testout` that skips l2 for experienced CPs (3 Qs: PEL/AL, CP role, scope).
- l2 "What the dust does" (~5): health effects plainly, no gore (`tabs` or `accordion`: silicosis, lung cancer, COPD,
  kidney disease, TB risk); `stats` with verified numbers only (§7); "dust you can't see" message (respirable particles —
  the visible cloud is the big stuff; the harmful particles are too small to see and hang in the air); Ray's "40 years and
  never had a problem" thread starts (he coughs; quote); `cards` mode `myth` (≥5 myth/field-truth cards: "If I can't see
  it, it's fine", "Outside the wind takes care of it", "Wet cutting means no respirator ever", "A dust mask from the
  truck is a respirator", "Only sandblasters get silicosis", "Short jobs don't count"…).
- l3 "Your job as the CP" (~5): scope (the standard applies unless exposure stays below 25 µg/m³ under any foreseeable
  conditions), PEL/AL, the CP definition ("existing and foreseeable" hazards + authority to take prompt corrective
  measures), what "frequent and regular inspections of job sites, materials and equipment" looks like; the two routes
  (Table 1 vs. exposure assessment) as a simple `process` or `table` preview; `reflect`; `monday` callout; `kc`.
- Job aid: none required (optional: "Silica in 60 seconds" crew card). `download` the Table 1 card is in m2.

**m2 Table 1: match the task to the controls (20)** — owner: M2 builder
- l1 "Decide first: which row is this?" (~6): opener `mcq` (Sal's handheld saw indoors for 5 hours — what respirator?);
  how to read a Table 1 row (`labeled` or `process`: equipment/task → engineering & work-practice controls → respirator
  APF ≤4 hr / >4 hr; indoors vs outdoors); `table` summarizing the Riverside tasks.
- l2 "The Table 1 matcher" (~8): THE MATCHER — at least two `sort` interactions: (a) task + tool → required control
  (buckets like "Integrated water to the blade", "Shroud + dust collector (99% filter, filter cleaning, mfr airflow)",
  "Shroud + collector ≥25 cfm per inch of wheel + cyclone or filter cleaning", "Enclosed cab / water as needed");
  (b) task + conditions + hours → respirator (buckets "None", "APF 10", "APF 25"). Items are Riverside tasks: Sal's
  rig-mounted core drill, walk-behind saw indoors joint-cutting, handheld saw indoors/outdoors, rotary hammer for anchors,
  Wes's crew grinding slab high spots with a handheld grinder indoors (shroud+vac) and walk-behind floor grinder,
  jackhammer outdoors >4 hr, tuckpointing grinder at the clinic ≤4 / >4 hr, stationary masonry saw. Plus a `scenario`
  (short, 3–4 decisions) "Dee's long day": several Table 1 tasks that add up past 4 hours → >4 hr respirator for every task.
  Water and vacuum specifics: water flow enough to minimize visible dust; vac airflow, 99% filter efficiency, filter
  cleaning; HEPA vac for cleaning holes; indoors: exhaust to minimize accumulation of visible dust.
- l3 "Off the table" (~6): when Table 1 isn't "fully and properly implemented" or the task isn't listed → alternative
  exposure control methods: keep exposures ≤ PEL, assess exposure (performance option or scheduled monitoring), notify
  employees within 5 working days; `sort` or `mcq` "Table 1 or assessment?"; myth/field-truth or `accordion` on
  "fully and properly" (a vac with the wrong filter, a clogged water line, a saw with the guard/water removed = you've
  left Table 1); `monday` callout; `download` Table 1 quick reference card; `kc`.

**m3 The written plan and the daily walk (15)** — owner: M3 builder
- l1 "Decide first: spot it on the walk" (~6): the HOTSPOT scene `level1` (§8) — time-limited, `rank: true`; Tasha/Ray
  dialogue about dry sweeping; `receipt` callouts for housekeeping (1926.1153(f)).
- l2 "Find what's missing in the plan" (~5): what the ECP must contain (1926.1153(g)(1)(i)–(iv)), annual review,
  availability, CP designation; THE REVIEW — a `checkreview` of Riverside's draft ECP (rows = plan entries; the learner
  clicks the rows that are wrong or missing — e.g. no housekeeping method listed, grinding task with no respirator for
  >4 hr, nothing on restricting access including other employers' dust next to the open clinic, vac listed without filter
  spec, "dry sweep at end of shift", CP not named, last review date 2 years ago). `findCount` ≥5.
- l3 "Housekeeping, access and the inspection habit" (~4): `sort` (allowed vs not: wet sweeping, HEPA vac, dry sweeping,
  compressed air with no capture, compressed air with a capture ventilation system…), restricting access and bystanders
  downwind (Dee sweeping near Sal; the open clinic next door; another employer's dust); `checklist` (CP daily
  inspection); `monday` callout; `download` CP inspection checklist + ECP template; `kc`.

**m4 Leading the crew: subs, respirators, medical, training (15)** — owner: M4 builder
- l1 "Decide first: Wes says no water" (~6): THE BRANCHING CREW TALK — `scenario` with `clock` or `scored`
  (≥4 decision points, good/ok/bad outcomes): Wes, the flooring sub's foreman, wants to dry-grind the slab high spots
  today ("water wrecks my moisture readings, and I'm out of days"); Marco is pushing schedule. Good path: Table 1 allows
  a shroud + dust collector (25 cfm per inch of wheel, 99% filter, cyclone/filter cleaning) — no water needed; indoors
  >4 hr → APF 10; restrict access; involve Marco/Jordan with the right argument (owner's open clinic, rework, citations);
  stop the dry grinding if it starts. Bad paths: let it go "just today", hand everyone dust masks, move Dee to sweep
  behind them.
- l2 "Respirators and medical surveillance" (~5): respirators under a 1910.134 program (medical evaluation, fit test,
  training, clean-shaven seal — Ray's beard thread pays off here gently); medical surveillance offered when required to wear
  a respirator 30+ days/year (initial within 30 days of assignment unless exam in last 3 years; every 3 years; chest X-ray,
  spirometry, TB test; PLHCP opinion to employer is limited); `mcq`/`sort` "Does Dee need medical surveillance?" (count days).
- l3 "Training, HazCom and records" (~4): what each exposed worker must know (1926.1153(i)(2) items incl. the CP's name),
  HazCom (labels, SDS, cancer/lung/immune/kidney); records (air monitoring, objective data, medical — 1910.1020);
  `cards` or `accordion`; Ray comes around (quote); `commitment` or `toolbox` (5-minute silica talk builder) as the
  Monday deliverable; `kc`.

---------------------------------------------------------------------------------------------------
## 4. File ownership (subagents write only their own files)

| owner | files |
|---|---|
| lead | `content/course.js`, `docs/silica-cp/*`, `voices.json`, integration, builds, commits |
| media | `content/media.js`, `assets/img/*`, `assets/video/*`, `assets/CREDITS.md` |
| scene/art | `content/scenes.js`, `assets/art/scene-*.svg`, `assets/art/m*-*.svg` they are asked for, `dev/scene-gen/*` |
| M1 | `content/m1.js` (+ any `assets/art/m1-*.svg` it draws itself) |
| M2 | `content/m2.js`, `jobaids/table1-quick-reference.html` |
| M3 | `content/m3.js`, `jobaids/cp-inspection-checklist.html`, `jobaids/exposure-control-plan-template.html` |
| M4 | `content/m4.js`, `jobaids/crew-talk-scripts.html`, `jobaids/field-verification-signoff.html` |
| exam | `content/exam.js` |
| voices | `silica-cp/dev/audition-voices.py`, Kokoro setup in `~/.cache/fpcp-tts/` |

Never edit `tools/*`, `fall-protection-cp/*`, `docs/BUILD-SPEC.md`, `.claude/*`, or the synced player files in `silica-cp/`
(`index.html`, `js/*` except config.js, `css/*`, `jobaids/jobaid.css`, fonts, logos). Never commit — the lead commits.

Media ids builders may reference (missing ids render nothing, so it's safe): see §9.

---------------------------------------------------------------------------------------------------
## 5. Exam blueprint

`COURSE.exam.blueprint = { count: 15, critical: 3, pool: 3, areas: { m1: 3, m2: 5, m3: 4, m4: 3 } }`
`rules: { pass: 0.8, attempts: 3, criticalRequired: true, count: 15 }` · `meta.examMinutes = 10`.
Pass = 12/15 (80 %) AND all 3 critical correct. 15 slots × 3 interchangeable questions = 45 items.
≥10 slots scenario-based (Riverside, characters). Formats: mostly `mc`, some `multi`, ≥1 `hotspot` (scene `level1`),
≥1 `sequence`. Every item: `explain` (names the right answer and why, peer voice) + `cite`.

| slot | area | critical | topic |
|---|---|---|---|
| s01 | m1 | | health effects / respirable dust you can't see |
| s02 | m1 | | PEL 50 / AL 25 µg/m³ 8-hr TWA; scope exclusion |
| s03 | m1 | | CP definition and duties (frequent and regular inspections; prompt corrective measures) |
| s04 | m2 | **critical** | Table 1 row: task + tool → required engineering control |
| s05 | m2 | | Table 1 respirator APF ≤4 / >4 hr, indoors vs outdoors |
| s06 | m2 | | multiple Table 1 tasks totaling >4 hr → >4 hr respirator for each |
| s07 | m2 | | vacuum / dust collector specs (99% filter, airflow, filter cleaning, 25 cfm/inch for grinders) |
| s08 | m2 | | not fully and properly implemented / unlisted task → exposure assessment, PEL, 5-working-day notice |
| s09 | m3 | **critical** | housekeeping: dry sweeping / compressed air — what to do |
| s10 | m3 | | ECP required contents (find the missing element) |
| s11 | m3 | | hotspot on scene `level1` (select all hazards) or restrict access / bystanders |
| s12 | m3 | | ECP review (annual), availability, CP designation |
| s13 | m4 | **critical** | sub refuses controls under schedule pressure — the CP's move |
| s14 | m4 | | medical surveillance trigger (30+ days/yr respirator) and contents/timing |
| s15 | m4 | | training (1926.1153(i)(2) items) / HazCom / records |

Certificate wording: `COURSE.meta.certificate` (verbatim). Field verification: `COURSE.meta.fieldVerification` (7 items).

---------------------------------------------------------------------------------------------------
## 6. Story world

**Riverside Medical Office** (fictional, same project as the Fall Protection course): 4-story steel frame, concrete
slabs on metal deck, now closed in. This phase: Sal (cutting & coring sub) core-drills MEP penetrations through the
slabs with a rig-mounted core drill and saw-cuts slab control joints with a walk-behind saw; the flooring sub (Wes) grinds
slab high spots before adhesive (handheld grinders with shroud + vac, and a walk-behind floor grinder); the mason crew
tuckpoints mortar joints on the **adjacent brick clinic**, which is open to patients (owner: no dust in the clinic;
air intakes on that wall). The GC's own crew (Ray, Dee) installs anchors with rotary hammers and patches/sweeps.
Schedule 2 weeks behind. 6:30 a.m. huddle.

Characters (avatars via `COURSE.characters[id].look` — no engine edits):
| id | name | role | arc |
|---|---|---|---|
| `tasha` | Tasha | Lead hand, the designated silica CP | Narrator ("I"). Learner's stand-in. Runs the ECP day to day. |
| `ray` | Ray | Foreman, 28 years in | "Forty years of dust and I'm fine" — but he coughs on the stairs. Beard (can't get a tight-fitting respirator seal). Comes around in m4 when his medical exam result worries him (no diagnosis drama; "the doc wants another look"). |
| `dee` | Dee | Second-year apprentice | Sweeps up after everybody — with a push broom, dry. Stands downwind. The person the learner protects. |
| `marco` | Marco | Superintendent | Schedule and owner pressure; responds to the owner's open clinic, rework, citation/stop-work risk. |
| `safety` | Jordan | Safety manager | Owns the written ECP and respirator program; signs the field verification. |
| `sal` | Sal | Concrete cutter (cutting & coring sub) | Proud of his water setup; models good practice; blunt. "If you can see it on my blade, my water's off." |
| `wes` | Wes | Flooring sub foreman | Wants dry grinding today ("water wrecks my moisture numbers"); not a villain — comes around when shown the shroud+vac route. |

Tone: peer voice; decide first; citations as receipts; every risk paired with a doable action; no gore (no images of
diseased lungs, no deathbed stories); ≤60 words per block body; "field-check" and "monday" callouts; something usable
Monday at the end of every module. Fictional composites only.

---------------------------------------------------------------------------------------------------
## 7. Verified facts (use exactly these; citations go in `<cite>` / `cite` fields)

Source: 29 CFR 1926.1153 (eCFR, current), OSHA silica construction pages and FAQs. Verified by the facts pass
(see "Verification log" at the end of this section). If a builder needs a fact that is not here, don't invent it —
leave it out or ask the lead.

- **Scope (a)**: applies to all occupational exposures to RCS in construction work, **except** where employee exposure
  will remain below 25 µg/m³ as an 8-hour TWA under any foreseeable conditions.
- **Definitions (b)**: *Action level* 25 µg/m³, 8-hr TWA. *PEL* 50 µg/m³, 8-hr TWA [(d)(1) … also 1926.55 table note].
  *Employee exposure* = exposure that would occur if the employee were not using a respirator. *Respirable crystalline
  silica* = quartz, cristobalite and/or tridymite contained in airborne particles that are determined to be respirable
  by a sampling device designed to meet ISO 7708:1995. *Competent person* = an individual capable of identifying existing
  and foreseeable RCS hazards in the workplace, with authorization to take prompt corrective measures to eliminate or
  minimize them, and with the knowledge and ability to fulfill the responsibilities in (g). *Objective data* = industry-wide
  surveys or calculations based on composition of a substance showing exposure for a task. *PLHCP*; *specialist*
  (American Board Certified Specialist in Pulmonary disease or Occupational medicine).
- **Table 1 (c)(1)** — for each employee engaged in a task on Table 1, fully and properly implement the engineering
  controls, work practices and respiratory protection specified. Rows (respirator APF: ≤4 hr/shift | >4 hr/shift):
  - (i) Stationary masonry saws: integrated water delivery continuously feeding water to the blade; operate/maintain per
    mfr. None | None.
  - (ii) Handheld power saws (any blade diameter): integrated water delivery continuously feeding the blade. Outdoors
    None | APF 10. Indoors/enclosed APF 10 | APF 10.
  - (iii) Handheld power saws for fiber-cement board (blade ≤ 8 in): outdoors only; commercially available dust
    collection system; collector provides mfr-recommended airflow or greater and filter ≥99% efficiency. None | None.
  - (iv) Walk-behind saws: integrated water to the blade. Outdoors None | None. Indoors/enclosed APF 10 | APF 10.
  - (v) Drivable saws: outdoors only; integrated water to the blade. None | None.
  - (vi) Rig-mounted core saws or drills: integrated water delivery supplying water to the cutting surface. None | None.
  - (vii) Handheld and stand-mounted drills (incl. impact and rotary hammer drills): commercially available shroud or
    cowling with dust collection system; collector provides mfr airflow or greater, filter ≥99% efficiency and a
    filter-cleaning mechanism; use a HEPA-filtered vacuum when cleaning holes. None | None.
  - (viii) Dowel drilling rigs for concrete: outdoors only; shroud around bit with dust collection (≥99% filter,
    filter-cleaning mechanism); HEPA vac when cleaning holes. APF 10 | APF 10.
  - (ix) Vehicle-mounted drilling rigs for rock and concrete: dust collection with close-capture hood/shroud + low-flow
    water spray at the collector discharge, OR operate from within an enclosed cab and use water for dust suppression
    on the bit. None | None.
  - (x) Jackhammers and handheld powered chipping tools: continuous water stream/spray at point of impact, OR shroud +
    dust collection (mfr airflow, ≥99% filter, filter-cleaning). Outdoors None | APF 10. Indoors/enclosed APF 10 | APF 10.
  - (xi) Handheld grinders for mortar removal (tuckpointing): shroud + dust collection; collector ≥25 cfm per inch of
    wheel diameter, filter ≥99% efficiency, and a cyclonic pre-separator or filter-cleaning mechanism. APF 10 | APF 25.
  - (xii) Handheld grinders for uses other than mortar removal: outdoors only — integrated water continuously feeding the
    grinding surface, None | None; OR shroud + dust collection (≥25 cfm per inch of wheel diameter, ≥99% filter, cyclonic
    pre-separator or filter-cleaning mechanism): Outdoors None | None; Indoors/enclosed None | APF 10.
  - (xiii) Walk-behind milling machines and floor grinders: integrated water continuously feeding the cutting surface,
    None | None; OR dust collection system recommended by the mfr (mfr airflow or greater, ≥99% filter, filter-cleaning
    mechanism); indoors/enclosed use a HEPA-filtered vacuum to remove loose dust between passes. None | None.
  - (xiv)–(xv) Small (< half-lane) and large (≥ half-lane) drivable milling machines: water (+ surfactant) per spec.
    None | None. (xvi) Crushing machines: water spray/mist, operator in a control station/booth. None.
  - (xvii) Heavy equipment/utility vehicles abrading or fracturing silica materials (hoe-ramming, rock ripping) or
    demolition: operate from an enclosed cab; water/suppressants when others outside the cab are engaged. None | None.
  - (xviii) Heavy equipment for grading/excavating (not demolishing/abrading/fracturing): water/suppressants as necessary,
    OR operator is the only employee engaged and is in an enclosed cab. None | None.
- **(c)(2)** when implementing Table 1: indoors or enclosed areas — provide a means of exhaust as needed to minimize the
  accumulation of visible airborne dust; wet methods — apply water at flow rates sufficient to minimize release of
  visible dust; enclosed cab/booth — kept as free as practicable from settled dust, door seals/closing mechanisms work,
  positive pressure with continuous fresh air, intake air filtered ≥95% efficient in the 0.3–10.0 µm range (e.g. MERV-16
  or better), heating and cooling.
- **(c)(3)** more than one Table 1 task in a shift: if the combined duration is **more than four hours**, use the
  >4 hr respiratory protection for each task; if ≤4 hr total, the ≤4 hr column applies for each task.
- **Alternative exposure control methods (d)**: for tasks not on Table 1, or where Table 1 isn't fully and properly
  implemented: keep exposure ≤ PEL 50 µg/m³ (8-hr TWA); assess exposure by the **performance option** (any combination of
  air monitoring data or objective data sufficient to accurately characterize exposure) or the **scheduled monitoring
  option** (initial monitoring; below AL → may discontinue; at/above AL and at/below PEL → repeat within 6 months;
  above PEL → within 3 months; once two consecutive non-initial results taken ≥7 days apart are below the AL, may
  discontinue); reassess whenever a change in production, process, controls, personnel or work practices may reasonably
  be expected to result in new or additional exposures at or above the AL (or when the employer has any reason to believe
  so). Notify each affected employee in writing within **5 working days** after completing an assessment (individually or
  by posting in an accessible location); if above the PEL, describe the corrective action being taken. Employees (or
  representatives) may observe monitoring. Engineering and work-practice controls first to reduce to ≤ PEL unless not
  feasible; then supplement with respirators.
- **Respiratory protection (e)**: required where Table 1 specifies it; where exposures exceed the PEL during periods
  necessary to install or implement feasible controls; where controls are not feasible; during tasks where controls
  aren't sufficient to reduce to ≤ PEL. Respiratory protection program per **29 CFR 1910.134** (medical evaluation, fit
  testing, training, etc.). Fully and properly implementing Table 1 satisfies the respirator-selection requirements of
  1910.134(d)(1)(iii) and (d)(3) for RCS.
- **Housekeeping (f)**: do not allow dry sweeping or dry brushing where it could contribute to RCS exposure **unless** wet
  sweeping, HEPA-filtered vacuuming or other methods that minimize the likelihood of exposure are not feasible. Do not
  allow compressed air to clean clothing or surfaces where it could contribute to exposure **unless** it is used with a
  ventilation system that effectively captures the dust cloud created, **or** no alternative method is feasible.
- **Written exposure control plan (g)**: (g)(1) establish and implement a written ECP containing at least: (i) a
  description of the tasks that involve exposure to RCS; (ii) a description of the engineering controls, work practices
  and respiratory protection used to limit exposure for each task; (iii) a description of the housekeeping measures used
  to limit exposure; (iv) a description of the procedures used to restrict access to work areas, when necessary, to
  minimize the number of employees exposed and their level of exposure, including exposures generated by other employers
  or sole proprietors. (g)(2) review and evaluate the plan's effectiveness at least annually and update as necessary.
  (g)(3) make it readily available for examination and copying, upon request, to each employee covered, their designated
  representatives, and OSHA/NIOSH. (g)(4) designate a competent person to make frequent and regular inspections of job
  sites, materials and equipment to implement the written ECP.
- **Medical surveillance (h)**: make available at no cost, at a reasonable time and place, to each employee who will be
  required under this section to use a respirator for **30 or more days per year**. Initial exam within **30 days after
  initial assignment** unless the employee had a qualifying exam in the last **three years**. Exam includes medical and
  work history (exposure, TB history, smoking, respiratory symptoms), physical exam with emphasis on the respiratory
  system, chest X-ray (read by a NIOSH-certified B Reader), pulmonary function test (spirometry, by a technician with a
  current NIOSH spirometry certificate), test for latent TB infection (initial exam), and any other tests the PLHCP deems
  appropriate. Periodic exams at least **every three years**, or more often if the PLHCP recommends. PLHCP's written
  medical report to the employee within 30 days; written medical opinion to the employer within 30 days, limited to the
  date, that the exam met the standard, any recommended respirator limitations (other info only with the employee's
  written authorization). Specialist referral if recommended (within 30 days).
- **Communication of hazards (i)**: (i)(1) include RCS in the hazard communication program (1910.1200); employees have
  access to labels and SDSs and are trained per 1910.1200 and (i)(2); address at least cancer, lung effects, immune system
  effects and kidney effects. (i)(2)(i) each employee covered must be able to demonstrate knowledge and understanding of
  at least: (A) the health hazards of RCS exposure; (B) the specific tasks in the workplace that could result in
  exposure; (C) the specific measures the employer has implemented to protect employees, including engineering controls,
  work practices and respirators to be used; (D) the contents of 1926.1153; (E) the identity of the competent person
  designated under (g)(4); (F) the purpose and a description of the medical surveillance program. (i)(2)(ii) make a copy of
  the section readily available without cost.
- **Recordkeeping (j)**: air monitoring records (date of measurement for each sample, task monitored, sampling and
  analytical methods, number/duration/results of samples, identity of the lab, type of PPE such as respirators worn,
  name, social security number and job classification of all employees represented by the monitoring, indicating which
  employees were actually monitored); objective data records; medical surveillance records (name and SSN, copies of the
  PLHCP's and specialist's written opinions, info provided to the PLHCP). Maintain and make available per **1910.1020**.
- **Dates**: standard effective June 23, 2016; construction obligations from June 23, 2017; OSHA began enforcing on
  **September 23, 2017** (30-day good-faith phase-in, full enforcement October 23, 2017); lab-analysis provisions June 23, 2018.
- **Scope examples (OSHA construction FAQ)**: tasks OSHA says are typically below 25 µg/m³ under any foreseeable conditions:
  mixing small amounts of mortar or concrete, mixing bagged silica-free drywall compound, removing concrete formwork,
  block/tile splitters, manual chisels, shears and utility knives. (Not "drywall finishing" in general.) OSHA treats
  failure of engineering controls as "reasonably foreseeable".
- **Health**: RCS causes silicosis (incurable, can be disabling and fatal), lung cancer, COPD and kidney disease; it also
  raises the risk of tuberculosis. OSHA: respirable particles are "at least 100 times smaller than ordinary sand you
  might find on beaches and playgrounds" (do NOT compare to a human hair — no OSHA source). About 2.3 million U.S. workers
  are exposed; "about two million construction workers" in over 600,000 workplaces (OSHA FS-3681). Silicosis forms:
  chronic (usually after ≥10 years), accelerated (5–10 years of high exposure), acute (months to <2 years; "almost always
  fatal") — OSHA compliance guide medical appendix. DO NOT use the "600 lives / 900 cases" estimate (not verifiable here).

### Verification log
Facts pass (Nov 29 2026): regulation text read on osha.gov (1926.1153) and checked word-for-word against OSHA Small Entity
Compliance Guide for Construction (OSHA 3902-02R 2024, Appendix I); all 18 Table 1 rows confirmed as listed above. Health
and statistics: OSHA construction FAQ (osha.gov/silica-crystalline/construction-info), FS-3681, osha.gov/silica-crystalline.
Corrections made: PEL is set in (d)(1) not (b); copy of the standard is (i)(2)(ii); enclosed cab has six requirements
(c)(2)(iii)(A)–(F); scope examples = silica-free drywall *compound mixing*; particle-size wording; enforcement dates;
"600 lives / 900 cases" removed (press release unreachable). Full notes: facts report kept by the lead.
Verified videos (oEmbed 200): -kQmLYqIR2A (DOL, Protecting Workers from Silica Hazards), pfYI31pF4Ng (DOL, handheld
saws), e2uRD2dJ8vs (DOL, jackhammers), Yzo-sZ_PSic (DOL, drills), Eu0s4-ZLw9I (DOL, stationary masonry saws),
tbvVaXl30Iw (CPWR, enclosed cabs), EiNb09TyIGk (Makita, mortar removal), EqjKhLmC3Uk (DEWALT, dust containment),
HAByIIzQSuU (DOL, "Stop Silicosis"), z8ZbbxRqBhU (CPWR, Ask OSHA 1926.1153).

---------------------------------------------------------------------------------------------------
## 8. Hotspot scene (content/scenes.js — scene/art builder; ids fixed so the exam can reference them)

Scene `level1` — "Level 1 slab, 9:20 a.m." `assets/art/scene-level1.svg`, 1600×900, flat style per docs/BUILD-SPEC.md §8
(concrete grays, steel blue-gray, safety orange, caution yellow, hi-vis lime, dark strokes). Indoors, closed-in floor with
windows/open bay door at one end. Everyone wears hard hat, hi-vis, safety glasses, boots, gloves where handling material;
respirators where the scene shows them. Dust is drawn as soft translucent plumes (no text baked in except signage).
Required hazard ids (add more if useful, never rename):
- `dry-cut-saw` — a worker cutting a slab/curb with a handheld power saw, no water hose, visible dust plume, no respirator.
- `dry-sweep` — Dee dry-sweeping with a push broom, dust rising.
- `vac-wrong-filter` — a grinder's shroud hose runs to a shop vac with no HEPA / no filter-cleaning (label "SHOP VAC",
  bag-type), dust leaking at the exhaust.
- `bystander-downwind` — a worker (another trade, e.g. electrician on a ladder or at a panel) working right in the drift
  of the grinding/cutting dust, no respirator.
- `compressed-air` — a worker blowing dust off his clothes or a surface with a compressed-air nozzle.
- `water-off` — Sal's walk-behind saw indoors with the water hose disconnected / blade dry (or a core rig whose water
  line is kinked with dust at the bit).
- `no-exhaust` — indoor dust haze accumulating with no exhaust fan; (optional) closed windows/doors.
Decoys (look like problems, aren't): `wet-core-ok` (rig-mounted core drill with water running, slurry contained — Table 1
compliant, no respirator needed), `hepa-vac-ok` (a rotary hammer with shroud and a HEPA dust extractor with filter
cleaning), `respirator-ok` (a worker grinding indoors with shroud+vac wearing a half-face respirator).
Each hazard: `{ id, x, y, w, h, label, why, fix, cite, severity 1–3 }` (% of scene), Tasha's voice in why/fix.

Optional second scene `clinic` — tuckpointing on the adjacent brick clinic (exterior): `grinder-no-shroud`,
`intake-near`, `patients-walkway`, `dust-on-cars`; decoys `shroud-vac-ok`, `apf25-ok`. Build only if time allows.

Illustrations wanted (scene/art builder, flat style, 1600×900 or 800×450 unless noted, PPE on every person):
- `assets/art/m1-dust-size.svg` — "dust you can't see": a scaled comparison (a beach sand grain vs. a respirable dust
  particle "at least 100 times smaller"; NO human hair), no numbers baked in except optional "sand / respirable dust" labels.
- `assets/art/m2-table1-row.svg` — anatomy of a Table 1 row: tool icon → control (water / shroud+vac) → respirator
  columns ≤4 hr | >4 hr (for a `labeled` block; markers placed by the M2 builder).
- `assets/art/m3-restricted-area.svg` — plan view of Level 1 with the grinding zone, a restricted-access boundary,
  airflow arrows, and the clinic next door with its air intake.

---------------------------------------------------------------------------------------------------
## 9. Media wishlist (content/media.js — media builder)

Images (real, licensed per playbook; PPE on every person; crop or replace otherwise):
`img_course_hero, img_m1_hero, img_m2_hero, img_m3_hero, img_m4_hero, img_exam_hero, img_core_drill, img_wet_saw,
img_walkbehind_saw, img_grinder_shroud, img_dust_extractor, img_tuckpointing, img_jackhammer, img_respirator,
img_dust_cloud, img_toolbox_talk, img_floor_grinder` — builders may reference any of these.
Videos (YouTube, oEmbed-verified, credible channels: OSHA/DOL, NIOSH/CDC, CPWR, manufacturers):
`vid_m1` (silica hazard overview), `vid_m2` (Table 1 / engineering controls: water or vacuum), `vid_m3` (housekeeping
or ECP), `vid_m4` (respirators / medical / crew) — plus any extra. Posters in `assets/video/<id>.jpg`; posters showing
incomplete PPE become branded title cards (playbook §1).

---------------------------------------------------------------------------------------------------
## 10. Job aids (jobaids/*.html, Letter, print CSS `jobaid.css`; PDFs built by tools/build-pdfs.js)

| file | owner | content |
|---|---|---|
| `table1-quick-reference.html` | M2 | Table 1 quick reference card: Riverside-relevant rows first (handheld saws, walk-behind saws, rig-mounted core drills, handheld/stand-mounted drills, jackhammers, tuckpointing grinders, other grinders, floor grinders, stationary masonry saws, fiber-cement saws), controls + APF ≤4/>4, indoor/outdoor; the 4-hour multi-task rule; the (c)(2) indoor-exhaust / water-flow notes; "not fully and properly? → exposure assessment". Front and back. |
| `cp-inspection-checklist.html` | M3 | Competent person daily inspection checklist: tasks today vs. ECP; each tool's controls working (water flow at blade, shroud intact, vac airflow, filter rating ≥99%, filter cleaning, hose), respirators right for shift length, housekeeping (no dry sweeping / compressed air), restricted areas and bystanders (incl. other employers), exhaust indoors, materials/SDS; corrective actions taken + who told; signature. |
| `exposure-control-plan-template.html` | M3 | Written ECP template with the (g)(1)(i)–(iv) sections, CP designation, annual review block, availability statement; a filled Riverside example row set. |
| `crew-talk-scripts.html` | M4 | Scripts for the hard conversations (sub refuses water/vac, "just today", beard and respirator, dry sweeping) + a 5-minute silica toolbox talk outline. |
| `field-verification-signoff.html` | M4 | Field verification sign-off: the 7 items in `meta.fieldVerification`, observed/pass/redo, date, signature; the certificate wording. |

Each module's `jobAids` array lists its files (`{ title, file, pdf: 'jobaids/pdf/<name>.pdf', desc }`).
Model the HTML on `fall-protection-cp/jobaids/*.html` (same structure, header, logo, footer).

---------------------------------------------------------------------------------------------------
## 11. Voices (`silica-cp/voices.json`, Kokoro)

tasha af_heart · ray am_fenrir · marco am_michael · dee af_bella · safety (Jordan) am_eric · sal am_onyx (new) ·
wes am_adam (new) · narrator am_liam. Pace ~160–175 wpm. Auditions: copy `tools/audition-voices.py` to
`silica-cp/dev/audition-voices.py` and edit its cast/lines for Sal and Wes.
