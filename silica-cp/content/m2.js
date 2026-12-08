/* ==========================================================================
   Module 2 — Table 1: match the task to the controls (20 min)
   Voice: Tasha (designated silica competent person), first person, peer to peer.
   Facts: docs/silica-cp/BUILD-SPEC.md §7 (29 CFR 1926.1153(c) Table 1, (c)(2), (c)(3), (d)).
   ========================================================================== */
COURSE.addModule({
  id: "m2", num: 2, title: "Table 1: match the task to the controls", minutes: 20,
  build: "Storyline",
  tagline: "Table 1 is a deal: do every part of the row, and the row does the math for you.",
  hero: "img_m2_hero",
  objectives: [
    "Read a Table 1 row: equipment or task, the engineering and work-practice controls, and the respirator for 4 hours or less and more than 4 hours per shift.",
    "Match Riverside tasks and tools to their required controls: integrated water, or a shroud with a dust collector that meets the airflow, 99% filter and filter-cleaning specs.",
    "Pick the required respirator (none, APF 10 or APF 25) for indoor and outdoor work, and apply the rule for several Table 1 tasks adding up to more than 4 hours.",
    "Recognize when a task is off Table 1 (not listed, or not fully and properly implemented) and what the alternative exposure control route requires."
  ],
  citations: ["1926.1153(c)(1) Table 1", "1926.1153(c)(2)", "1926.1153(c)(3)", "1926.1153(d)", "1926.1153(e)"],
  jobAids: [{ title: "Table 1 quick reference card", file: "jobaids/table1-quick-reference.html", pdf: "jobaids/pdf/table1-quick-reference.pdf",
              desc: "The Table 1 rows Riverside crews use, with controls and respirators for 4 hours or less and more than 4 hours, the multi-task rule, and when you're off the table." }],

  lessons: [
    /* ------------------------------------------------------------------ */
    { id: "m2-l1", title: "Decide first: which row is this?", minutes: 6, blocks: [
      { type: "hero", kicker: "Module 2 · Table 1", title: "Match the task to the controls",
        text: "Sal's got a long day of cutting inside. Make the call on his respirator before I show you the table.",
        media: "img_m2_hero",
        narration: "Module two. Sal's got a long day of cutting inside. Make the call on his respirator before I show you the table.",
        sb: { visual: "Full-bleed photo: concrete cutting with water, operator in full PPE.", search: "concrete saw cutting water construction worker", build: "Rise banner block." } },

      { type: "mcq", id: "m2-open-sal",
        question: "Sal is cutting door openings in a Level 1 CMU wall with a handheld power saw. Integrated water is running to the blade. It's indoors and he'll be at it about 5 hours. What respirator does Table 1 require?",
        options: [
          { text: "None. The water is the control.", correct: false, fb: "Outdoors, under 4 hours, that would be right. Indoors, the handheld saw row requires APF 10 even with water, at any duration." },
          { text: "APF 10, a half-face respirator or better", correct: true, fb: "Right. Handheld saw, indoors or enclosed: APF 10 whether it's 1 hour or 8. The water stays on too." },
          { text: "APF 25, because it's more than 4 hours", correct: false, fb: "APF 25 only shows up on the tuckpointing grinder row. Handheld saws top out at APF 10." }
        ],
        explain: "Handheld power saws (any blade diameter): integrated water continuously feeding the blade. Respirator: outdoors none for 4 hours or less and APF 10 over 4 hours; indoors or enclosed, APF 10 either way.",
        cite: "1926.1153(c)(1) Table 1 (ii)",
        narration: "Sal is cutting door openings in a Level 1 block wall with a handheld saw. Water's running to the blade. Indoors, about five hours. What respirator does Table 1 require?",
        sb: { visual: "Sal (avatar) with handheld wet saw at a CMU wall; clock icon showing 5 h.", build: "Storyline MCQ, 3 options, feedback layer per option; variable M2_OpenRight (T/F) for debrief." } },

      { type: "quote", speaker: "sal", mood: "proud",
        text: "Water on the blade, every cut. If you can see dust coming off my saw, my water's off. Fix the water, then cut.",
        narration: "Water on the blade, every cut. If you can see dust coming off my saw, my water's off. Fix the water, then cut." },

      { type: "text", heading: "Table 1 is a deal",
        body: ["For 18 common tasks, OSHA already did the air sampling for you. If you fully and properly do every control in the row, and wear the respirator it lists, you don't have to measure the air.",
               "Miss one piece of the row and the deal is off."],
        narration: "For eighteen common tasks, OSHA already did the air sampling for you. If you fully and properly do every control in the row, and wear the respirator it lists, you don't have to measure the air. Miss one piece of the row and the deal is off." },

      { type: "labeled", src: "assets/art/m2-table1-row.svg",
        alt: "Anatomy of a Table 1 row: the tool on the left, the required control in the middle, and two respirator columns on the right for 4 hours or less and more than 4 hours per shift.",
        markers: [
          { x: 14, y: 50, title: "1. Equipment or task", body: "Find the tool, not the trade. A handheld saw, a walk-behind saw, a core drill, a grinder. Some rows say <b>outdoors only</b>." },
          { x: 46, y: 50, title: "2. Controls and work practices", body: "Water to the blade, or a shroud with a dust collector that meets the specs. Plus: operate and maintain the tool the way the maker says." },
          { x: 74, y: 50, title: "3. Respirator: 4 hours or less", body: "Counted per shift. Some rows split indoors and outdoors. Often it's none." },
          { x: 90, y: 50, title: "4. Respirator: more than 4 hours", body: "Over 4 hours on that task, or on all your Table 1 tasks added together, use this column." }
        ],
        caption: "Tap each marker. Every row reads left to right the same way.",
        narration: "Every row reads the same way, left to right. The tool. The controls and work practices. Then the respirator, in two columns: four hours or less per shift, and more than four hours.",
        sb: { visual: "assets/art/m2-table1-row.svg (art builder) with 4 numbered markers.", search: "n/a (custom illustration)", build: "Rise Labeled Graphic, 4 markers; Storyline: 4 hotspots with layers." } },

      { type: "table", title: "Riverside's Table 1 tasks this month",
        headers: ["Task", "Who", "Row", "Control"],
        rows: [
          ["Core drilling MEP penetrations", "Sal", "(vi) Rig-mounted core drill", "Water to the cutting surface"],
          ["Saw-cutting slab joints", "Sal", "(iv) Walk-behind saw", "Water to the blade"],
          ["Cutting CMU openings", "Sal", "(ii) Handheld power saw", "Water to the blade"],
          ["Anchor holes", "Ray, Dee", "(vii) Rotary hammer", "Shroud + dust collector; HEPA vac for holes"],
          ["Grinding slab high spots", "Wes's crew", "(xii) Handheld grinder / (xiii) floor grinder", "Handheld: shroud + collector (water is outdoors only). Floor grinder: water or the maker's collector"],
          ["Tuckpointing at the clinic", "Mason crew", "(xi) Grinder for mortar removal", "Shroud + collector, 25 cfm per inch"]
        ],
        note: "Roman numerals are the Table 1 row numbers in 1926.1153(c)(1).",
        narration: "Here's what Riverside is doing this month, and the row each task lives in. Core drilling, joint cutting, block openings, anchor holes, grinding high spots, and tuckpointing next door." },

      { type: "callout", variant: "receipt", title: "The receipt", cite: "1926.1153(c)(1)",
        body: "For each worker doing a Table 1 task, the employer has to fully and properly implement the controls, work practices and respirator in that row. That's the whole requirement. Partial credit doesn't exist.",
        narration: "For each worker doing a Table 1 task, the employer has to fully and properly implement the controls, work practices and respirator in that row. Partial credit doesn't exist." },

      { type: "continue" }
    ]},

    /* ------------------------------------------------------------------ */
    { id: "m2-l2", title: "The Table 1 matcher", minutes: 8, blocks: [
      { type: "text", heading: "Round 1: what control goes on the tool?",
        body: "Two kinds of control cover most of Table 1: water to the cutting surface, or a shroud with a dust collector. The collector specs differ for drills and for grinders. Sort them.",
        narration: "Round one. Two kinds of control cover most of Table 1. Water to the cutting surface, or a shroud with a dust collector. The collector specs are different for drills and for grinders. Sort them." },

      { type: "sort", id: "m2-sort-controls", title: "Table 1 matcher: task + tool → control",
        prompt: "Tap a task, then tap the control Table 1 requires. Every one is at Riverside this week.",
        buckets: [
          { id: "water", label: "Integrated water", hint: "Continuously fed to the blade or cutting surface" },
          { id: "shroud", label: "Shroud + dust collector", hint: "Maker's airflow or more, filter 99%+, filter cleaning" },
          { id: "grinder", label: "Grinder shroud + collector", hint: "25 cfm per inch of wheel, filter 99%+, cyclone or filter cleaning" }
        ],
        items: [
          { text: "Sal's rig-mounted core drill, 6-inch sleeves through the Level 2 slab", bucket: "water", fb: "Rig-mounted core saws and drills: integrated water supplied to the cutting surface. <cite>Table 1 (vi)</cite>" },
          { text: "Walk-behind saw cutting control joints in the Level 1 slab", bucket: "water", fb: "Walk-behind saws: integrated water continuously fed to the blade. No dry option on this row. <cite>Table 1 (iv)</cite>" },
          { text: "Handheld power saw notching a concrete curb", bucket: "water", fb: "Handheld power saws, any blade size: integrated water to the blade. <cite>Table 1 (ii)</cite>" },
          { text: "Stationary masonry saw cutting block at the laydown", bucket: "water", fb: "Stationary masonry saws: integrated water continuously fed to the blade. <cite>Table 1 (i)</cite>" },
          { text: "Rotary hammer drilling anchor holes overhead", bucket: "shroud", fb: "Handheld and stand-mounted drills, including rotary hammers: shroud or cowling with a dust collector, filter 99% or better, filter-cleaning mechanism. Clean the holes with a HEPA vac, not a blow-out bulb. <cite>Table 1 (vii)</cite>" },
          { text: "Wes's crew grinding slab high spots with a handheld grinder, indoors", bucket: "grinder", fb: "Handheld grinders (not mortar removal): the water option is outdoors only. Indoors it's a shroud with a collector at 25 cfm or more per inch of wheel, 99% filter, cyclone or filter cleaning. <cite>Table 1 (xii)</cite>" },
          { text: "Tuckpointing grinder raking mortar joints on the clinic wall", bucket: "grinder", fb: "Grinders for mortar removal: shroud and dust collector, 25 cfm or more per inch of wheel diameter, 99% filter, cyclonic pre-separator or filter cleaning. A 5-inch wheel needs 125 cfm. <cite>Table 1 (xi)</cite>" },
          { text: "Walk-behind floor grinder run dry, with the maker's dust collection system", bucket: "shroud", fb: "Walk-behind floor grinders: water, or the maker's recommended dust collection at its airflow or more, 99% filter, filter cleaning. Indoors, HEPA-vac loose dust between passes. <cite>Table 1 (xiii)</cite>" }
        ],
        narration: "Tap a task, then tap the control Table 1 requires. Every one of these is at Riverside this week.",
        sb: { visual: "Eight task cards with tool icons; three buckets with water drop, drill shroud and grinder shroud icons.", search: "core drill water; dust extractor rotary hammer; grinder dust shroud",
              build: "Storyline freeform drag-and-drop: 8 drag items, 3 drop targets, snap on, 2 tries per item. Variable M2_ControlsFirstTry (number). Per-item feedback layer with citation. Rise alternative: Sorting activity." } },

      { type: "callout", variant: "tip", title: "Do the cfm math on the box",
        body: "Grinder rows want 25 cfm per inch of wheel. A 4½-inch wheel needs about 113 cfm, a 5-inch 125, a 7-inch 175. Check the vac's rated airflow, not the sticker that says 'dust extractor'.",
        cite: "1926.1153(c)(1) Table 1 (xi), (xii)",
        narration: "Do the airflow math. Grinder rows want twenty-five cubic feet per minute per inch of wheel. A five-inch wheel needs a hundred and twenty-five. A seven-inch wheel needs a hundred and seventy-five. Check the vac's rated airflow, not the sticker." },

      { type: "image", media: "img_walkbehind_saw", size: "wide", caption: "Water feeding the blade and a vac picking up the slurry behind it. The whole row, every time, not half of it.",
        sb: { visual: "Photo: walk-behind saw cutting wet, second worker vacuuming slurry; full PPE.", search: "walk behind concrete saw water slurry vacuum" } },

      { type: "text", heading: "Round 2: which respirator?",
        body: "Now the right-hand columns. Same tool, different answer, depending on indoors or outdoors and how long. Assume the controls in the row are on and working.",
        narration: "Round two. Now the right-hand columns. Same tool, different answer, depending on indoors or outdoors and how long. Assume the controls in the row are on and working." },

      { type: "sort", id: "m2-sort-resp", title: "Table 1 matcher: conditions + hours → respirator",
        prompt: "Controls are on and working. Tap a task, then tap the respirator Table 1 requires.",
        buckets: [
          { id: "none", label: "None required" },
          { id: "apf10", label: "APF 10", hint: "e.g. half-face with N95 or better filters" },
          { id: "apf25", label: "APF 25", hint: "e.g. loose-fitting PAPR" }
        ],
        items: [
          { text: "Sal core drilling with water, 6 hours", bucket: "none", fb: "Rig-mounted core drill with water: none, at any duration. <cite>Table 1 (vi)</cite>" },
          { text: "Walk-behind saw with water, Level 1 slab (indoors), 2 hours", bucket: "apf10", fb: "Walk-behind saw indoors or enclosed: APF 10 in both columns. Outdoors it would be none. <cite>Table 1 (iv)</cite>" },
          { text: "Walk-behind saw with water, sidewalk outside, 6 hours", bucket: "none", fb: "Walk-behind saw outdoors: none, even over 4 hours. <cite>Table 1 (iv)</cite>" },
          { text: "Handheld saw with water, outdoors, 3 hours", bucket: "none", fb: "Handheld saw outdoors, 4 hours or less: none. Go past 4 hours and it's APF 10. <cite>Table 1 (ii)</cite>" },
          { text: "Handheld saw with water, outdoors, 5 hours", bucket: "apf10", fb: "Handheld saw outdoors, more than 4 hours: APF 10. <cite>Table 1 (ii)</cite>" },
          { text: "Tuckpointing grinder with shroud and collector, 3 hours", bucket: "apf10", fb: "Mortar removal is the dustiest row: APF 10 even for 4 hours or less. <cite>Table 1 (xi)</cite>" },
          { text: "Tuckpointing grinder with shroud and collector, 6 hours", bucket: "apf25", fb: "Mortar removal over 4 hours: APF 25. The only APF 25 on the table. <cite>Table 1 (xi)</cite>" },
          { text: "Handheld grinder with shroud and collector, indoors, 3 hours", bucket: "none", fb: "Grinder (not mortar removal) indoors with shroud and collector: none for 4 hours or less. <cite>Table 1 (xii)</cite>" },
          { text: "Handheld grinder with shroud and collector, indoors, 6 hours", bucket: "apf10", fb: "Same grinder indoors past 4 hours: APF 10. <cite>Table 1 (xii)</cite>" },
          { text: "Rotary hammer with shroud and collector, all day", bucket: "none", fb: "Drills with a shroud and a compliant collector: none, any duration. <cite>Table 1 (vii)</cite>" }
        ],
        narration: "The controls are on and working. Tap a task, then tap the respirator Table 1 requires.",
        sb: { visual: "Ten task cards each with indoor/outdoor icon and an hours badge; three buckets with respirator pictograms.", search: "half face respirator construction; PAPR loose fitting",
              build: "Storyline drag-and-drop: 10 items, 3 targets, 2 tries per item. Variable M2_RespFirstTry. Per-item feedback layer with row citation. Rise alternative: Sorting activity." } },

      { type: "callout", variant: "warning", title: "The respirator is part of the row",
        body: "If the row lists APF 10 and nobody's wearing one, you're off Table 1. And a respirator only counts inside a respiratory protection program: medical evaluation, fit test, training. A dust mask from the truck isn't one.",
        cite: "1926.1153(e); 1910.134",
        narration: "The respirator is part of the row. If the row lists APF ten and nobody's wearing one, you're off Table 1. And a respirator only counts inside a respiratory protection program, with a medical evaluation, a fit test and training. A dust mask from the truck isn't one." },

      { type: "scenario", id: "m2-sc-dee-day", title: "Dee's long day",
        intro: "Dee is on the GC crew's dust work today. Three calls to make. Every one is about the row.",
        start: "plan",
        nodes: {
          plan: { speaker: "dee", text: "Plan for today: two and a half hours grinding patch high spots inside with the shroud and vac. Then two hours on the jackhammer outside, with water, breaking out the old sidewalk. Each one's under four hours, so no respirator, right?",
            choices: [
              { text: "Not today. Together that's four and a half hours of Table 1 work, so both tasks use the over-4-hour column: APF 10 for both.", next: "vac", tone: "good", fb: "Right. When Table 1 tasks in a shift add up to more than 4 hours, every task uses the more-than-4-hours column." },
              { text: "Right. Each task is under 4 hours, so none for either.", next: "vac", tone: "bad", fb: "Table 1 adds them up. 2.5 + 2 = 4.5 hours, so the over-4 column applies to each task.", cite: "1926.1153(c)(3)" },
              { text: "APF 10 on the jackhammer only, since it's the dustier tool", next: "vac", tone: "ok", fb: "Close, but the grinding also moves to its over-4 column, and indoors that's APF 10 too." }
            ] },
          vac: { speaker: "dee", text: "Ten o'clock. The vac on my grinder sounds different and there's dust drifting off the shroud. I've only got an hour left on this. Push through?",
            choices: [
              { text: "Stop. Pulse or clean the filter, check the hose and airflow, then restart. Dust stays at the tool.", next: "hose", tone: "good", fb: "A clogged filter means you're not getting the airflow the row requires. Fix the control, then work." },
              { text: "Push through. You've got your respirator on now.", next: "hose", tone: "bad", fb: "The respirator is one part of the row. A starved collector means the controls aren't fully and properly implemented, and Ray's patching right next to you." },
              { text: "Swap to a shop vac from the gang box", next: "hose", tone: "bad", fb: "A shop vac won't meet 99% filter efficiency with filter cleaning unless it's rated for it. Usually that's dust out the exhaust." }
            ] },
          hose: { speaker: "dee", text: "After lunch, on the jackhammer outside. The hose won't reach the last ten feet of sidewalk. It's maybe twenty minutes of breaking. Go dry with my APF 10 on?",
            choices: [
              { text: "No. Get another length of hose, or switch to a jackhammer with a shroud and collector. Then finish.", next: "end_good", tone: "good", fb: "Both are Table 1 options for jackhammers. Twenty minutes of dry breaking isn't." },
              { text: "Sure, you're wearing the respirator. It's twenty minutes.", next: "end_dry", tone: "bad", fb: "Dry breaking isn't a Table 1 option. That puts the task off the table." }
            ] },
          end_good: { end: true, outcome: "good", title: "Every row, all day",
            text: "Dee wore APF 10 for both tasks because the day added up past 4 hours. The vac got fixed before it became a dust cloud, and the hose got longer instead of the shortcut getting shorter. That's a CP running Table 1.",
            cite: "1926.1153(c)(1), (c)(3)" },
          end_dry: { end: true, outcome: "bad", title: "Off the table",
            text: "Dry jackhammering isn't in the row. Now that task has to meet the PEL another way, with an exposure assessment to prove it. Twenty minutes of hose would have been cheaper. And the dust drifts onto the clinic walkway.",
            cite: "1926.1153(c)(1); 1926.1153(d)" }
        },
        narration: "Dee is on the crew's dust work today. Three calls to make. Every one is about the row.",
        sb: { visual: "Dee (avatar) on Level 1 with grinder and shroud; then outside at the sidewalk with a jackhammer and water hose.", search: "jackhammer water dust suppression; grinder vacuum shroud",
              build: "Storyline branching: 3 decision slides (plan, vac, hose), 2 end slides. Variable M2_DeeScore (number, +1 per good). End slide outcome banner by tone. Replay resets." } },

      { type: "video", media: "vid_m2", caption: "Water and vacuum controls in practice.",
        watchFor: "Watch for water reaching the blade, a shroud that stays on the surface, and the collector's hose and filter. Ask: is anything here leaving visible dust?",
        narration: "Watch for water reaching the blade, a shroud that stays on the surface, and the collector's hose and filter. Ask yourself: is anything here leaving visible dust?" },

      { type: "callout", variant: "field-check", title: "Field check", input: true,
        body: "Pick one dust tool on your job right now. Which Table 1 row is it? Is every part of that row in place today, including the collector's filter rating?",
        narration: "Pick one dust tool on your job right now. Which Table 1 row is it? Is every part of that row in place today, including the collector's filter rating?" },

      { type: "continue" }
    ]},

    /* ------------------------------------------------------------------ */
    { id: "m2-l3", title: "Off the table", minutes: 6, blocks: [
      { type: "quote", speaker: "wes", mood: "pushback",
        text: "My guys have been grinding with whatever vac's on the truck for years. The grinder's on Table 1. We're covered.",
        narration: "My guys have been grinding with whatever vac's on the truck for years. The grinder's on Table 1. We're covered." },

      { type: "text", heading: "On the table means all of it",
        body: ["The tool being listed isn't enough. The row only protects you when every part is in place: the right control, maintained, the specs met, the respirator worn.",
               "If any piece is missing, or the task isn't listed at all, you're off the table. Then a different set of rules applies."],
        narration: "The tool being on the list isn't enough. The row only protects you when every part is in place. The right control, maintained, the specs met, the respirator worn. If any piece is missing, or the task isn't listed at all, you're off the table, and a different set of rules applies." },

      { type: "cards", title: "Myth or field truth: \"We're on Table 1\"", mode: "myth",
        cards: [
          { front: "Any vacuum hooked to the shroud makes it Table 1.", back: "The collector has to deliver the required airflow and have a 99% or better filter, plus filter cleaning or a cyclone. Most shop vacs don't.", verdict: "myth", cite: "Table 1 (vii), (xi), (xii)" },
          { front: "A little visible dust off a wet saw is normal.", back: "Water has to flow enough to minimize visible dust. Dust off a wet blade means low flow, a clogged line or a dry nozzle. Fix it.", verdict: "myth", cite: "1926.1153(c)(2)(ii)" },
          { front: "Indoors, Table 1 also wants the air moving.", back: "Indoors or enclosed, provide exhaust as needed to keep visible dust from building up.", verdict: "truth", cite: "1926.1153(c)(2)(i)" },
          { front: "Water grinding works anywhere.", back: "The handheld-grinder water option is outdoors only. Inside, use a shroud and collector.", verdict: "myth", cite: "Table 1 (xii)" },
          { front: "Running the tool the way the manufacturer says is part of the row.", back: "Every row says operate and maintain the tool per the maker's instructions to minimize dust. Missing guard, worn shroud seal, wrong blade: off the table.", verdict: "truth", cite: "1926.1153(c)(1) Table 1" }
        ],
        narration: "Myth or field truth. Flip each card.",
        sb: { visual: "Five flip cards, caution-stripe edge for myths, green edge for truths.", build: "Rise Flashcard grid; Storyline: 5 flip states with myth or truth stamp." } },

      { type: "process", title: "Off the table: the alternative route",
        steps: [
          { title: "Keep exposure at or under the PEL", body: "50 µg/m³ as an 8-hour time-weighted average. That's the limit, without counting any respirator." },
          { title: "Assess the exposure", body: "Performance option: air monitoring or objective data good enough to characterize it. Or scheduled monitoring: initial sampling, then repeat on a schedule set by the results." },
          { title: "Controls first, respirators second", body: "Use engineering and work-practice controls to get under the PEL where feasible. Respirators supplement, they don't replace." },
          { title: "Tell the crew in writing", body: "Within 5 working days of finishing an assessment, individually or posted. Over the PEL? Say what's being done about it." },
          { title: "Reassess when things change", body: "New process, controls, crew or work practices that could raise exposure at or above the action level: assess again." }
        ],
        narration: "Here's the route when you're off the table. Keep exposure at or under the PEL, fifty micrograms. Assess the exposure, by the performance option or scheduled monitoring. Controls first, respirators second. Tell the crew in writing within five working days. And reassess when things change.",
        sb: { visual: "Five-step process strip, gray to blue.", build: "Rise Process block, 5 steps." } },

      { type: "accordion", title: "Scheduled monitoring, if that's the route",
        items: [
          { title: "Below the action level (25 µg/m³)", body: "Monitoring may stop for the employees it represents." },
          { title: "At or above 25, at or under 50", body: "Repeat within 6 months." },
          { title: "Above the PEL (50 µg/m³)", body: "Repeat within 3 months, and fix the controls." },
          { title: "Coming back down", body: "Two consecutive results, taken at least 7 days apart, below the action level: monitoring may stop." }
        ],
        cite: "1926.1153(d)(2)(iii)",
        narration: "If the route is scheduled monitoring: below the action level, monitoring may stop. Between twenty-five and fifty, repeat within six months. Above fifty, repeat within three months. Two results in a row, at least seven days apart, below the action level, and you may stop.",
        sb: { build: "Rise accordion, 4 rows." } },

      { type: "sort", id: "m2-sort-route", title: "Table 1 or assessment?",
        prompt: "Which route is each task on today?",
        buckets: [
          { id: "table", label: "On Table 1", hint: "Every part of the row is in place" },
          { id: "assess", label: "Off the table", hint: "Meet the PEL; assess exposure" }
        ],
        items: [
          { text: "Sal core drilling with water running to the bit", bucket: "table", fb: "Rig-mounted core drill with water. Nothing else required. <cite>Table 1 (vi)</cite>" },
          { text: "Wes's grinder on a shop vac with a paper bag and no filter cleaning", bucket: "assess", fb: "The collector doesn't meet the row's filter specs. Off the table until it does. <cite>Table 1 (xii); 1926.1153(d)</cite>" },
          { text: "Bush-hammering a column face for a finish detail", bucket: "assess", fb: "Not a Table 1 task. It needs an exposure assessment and controls to meet the PEL. <cite>1926.1153(d)</cite>" },
          { text: "Tuckpointing 3 hours with a compliant shroud and collector, APF 10 worn", bucket: "table", fb: "Every part of row (xi) for 4 hours or less. <cite>Table 1 (xi)</cite>" },
          { text: "Walk-behind saw indoors with water but no respirators", bucket: "assess", fb: "Indoors the row requires APF 10. Missing it puts the task off the table. <cite>Table 1 (iv)</cite>" }
        ],
        narration: "Which route is each task on today? On Table 1, or off the table?",
        sb: { build: "Storyline drag-and-drop: 5 items, 2 targets. Per-item feedback layer. Rise alternative: Sorting activity." } },

      { type: "callout", variant: "monday", title: "Monday",
        body: "Print the Table 1 card. At the huddle, name each dust task and its row out loud, and add up the hours for anyone doing more than one. Then go look at the collectors' filter labels.",
        narration: "Monday. Print the Table 1 card. At the huddle, name each dust task and its row out loud, and add up the hours for anyone doing more than one. Then go look at the collectors' filter labels." },

      { type: "download", title: "Table 1 quick reference card", file: "jobaids/table1-quick-reference.html", pdf: "jobaids/pdf/table1-quick-reference.pdf",
        desc: "Front: the rows Riverside uses, controls and respirators for 4 hours or less and more than 4 hours. Back: the multi-task rule, indoor and water notes, and what to do when you're off the table." },

      { type: "continue" }
    ]}
  ],

  kc: { title: "Knowledge check: Table 1", questions: [
    { id: "m2-kc1", question: "A crew member runs a walk-behind saw with integrated water to cut joints in an enclosed Level 1 slab for 2 hours. What respirator does Table 1 require?", options: [
      { text: "None, because it's under 4 hours", correct: false, fb: "That's the outdoor answer. Indoors or enclosed, walk-behind saws need APF 10 at any duration." },
      { text: "APF 10", correct: true, fb: "Right. Walk-behind saws indoors or in an enclosed area: APF 10 in both columns." },
      { text: "APF 25", correct: false, fb: "APF 25 appears only on the mortar-removal grinder row over 4 hours." }],
      explain: "Table 1 (iv) walk-behind saws: integrated water to the blade; outdoors none; indoors or enclosed APF 10 for 4 hours or less and more than 4 hours.", cite: "1926.1153(c)(1) Table 1 (iv)" },
    { id: "m2-kc2", question: "Which dust collector meets Table 1 for a 5-inch tuckpointing grinder?", options: [
      { text: "Any shop vac with a hose that fits the shroud", correct: false, fb: "Airflow and filter specs apply." },
      { text: "At least 125 cfm, a filter 99% efficient or better, and a cyclonic pre-separator or filter-cleaning mechanism", correct: true, fb: "Right: 25 cfm per inch of wheel, 99% filter, cyclone or filter cleaning." },
      { text: "A HEPA vac, airflow doesn't matter", correct: false, fb: "Airflow matters: 25 cfm per inch of wheel diameter." }],
      explain: "Table 1 (xi): shroud and dust collection system providing 25 cfm or greater per inch of wheel diameter, filter with 99% or greater efficiency, and a cyclonic pre-separator or filter-cleaning mechanism.", cite: "1926.1153(c)(1) Table 1 (xi)" },
    { id: "m2-kc3", question: "Dee does 3 hours of outdoor handheld wet sawing and 2 hours of indoor grinding with a shroud and collector in one shift. Which column applies?", options: [
      { text: "4 hours or less for each, since each task is under 4", correct: false, fb: "Table 1 tasks in a shift are added together." },
      { text: "More than 4 hours for each task, because the total is 5 hours", correct: true, fb: "Right. APF 10 for the saw outdoors over 4, and APF 10 for the grinder indoors over 4." },
      { text: "More than 4 hours only for the longer task", correct: false, fb: "When the combined total is over 4 hours, every task uses the over-4 column." }],
      explain: "1926.1153(c)(3): when an employee performs more than one Table 1 task in a shift and the total duration is more than four hours, the respiratory protection for each task is the more-than-four-hours column.", cite: "1926.1153(c)(3)" },
    { id: "m2-kc4", question: "Wes's crew grinds with a shroud hooked to a bag-type shop vac with no filter rating. What's true?", options: [
      { text: "They're on Table 1 because handheld grinders are listed", correct: false, fb: "Listed isn't enough: every part of the row must be fully and properly implemented." },
      { text: "They're off Table 1 until the collector meets the specs; otherwise the employer must meet the PEL and assess exposure", correct: true, fb: "Right. Fix the collector to get back on the table." },
      { text: "They're fine if they wear APF 10", correct: false, fb: "A respirator doesn't make up for a missing engineering control in the row." }],
      explain: "Table 1 compliance requires full and proper implementation of the listed controls. Otherwise 1926.1153(d) applies: PEL of 50 µg/m³ and an exposure assessment.", cite: "1926.1153(c)(1); 1926.1153(d)" }
  ] }
});
