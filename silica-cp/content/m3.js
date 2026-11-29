/* ==========================================================================
   Module 3 — The written plan and the daily walk (15 min)
   Voice: Tasha (designated silica competent person), first person, peer to peer.
   Facts: docs/silica-cp/BUILD-SPEC.md §7 — housekeeping 1926.1153(f), ECP (g)(1)–(g)(4).
   ========================================================================== */
COURSE.addModule({
  id: "m3", num: 3, title: "The written plan and the daily walk", minutes: 15,
  build: "Storyline + Rise",
  tagline: "A plan in a binder doesn't stop dust. Your walk does.",
  hero: "img_m3_hero",
  objectives: [
    "Spot silica hazards on a walk: dry cutting, controls not working, dry sweeping, compressed air, missing exhaust indoors, and bystanders in someone else's dust.",
    "Check a written exposure control plan for its four required parts, its annual review and its named competent person.",
    "Stop dry sweeping and compressed-air cleanup with a compliant alternative, and restrict access so fewer people breathe the dust, including other employers' dust."
  ],
  citations: ["1926.1153(c)(2)(i)", "1926.1153(f)(1)", "1926.1153(f)(2)", "1926.1153(g)(1)(i)–(iv)", "1926.1153(g)(2)", "1926.1153(g)(3)", "1926.1153(g)(4)"],
  jobAids: [
    { title: "Competent person daily inspection checklist", file: "jobaids/cp-inspection-checklist.html", pdf: "jobaids/pdf/cp-inspection-checklist.pdf",
      desc: "Tasks today vs. the plan, tool controls, respirators, housekeeping, access and bystanders, and what you fixed. One clipboard page, front and back." },
    { title: "Written exposure control plan template", file: "jobaids/exposure-control-plan-template.html", pdf: "jobaids/pdf/exposure-control-plan-template.pdf",
      desc: "The four required sections, competent person designation, annual review and availability, with a filled Riverside example." }
  ],

  lessons: [
    /* ------------------------------------------------------------------ */
    { id: "m3-l1", title: "Decide first: spot it on the walk", minutes: 6, blocks: [
      { type: "hero", kicker: "Module 3 · The written plan and the daily walk", title: "Walk it before you read it",
        text: "Level 1, 9:20 a.m. Three trades are making dust. You've got 90 seconds. Find what's wrong before I tell you anything.",
        media: "img_m3_hero",
        narration: "Module three. Level one, nine twenty in the morning. Three trades are making dust. You've got ninety seconds. Find what's wrong before I tell you anything.",
        sb: { visual: "Full-bleed photo: indoor concrete work with dust control, everyone in full PPE.", search: "construction worker concrete dust control indoor", build: "Rise banner block." } },

      { type: "hotspot", id: "m3-hs-level1", scene: "level1", title: "Spot the hazard: Level 1 slab",
        intro: "Tap every silica hazard you see. Some things look like problems and aren't. Find five, or let the clock run out, then rank the three you'd fix first.",
        timeLimit: 90, minFind: 5, rank: true,
        hazards: ["dry-cut-saw", "dry-sweep", "vac-wrong-filter", "bystander-downwind", "compressed-air", "water-off", "no-exhaust"],
        narration: "Tap every silica hazard you see. Some things look like problems and aren't. Find five, or let the clock run out, then rank the three you'd fix first.",
        sb: { visual: "Illustrated scene assets/art/scene-level1.svg (1600×900). Regions from content/scenes.js 'level1': 7 hazards, 3 decoys (wet core drill, HEPA extractor, respirator worn).", search: "n/a (custom illustration)",
              build: "Storyline: one slide, 7 hotspot shapes (opacity 0) + 3 decoy hotspots. Variable M3_HazFound (number). 90 s countdown (soft limit). Each hotspot: state Found + layer with why / fix / cite. Decoy layer explains why it's fine. At M3_HazFound ≥ 5 or timer end: Rank layer (drag top 3). Feedback compares to severity." } },

      { type: "callout", variant: "note", title: "What the walk is really testing",
        body: "Nobody misses a guy cutting dry in a white cloud. What gets people is the stuff that looks handled: a vac hooked up with the wrong filter, a water hose that's attached but dry, an electrician who isn't 'part of the job' standing in the drift.",
        narration: "Nobody misses a guy cutting dry in a white cloud. What gets people is the stuff that looks handled. A vac hooked up with the wrong filter. A water hose that's attached but dry. An electrician who isn't part of the job, standing in the drift." },

      { type: "dialogue", title: "Dee and the push broom",
        lines: [
          { speaker: "tasha", text: "Dee, hold up. Put the broom down a sec." },
          { speaker: "dee", text: "Ray said get this cleaned up before the flooring guys come back." },
          { speaker: "ray", text: "Been sweeping concrete dust forty years, Tasha. It's a broom." },
          { speaker: "tasha", text: "Dry, it's a dust cannon, and Dee's face is right over it. Mist it and sweep, or grab the HEPA vac off Sal's cart." },
          { speaker: "ray", text: "Vac's slower." },
          { speaker: "tasha", text: "Slower than explaining to her why she's coughing? Vac it." }
        ],
        narration: "Dee, hold up. Put the broom down a sec. Ray said get this cleaned up before the flooring guys come back. Been sweeping concrete dust forty years, Tasha. It's a broom. Dry, it's a dust cannon, and Dee's face is right over it. Mist it and sweep, or grab the HEPA vac off Sal's cart. Vac's slower. Slower than explaining to her why she's coughing? Vac it.",
        sb: { visual: "Character dialogue: Tasha, Dee and Ray avatars, chat bubbles over a dim Level 1 background.", search: "female construction worker sweeping concrete dust", build: "Storyline dialogue slide, click-to-advance (6 lines), each line voiced by its character." } },

      { type: "callout", variant: "receipt", title: "The receipt: sweeping", cite: "1926.1153(f)(1)",
        body: "No dry sweeping or dry brushing where it could add to anyone's silica exposure, unless wet sweeping, HEPA vacuuming or another low-dust method truly isn't feasible. On a concrete slab, it almost always is.",
        narration: "No dry sweeping or dry brushing where it could add to anyone's silica exposure, unless wet sweeping, HEPA vacuuming or another low-dust method truly isn't feasible. On a concrete slab, it almost always is." },

      { type: "callout", variant: "receipt", title: "The receipt: compressed air", cite: "1926.1153(f)(2)",
        body: "No blowing off clothes or surfaces with compressed air where it could add to exposure, unless a ventilation system captures the dust cloud it makes, or there's no feasible alternative. Use a HEPA vac on clothes, or a damp wipe.",
        narration: "No blowing off clothes or surfaces with compressed air where it could add to exposure, unless a ventilation system captures the dust cloud it makes, or there's no feasible alternative. Use a HEPA vac on clothes, or a damp wipe." },

      { type: "callout", variant: "field-check", title: "Field check", input: true,
        body: "On your last concrete job, how did the floor get cleaned at the end of the day? Who did it, and with what? Jot it down. Nobody sees this but you.",
        narration: "On your last concrete job, how did the floor get cleaned at the end of the day? Who did it, and with what? Jot it down. Nobody sees this but you." }
    ]},

    /* ------------------------------------------------------------------ */
    { id: "m3-l2", title: "Find what's missing in the plan", minutes: 5, blocks: [
      { type: "text", heading: "The plan I'm implementing",
        body: [
          "Jordan wrote Riverside's exposure control plan. My job as the competent person is to make it true on the floor, every day.",
          "That only works if the plan matches the job. If the plan says 'water' and Wes's crew shows up with grinders and a vac, the plan is wrong, not the floor."
        ],
        narration: "Jordan wrote Riverside's exposure control plan. My job as the competent person is to make it true on the floor, every day. That only works if the plan matches the job. If the plan says water, and Wes's crew shows up with grinders and a vac, the plan is wrong, not the floor." },

      { type: "accordion", title: "What the written plan has to contain",
        items: [
          { title: "1 · The tasks", body: "Every task on the job that involves silica exposure: coring, saw-cutting, grinding, tuckpointing, anchor drilling. <cite>1926.1153(g)(1)(i)</cite>" },
          { title: "2 · Controls for each task", body: "The engineering controls, work practices and respirators used to limit exposure, task by task. For Table 1 tasks, that's the row. <cite>1926.1153(g)(1)(ii)</cite>" },
          { title: "3 · Housekeeping", body: "How dust gets cleaned up: wet sweeping, HEPA vacuums, no dry sweeping or compressed air. <cite>1926.1153(g)(1)(iii)</cite>" },
          { title: "4 · Restricting access", body: "How you keep people out of the dust when needed, to cut the number exposed and how much they get, including dust made by other employers. <cite>1926.1153(g)(1)(iv)</cite>" },
          { title: "Plus: review, availability, a named CP", body: "Reviewed for effectiveness at least once a year and updated as needed. Available on request to every covered worker, their designated representatives, and OSHA/NIOSH. A designated competent person who inspects to implement it. <cite>1926.1153(g)(2)–(g)(4)</cite>" }
        ],
        narration: "Four parts, minimum. The tasks. The controls for each task: engineering controls, work practices and respirators. Housekeeping. And how you restrict access, including dust made by other employers. Plus an annual review, availability to every covered worker, and a named competent person who inspects to make it happen." },

      { type: "checkreview", id: "m3-ecp-review", title: "Riverside's draft plan: find what's missing",
        intro: "This is the draft exposure control plan for the Level 1 phase. Tap every line that's wrong or missing something. There are six.",
        columns: ["Section", "What the draft says"],
        rows: [
          { cells: ["Tasks", "Core drilling MEP penetrations (Sal, cutting sub); saw-cutting slab joints, walk-behind saw, indoors; anchor drilling with rotary hammers (GC crew); grinding slab high spots (flooring sub); tuckpointing, adjacent clinic (mason crew)"] },
          { cells: ["Controls: core drilling", "Rig-mounted core drill with integrated water to the cutting surface. No respirator required."] },
          { cells: ["Controls: joint cutting", "Walk-behind saw with integrated water to the blade. Indoors: APF 10 respirator for any duration. Exhaust fan at the east bay door."] },
          { cells: ["Controls: slab grinding", "Handheld grinders with shroud and dust collector, 25 cfm per inch of wheel or more, 99% filter, filter cleaning. Respirator: none."],
            error: { text: "Indoors, a shrouded handheld grinder needs no respirator for 4 hours or less, but APF 10 for more than 4. Wes's crew grinds all day. The plan has to say APF 10.", cite: "1926.1153(c)(1) Table 1 (xii)" } },
          { cells: ["Controls: anchor drilling", "Rotary hammers with shroud and shop vac. HEPA vac to clean holes."],
            error: { text: "'Shop vac' isn't a spec. The dust collector has to move the airflow the tool maker calls for, with a filter 99% efficient or better and a filter-cleaning mechanism. Write that down, or someone buys a bag vac.", cite: "1926.1153(c)(1) Table 1 (vii)" } },
          { cells: ["Housekeeping", "Dry sweep the slab at end of shift. Blow down tools and clothes with shop air before lunch."],
            error: { text: "Both are what the standard says not to do. Wet sweep or HEPA vacuum the slab; HEPA vac or damp-wipe clothes and tools.", cite: "1926.1153(f)(1); 1926.1153(f)(2)" } },
          { cells: ["Restricting access", "Only the crew doing the task may be in the cutting area."],
            error: { text: "Too thin. Who sets the boundary, how it's marked, and how other employers' dust is handled: the electricians on Level 1, the open clinic next door and its air intakes.", cite: "1926.1153(g)(1)(iv)" } },
          { cells: ["Competent person", "To be assigned by the field."],
            error: { text: "The plan needs a designated competent person: a name, with authority to make frequent and regular inspections and correct problems. 'The field' can't stop anybody's saw.", cite: "1926.1153(g)(4)" } },
          { cells: ["Review", "Plan last reviewed: March 2024 (previous project)."],
            error: { text: "The plan has to be reviewed for effectiveness at least once a year and updated as needed. A two-year-old plan from another job doesn't know Wes's grinders exist.", cite: "1926.1153(g)(2)" } },
          { cells: ["Availability", "Copy in the site trailer; any covered worker or their representative can ask to see or copy it."] }
        ],
        findCount: 6,
        summary: "A plan can be complete on paper and wrong on the floor. Check it against what's actually happening today.",
        narration: "This is the draft exposure control plan for the Level one phase. Tap every line that's wrong or missing something. There are six.",
        sb: { visual: "Form-style graphic of a 2-column plan document; handwriting font for entries; Riverside header.", search: "n/a (custom form graphic)",
              build: "Storyline: table built from shapes; each row is a button with Selected state; Submit checks the 6 error rows (variables Row1Sel…Row10Sel); feedback layer lists caught/missed with reasons and cites." } },

      { type: "callout", variant: "tip", title: "Who fixes the plan",
        body: "I don't rewrite Jordan's plan on a clipboard. I tell Jordan what changed, today, with specifics: 'Wes is grinding 8 hours indoors, plan says no respirator.' The plan gets updated, and I make the floor match it.",
        narration: "I don't rewrite Jordan's plan on a clipboard. I tell Jordan what changed, today, with specifics. Wes is grinding eight hours indoors, and the plan says no respirator. The plan gets updated, and I make the floor match it." }
    ]},

    /* ------------------------------------------------------------------ */
    { id: "m3-l3", title: "Housekeeping, access and the inspection habit", minutes: 4, blocks: [
      { type: "sort", id: "m3-sort-housekeeping", title: "Allowed or not?",
        prompt: "Eight ways the Riverside crew cleans up. Put each one where it belongs.",
        buckets: [
          { id: "ok", label: "Good to go", hint: "Minimizes exposure" },
          { id: "no", label: "Stop it", hint: "Not allowed when a better method is feasible" }
        ],
        items: [
          { text: "Misting the slab, then sweeping", bucket: "ok", fb: "Good. Wet sweeping keeps the fines on the floor. <cite>1926.1153(f)(1)</cite>" },
          { text: "HEPA-filtered vacuum on the slab after grinding", bucket: "ok", fb: "Good. That's the go-to on an indoor slab. <cite>1926.1153(f)(1)</cite>" },
          { text: "Dry push broom because the vac is on another floor", bucket: "no", fb: "Stop it. 'The vac is upstairs' isn't infeasible. Go get it, or mist and sweep. <cite>1926.1153(f)(1)</cite>" },
          { text: "Blowing dust off a jacket with the shop-air nozzle", bucket: "no", fb: "Stop it. HEPA vac the clothes or brush them off wet. <cite>1926.1153(f)(2)</cite>" },
          { text: "Compressed air into a booth whose ventilation captures the dust cloud", bucket: "ok", fb: "Allowed. Compressed air is OK when a ventilation system effectively captures the cloud. <cite>1926.1153(f)(2)(i)</cite>" },
          { text: "Shoveling slurry from the core rig into a bucket", bucket: "ok", fb: "Fine. Wet slurry isn't airborne. Just don't let it dry out on the floor and get swept later." },
          { text: "Dry-brushing grinding dust off the slab edge 'just to finish up'", bucket: "no", fb: "Stop it. Dry brushing counts the same as dry sweeping. <cite>1926.1153(f)(1)</cite>" },
          { text: "Leaf blower to clear the Level 1 floor before the flooring crew", bucket: "no", fb: "Stop it. That puts every bit of fine dust back in the air for everyone on the floor." }
        ],
        narration: "Eight ways the Riverside crew cleans up. Put each one where it belongs.",
        sb: { visual: "Card per cleanup method with a small icon (broom, mist bottle, HEPA vac, air nozzle, shovel, leaf blower).", search: "HEPA vacuum construction; push broom concrete dust; compressed air nozzle",
              build: "Storyline drag-and-drop: 8 drag items, 2 drop targets. Per-item feedback layer. Rise alternative: Sorting activity." } },

      { type: "text", heading: "Restrict access: fewer people in the dust",
        body: [
          "The best respirator for the electrician on the ladder is not being downwind of Wes's grinder.",
          "When a task makes dust, I set a boundary, mark it, move bystanders out, and put the exhaust fan where it pulls dust away from people and away from the clinic's air intakes."
        ],
        narration: "The best respirator for the electrician on the ladder is not being downwind of Wes's grinder. When a task makes dust, I set a boundary, mark it, move bystanders out, and put the exhaust fan where it pulls dust away from people, and away from the clinic's air intakes." },

      { type: "art", src: "assets/art/m3-restricted-area.svg",
        alt: "Plan view of Riverside Level 1: a grinding zone inside a marked restricted-access boundary, airflow arrows pulling dust toward an exhaust fan at the east bay door, other trades working outside the boundary, and the adjacent clinic with its air intake on the far side.",
        caption: "Boundary, airflow, bystanders out, intakes protected. Other employers' dust counts too.",
        narration: "Here's Level one from above. The grinding zone is roped off and marked. The fan pulls dust toward the open bay door, away from the other trades and away from the clinic's air intake. Other employers' dust counts too.",
        sb: { visual: "Plan-view illustration assets/art/m3-restricted-area.svg.", search: "n/a (custom illustration)", build: "Rise: Image block with caption. Storyline: animate airflow arrows on entrance." } },

      { type: "callout", variant: "receipt", title: "The receipt", cite: "1926.1153(g)(1)(iv); 1926.1153(c)(2)(i)",
        body: "The plan has to say how you restrict access to keep the number of people exposed, and their exposure, down, including dust from other employers. Indoors, Table 1 tasks need exhaust as needed to keep visible dust from building up.",
        narration: "The plan has to say how you restrict access, to keep the number of people exposed and their exposure down, including dust from other employers. Indoors, Table 1 tasks need exhaust as needed to keep visible dust from building up." },

      { type: "checklist", id: "m3-cp-daily", title: "My daily silica walk (the short version)",
        items: [
          "Today's dusty tasks match the plan. Anything new goes to Jordan before it starts.",
          "Every water-fed tool: water actually reaching the blade or bit, no dry spots, no visible dust.",
          "Every vac and shroud: right collector, 99% filter, filter cleaning working, hose intact, shroud seated.",
          "Respirators match the Table 1 row and the hours, and the wearer is in the respirator program.",
          "No dry sweeping, dry brushing or compressed air. HEPA vac and misting on hand.",
          "Boundaries marked; bystanders and other trades out of the dust; exhaust running indoors.",
          "What I fixed, who I told, and when: written down."
        ],
        narration: "Here's my daily walk, the short version. Tasks match the plan. Water reaching the blade. Vacs and shrouds right. Respirators match the row and the hours. No dry sweeping or compressed air. Boundaries marked and bystanders out. And what I fixed, written down.",
        sb: { build: "Rise: Checklist in a text block, or Storyline checkbox list (local state only)." } },

      { type: "download", title: "Competent person daily inspection checklist", file: "jobaids/cp-inspection-checklist.html", pdf: "jobaids/pdf/cp-inspection-checklist.pdf",
        desc: "Tasks vs. plan, tool controls, respirators, housekeeping, access and bystanders, and a found-fixed-told log. One page, front and back.",
        sb: { build: "Rise: attachment, or a button linking to the PDF in the LMS package." } },

      { type: "download", title: "Written exposure control plan template", file: "jobaids/exposure-control-plan-template.html", pdf: "jobaids/pdf/exposure-control-plan-template.pdf",
        desc: "The four required sections, the competent person designation, annual review and availability. Filled Riverside example included.",
        sb: { build: "Rise: attachment, or a button linking to the PDF in the LMS package." } },

      { type: "callout", variant: "monday", title: "Monday",
        body: "Get a copy of your site's written plan. Read it against what's actually being cut, drilled and ground this week. Find one gap, and take it to whoever owns the plan before the task starts.",
        narration: "Monday. Get a copy of your site's written plan. Read it against what's actually being cut, drilled and ground this week. Find one gap, and take it to whoever owns the plan before the task starts." }
    ]}
  ],

  kc: { title: "Knowledge check: the plan and the walk", questions: [
    { id: "m3-kc1", question: "End of shift, the vac is on Level 3 and Dee grabs a push broom for the Level 1 slab. What's your call?", options: [
      { text: "Fine, as long as she sweeps slowly", correct: false, fb: "Slow dry sweeping is still dry sweeping." },
      { text: "Stop the dry sweep: mist and sweep, or bring the HEPA vac down", correct: true, fb: "Right. A feasible low-dust method exists, so dry sweeping isn't allowed." },
      { text: "Fine, if she wears a dust mask", correct: false, fb: "A mask doesn't make dry sweeping allowed, and a dust mask isn't a respirator in a program." }],
      explain: "Dry sweeping or brushing isn't allowed where it could add to exposure unless wet sweeping, HEPA vacuuming or another low-dust method isn't feasible.", cite: "1926.1153(f)(1)" },
    { id: "m3-kc2", question: "Which of these is NOT one of the four things a written exposure control plan must describe?", options: [
      { text: "Tasks that involve silica exposure", correct: false, fb: "That's (g)(1)(i). Required." },
      { text: "Housekeeping measures", correct: false, fb: "That's (g)(1)(iii). Required." },
      { text: "The brand of saw blade the crew must buy", correct: true, fb: "Right. The plan describes controls, not blade brands." },
      { text: "Procedures to restrict access, including other employers' dust", correct: false, fb: "That's (g)(1)(iv). Required." }],
      explain: "Tasks; controls (engineering, work practices, respirators) per task; housekeeping; restricting access, including exposures from other employers.", cite: "1926.1153(g)(1)" },
    { id: "m3-kc3", question: "How often must the employer review and evaluate the plan's effectiveness?", options: [
      { text: "At least once a year, and update it as needed", correct: true, fb: "Right. And sooner in practice when the work changes." },
      { text: "Only when OSHA asks", correct: false, fb: "No. At least annually." },
      { text: "Every three years", correct: false, fb: "Three years is the medical exam cycle, not the plan review." }],
      explain: "Review and evaluate the written plan's effectiveness at least annually and update it as necessary.", cite: "1926.1153(g)(2)" },
    { id: "m3-kc4", question: "Electricians from another company are pulling wire right in the drift from Wes's grinding. Whose problem is it?", options: [
      { text: "Theirs: they're not our employees", correct: false, fb: "Act on it. On a multi-employer site, restricting access and controlling the dust protects everyone, and the plan must cover your crew's exposure to other employers' dust." },
      { text: "Yours to act on: move them or the boundary, fix the airflow, and get it in the plan", correct: true, fb: "Right. Fewer people in the dust, whoever signs their checks." },
      { text: "Nobody's, as long as Wes's crew wears respirators", correct: false, fb: "Respirators on the grinders don't protect the people standing downwind." }],
      explain: "The written plan must describe procedures to restrict access to minimize the number of employees exposed, including exposures generated by other employers.", cite: "1926.1153(g)(1)(iv)" }
  ]}
});
