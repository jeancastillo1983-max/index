/* ==========================================================================
   Module 2 — Stairways: rails, landings and pan stairs (15 min)
   Voice: Tasha (lead hand, competent person), first person, peer to peer.
   Facts: docs/ladders-stairways/BUILD-SPEC.md §7 (1926.1051, 1926.1052).
   ========================================================================== */
COURSE.addModule({
  id: "m2", num: 2, title: "Stairways: rails, landings and pan stairs", minutes: 15,
  build: "Storyline + Rise",
  tagline: "A stair under construction is a fall hazard with steps in it.",
  hero: "img_m2_hero",
  objectives: [
    "Recognize when a stairway needs a handrail and a stairrail system (4 or more risers or more than 30 inches of rise) and check their heights.",
    "Spot unprotected landings, door swings over a stairway and materials stored on treads, and fix them before anyone uses the stair.",
    "Keep foot traffic off unfilled pan stairs until the pans are filled or fitted with solid temporary treads."
  ],
  citations: ["1926.1050(b)", "1926.1051(a)(1)", "1926.1051(a)(3)", "1926.1052(a)(4)", "1926.1052(a)(6)–(7)", "1926.1052(b)(1)–(3)", "1926.1052(c)(1)", "1926.1052(c)(3)", "1926.1052(c)(4)–(6)", "1926.1052(c)(12)"],
  jobAids: [{ title: "Stairway & ladder walk checklist", file: "jobaids/stair-ladder-walk-checklist.html", pdf: "jobaids/pdf/stair-ladder-walk-checklist.pdf",
              desc: "One page for the competent person's walk: stair rails, handrails, landings, pans, door swing, ladders, access points, and what you fixed." }],

  lessons: [
    /* ------------------------------------------------------------------ */
    { id: "m2-l1", title: "Decide first: Stair 2 at 6:40", minutes: 5, blocks: [
      { type: "hero", kicker: "Module 2 · Stairways", title: "Rails, landings and pan stairs",
        text: "Stair 2 is the shortcut to Level 3. It's also steel pans with no concrete in them yet. You get the first call.",
        media: "img_m2_hero",
        narration: "Module two. Stair 2 is the shortcut everybody wants to Level 3. It's also steel pans with no concrete in them yet. Before I tell you anything, you get the first call.",
        sb: { visual: "Full-bleed photo: steel stairway under construction inside a building, worker in full PPE.", search: "construction stairway steel stairs building interior", build: "Rise banner block with image overlay." } },

      { type: "scenario", id: "m2-sc-dee-pans", title: "Dee and the studs",
        intro: "You're me, Tasha. It's 6:40, before the huddle. No timer, but Dee is already on the second step.",
        start: "n1",
        nodes: {
          n1: { speaker: "dee",
            text: "Dee has a bundle of 10-foot studs on one shoulder and is heading up Stair 2. \"Stair 1 is all the way around. This is way faster.\" The pans are empty. What do I do?",
            choices: [
              { text: "Stop Dee at the bottom. Nobody walks on empty pans. Send the studs up Stair 1.", next: "n2", tone: "good", fb: "Right call. Empty pans are a trip and ankle hazard on every step, and the standard keeps foot traffic off them.", cite: "1926.1052(b)(1)" },
              { text: "Tell Dee to watch the edges of the pans and take it slow.", next: "n2b", tone: "bad", fb: "Slow doesn't fill a pan. Each one is a 1½-inch lip and a hole for your boot, and Dee can't see her feet under that bundle." },
              { text: "Let Dee go up, then lay plywood on the pans later today.", next: "n2b", tone: "ok", fb: "The plywood idea is right. The timing isn't. Fix the stair before anyone uses it, not after." }
            ] },
          n2: { speaker: "dee",
            text: "\"Okay, but everybody's been using it all week. Even Nate's guys.\" She points up. The right side of the first flight has no rail at all.",
            choices: [
              { text: "Block the bottom of Stair 2, tell Marco, and get wood treads and the rail back before it opens.", next: "end_good", tone: "good", fb: "Close it, then fix it. A barricade and a sign hold the line until the treads and rail are in.", cite: "1926.1052(c)(1)" },
              { text: "Put caution tape across the open side and let people keep using it.", next: "end_tape", tone: "bad", fb: "Tape is a warning, not a stairrail. And the pans are still empty." }
            ] },
          n2b: { speaker: "dee",
            text: "Halfway up, Dee's boot catches a pan lip. She drops the bundle and grabs for a rail that isn't there on the right side. She catches the left one. Studs slide down the flight.",
            choices: [
              { text: "Get Dee down, close the stair, and fix the pans and rail before anyone else uses it.", next: "end_ok", tone: "ok", fb: "Right fix, one near miss late. The stair should have been closed before she stepped on it.", cite: "1926.1052(b)(1)" },
              { text: "Help her pick up the studs and finish the carry.", next: "end_tape", tone: "bad", fb: "Nothing changed. The next person up has the same pans and the same missing rail." }
            ] },
          end_good: { end: true, outcome: "good", title: "Stair 2 closed until it's ready",
            text: "Fifteen minutes and a sheet of plywood cut into treads. The rail goes back up before break. Dee takes Stair 1. Nobody had to almost fall first.", cite: "1926.1052(b)(1); 1926.1052(c)(1)" },
          end_ok: { end: true, outcome: "ok", title: "Fixed, after a near miss",
            text: "Dee's fine. The stair gets closed and fixed. But it took a dropped bundle to do what a two-minute look could have done at 6:40." },
          end_tape: { end: true, outcome: "bad", title: "Business as usual",
            text: "Tape on an open side and empty pans under every boot. Stairs are one of the places we get hurt most often, and this one is set up for it. Go back and close it." }
        },
        narration: "You're me, Tasha. It's six-forty, before the huddle. Dee is already on the second step with a bundle of studs. Make the call.",
        sb: { visual: "Character scenario: Tasha's POV at the bottom of Stair 2, Dee with studs on her shoulder; empty pans visible.", search: "construction worker carrying lumber stairs", build: "Storyline branching: 4 decision slides + 3 outcome slides. Variable M2_StairCall (good/ok/bad) for the M4 debrief. Feedback layer per choice." } },

      { type: "callout", variant: "receipt", title: "The receipt", cite: "1926.1052(b)(1)",
        body: "No foot traffic on pan stairs, except for the people building the stair, until each pan is filled or fitted with wood or other solid material at least to its top edge.",
        narration: "Here's the receipt. Nobody walks on pan stairs, except the crew building them, until each pan is filled with concrete or fitted with wood or other solid material up to its top edge." },

      { type: "hotspot", id: "m2-hs-stair", scene: "stair", title: "Spot the hazard: Stair 2",
        intro: "Two flights and a landing. Tap every hazard you see. Two things here look wrong and are actually fine. Find at least four, then rank the three you'd fix first.",
        timeLimit: 75, minFind: 4, rank: true,
        hazards: ["pan-unfilled-in-use", "stairrail-missing", "handrail-missing", "landing-edge-open", "door-swing-landing", "stair-materials"],
        narration: "Two flights and a landing. Tap every hazard you see. Two things here look wrong and are actually fine. Find at least four, then rank the three you'd fix first.",
        sb: { visual: "Illustrated scene assets/art/scene-stair.svg (1600×900); regions from content/scenes.js 'stair'.", search: "n/a (custom illustration)",
              build: "Storyline: one slide, 6 hazard hotspots (opacity 0) + 2 decoys (stairrail-good, pan-wood-filled). Variable HazFound. 75 s soft timer. Found state + why/fix/cite layer per hazard. When HazFound ≥ 4 or timer ends: Rank layer (drag top 3)." } },

      { type: "callout", variant: "field-check", title: "Field check", input: true,
        body: "Which stair on your job do people use before it's finished? Write down what's missing on it right now.",
        narration: "Which stair on your job do people use before it's finished? Write down what's missing on it right now. Nobody sees this but you." },

      { type: "testout", id: "m2-testout-rails", title: "You probably already know this",
        text: "This lesson covers when rails are required and how high they go. Get all three right and you can skip it.",
        skips: ["m2-l2"],
        questions: [
          { question: "A temporary stair has 3 risers and rises 24 inches. Does it need a handrail and stairrail?", options: [
            { text: "No: fewer than 4 risers and 30 inches or less", correct: true, fb: "Right. The trigger is 4 or more risers or more than 30 inches, whichever is less." },
            { text: "Yes: every stair needs rails", correct: false, fb: "Not under 1926.1052(c)(1). Below both triggers, rails aren't required (they're still a good idea)." },
            { text: "Only if workers carry material on it", correct: false, fb: "Carrying doesn't change the trigger: 4 risers or more than 30 inches." }] },
          { question: "Handrail height on a stairway must be…", options: [
            { text: "30 to 37 inches", correct: true, fb: "Right, measured from the tread surface at the nosing line." },
            { text: "42 inches, plus or minus 3", correct: false, fb: "That's a guardrail, like on a landing. Handrails are 30 to 37 inches." },
            { text: "At least 24 inches", correct: false, fb: "Too low. 30 to 37 inches." }] },
          { question: "The open side of a stairway landing needs…", options: [
            { text: "A guardrail system", correct: true, fb: "Right. Landings get guardrails, built to Subpart M." },
            { text: "A handrail", correct: false, fb: "A handrail is for your hand on the flight. The landing edge needs a guardrail." },
            { text: "Nothing, if the landing is less than 12 feet up", correct: false, fb: "No height exception for landing edges under 1926.1052(c)(12)." }] }
        ],
        narration: "This lesson covers when rails are required and how high they go. Get all three right and you can skip it.",
        sb: { build: "Storyline 3-question quiz; on pass set Skip_M2L2 = True and mark lesson complete; on fail continue to lesson 2." } },

      { type: "continue", label: "Continue to lesson 2" }
    ] },

    /* ------------------------------------------------------------------ */
    { id: "m2-l2", title: "Rails, landings, doors", minutes: 5, blocks: [
      { type: "text", heading: "Four risers or 30 inches. Whichever comes first.",
        body: ["Once a stair has 4 or more risers, or rises more than 30 inches, it needs at least one <b>handrail</b> and a <b>stairrail</b> on every open side.",
               "A handrail is what your hand slides on. A stairrail is the barrier that keeps you from going over the side. Different jobs, sometimes the same rail. <cite>1926.1052(c)(1)</cite>"],
        narration: "Four risers, or more than thirty inches of rise, whichever comes first. Past that, the stair needs at least one handrail, and a stairrail on every open side. The handrail is for your hand. The stairrail is the barrier that keeps you from going over the side. Sometimes one rail does both jobs, if it's the right height." },

      { type: "match", id: "m2-match-rails", title: "Put the numbers on the stair",
        src: "assets/art/m2-stair-rails.svg",
        alt: "Side elevation of a stair flight and landing: a handrail on the wall side, a stairrail with a midrail on the open side, a guardrail on the landing edge, a dashed nosing line along the tread edges, and a bracket showing the total rise.",
        targets: [
          { id: "t-handrail", x: 30, y: 50 },
          { id: "t-stairrail", x: 55, y: 32 },
          { id: "t-midrail", x: 55, y: 50 },
          { id: "t-landing", x: 86, y: 18 },
          { id: "t-nosing", x: 42, y: 72 },
          { id: "t-rise", x: 12, y: 62 }
        ],
        tags: [
          { text: "30–37 in", target: "t-handrail", fb: "Handrail height: 30 to 37 inches from the tread. <cite>1926.1052(c)(6)</cite>" },
          { text: "36 in min", target: "t-stairrail", fb: "Stairrails installed after 1991: at least 36 inches. If it also serves as the handrail, 36 to 37. <cite>1926.1052(c)(3), (c)(7)</cite>" },
          { text: "Midway, openings ≤ 19 in", target: "t-midrail", fb: "Midrail, screen, mesh or balusters between the top rail and the steps. No opening wider than 19 inches. <cite>1926.1052(c)(4)</cite>" },
          { text: "Guardrail 42 in ± 3", target: "t-landing", fb: "Open landing edges get a guardrail system to Subpart M: 42 inches, plus or minus 3. <cite>1926.1052(c)(12)</cite>" },
          { text: "Measure from here", target: "t-nosing", fb: "Rail heights are measured from the tread surface in line with the riser face, at the forward edge of the tread. <cite>1926.1052(c)(6)</cite>" },
          { text: "4+ risers or > 30 in → rails", target: "t-rise", fb: "That's the trigger for a handrail plus a stairrail on each open side. <cite>1926.1052(c)(1)</cite>" }
        ],
        narration: "Drag each number onto the part of the stair it belongs to. Measure rail heights the way an inspector does: from the front edge of the tread.",
        sb: { visual: "assets/art/m2-stair-rails.svg, blueprint style elevation (no numbers baked in).", search: "n/a (custom diagram)", build: "Storyline drag-and-drop: 6 tags, 6 invisible drop targets at the listed % positions. Snap to center, one tag per target, Submit, per-tag feedback layer with citation." } },

      { type: "callout", variant: "tip", title: "Foreman: the 200-pound push",
        body: "When you walk a stair, push down and out on the rail near the top. It has to take 200 pounds without failing. If it moves, it gets fixed before anyone uses that flight.",
        cite: "1926.1052(c)(5)",
        narration: "Foremen, here's the quick test. Push down and out on the rail near the top. It has to hold two hundred pounds without failing. If it moves, fix it before anyone uses that flight." },

      { type: "cards", title: "Myth or field truth: stairs", mode: "myth",
        cards: [
          { front: "Caution tape on the open side is fine while the rail is out for a delivery.", back: "Tape is a warning, not a stairrail. Close the stair, or put the rail back the minute the delivery's through.", verdict: "myth", cite: "1926.1052(c)(1)" },
          { front: "A door that swings across the top step needs a platform.", back: "Doors opening onto a stair need a platform, and the open door can't shrink it below 20 inches of usable width.", verdict: "truth", cite: "1926.1052(a)(4)" },
          { front: "A spiral stair is fine as temporary access if it's sturdy.", back: "Spiral stairs are only allowed when they'll be a permanent part of the building.", verdict: "myth", cite: "1926.1051(a)(1)" },
          { front: "A stud bundle parked on the landing for an hour is no big deal.", back: "Stuff on treads and landings is how people trip on stairs. Keep the access clear, and fix slippery spots before anyone uses it.", verdict: "myth", cite: "1926.1051(a)(3); 1926.1052(a)(7)" }
        ],
        narration: "Myth or field truth. Flip each card.",
        sb: { build: "Rise flashcard grid, 4 cards; front = claim, back = verdict + why + cite." } },

      { type: "continue" }
    ] },

    /* ------------------------------------------------------------------ */
    { id: "m2-l3", title: "Pan stairs and temporary treads", minutes: 5, blocks: [
      { type: "quote", speaker: "ray", mood: "pushback",
        text: "Concrete's going in next week. Everybody's been stepping on those pans since Tuesday. Nobody's hurt.",
        narration: "Concrete's going in next week. Everybody's been stepping on those pans since Tuesday. Nobody's hurt." },
      { type: "quote", speaker: "tasha", mood: "calm",
        text: "Nobody's hurt yet, Ray. One sheet of plywood and a saw gets us treads by break. Then it's a stair instead of a trap.",
        narration: "Nobody's hurt yet, Ray. One sheet of plywood and a saw gets us treads by break. Then it's a stair instead of a trap." },

      { type: "image", media: "img_pan_stairs", size: "wide", caption: "Steel pan stairs before the concrete fill. Every pan is a lip to catch a boot until it's filled or fitted with solid treads." },

      { type: "process", title: "Making Stair 2 usable before the pour",
        steps: [
          { title: "Close it", body: "Barricade the bottom and top and post a sign. Send traffic to Stair 1 until the fix is in." },
          { title: "Secure the pans", body: "Metal pan treads and landings get secured in place before anything goes in them. <cite>1926.1052(a)(5)</cite>" },
          { title: "Fit solid treads", body: "Wood or other solid material, full width and depth, at least up to the top edge of each pan. <cite>1926.1052(b)(1), (b)(3)</cite>" },
          { title: "Rails and landing guards", body: "Handrail and stairrail on every open side; guardrail on open landing edges. <cite>1926.1052(c)(1), (c)(12)</cite>" },
          { title: "Walk it, then open it", body: "Check rail heights, the 200-pound push, nails or projections, door swing, and a clear path. Then pull the barricade." }
        ],
        narration: "Here's how we make Stair 2 usable before the pour. Close it. Secure the pans. Fit solid treads up to the top edge of every pan. Get the rails and landing guards on. Then walk it, and only then open it.",
        sb: { visual: "Five steps, one at a time, small icon per step.", search: "plywood stair treads construction", build: "Rise process block, 5 steps." } },

      { type: "sort", id: "m2-sort-stairs", title: "Use it now, or fix it first?",
        prompt: "These are real stairs on Riverside this week. Tap each one, then tap where it belongs.",
        buckets: [
          { id: "use", label: "OK to use now" },
          { id: "fix", label: "Fix before anyone uses it" }
        ],
        items: [
          { text: "Stair 1: permanent, concrete-filled, handrail and stairrail both sides", bucket: "use", fb: "Finished and railed. This is the stair we send people to." },
          { text: "Stair 2 lower flight: pans fitted with plywood to the top edge, stairrail with midrail, handrail", bucket: "use", fb: "Solid temporary treads and full rails. Good to go until the pour." },
          { text: "Stair 2 upper flight: empty pans", bucket: "fix", fb: "No foot traffic on unfilled pans. Fit solid treads first. 1926.1052(b)(1)." },
          { text: "Loading dock: the new 3-step wood stair (24-inch rise), no rail", bucket: "use", fb: "Fewer than 4 risers and under 30 inches, so rails aren't required. A rail is still a good idea." },
          { text: "Level 3 landing: open side, no guardrail", bucket: "fix", fb: "Open landing edges need a guardrail system. 1926.1052(c)(12)." },
          { text: "Stair 2: handrail 27 inches above the nosing line", bucket: "fix", fb: "Too low. Handrails are 30 to 37 inches. 1926.1052(c)(6)." },
          { text: "Level 2 door opens onto the top step, no platform", bucket: "fix", fb: "A door opening onto a stair needs a platform at least 20 inches wide with the door open. 1926.1052(a)(4)." }
        ],
        narration: "These are real stairs on Riverside this week. Tap each one, then tap where it belongs.",
        sb: { visual: "Seven text cards with small stair icons; two drop buckets (green / amber).", build: "Storyline drag-and-drop, 2 drop targets, per-item feedback layer, submit when all placed. Rise alternative: Sorting activity." } },

      { type: "callout", variant: "monday", title: "Monday",
        body: "Walk every stair on your job before the huddle. Rails, handrails, landing edges, pans, doors, stuff on the treads. Close anything that fails, and write down what you fixed.",
        narration: "Here's your Monday. Walk every stair on your job before the huddle. Rails, handrails, landing edges, pans, doors, and anything parked on the treads. Close anything that fails, and write down what you fixed." },

      { type: "download", title: "Stairway & ladder walk checklist",
        desc: "One page for the walk: stairs, ladders, access points, and a corrective-action log.",
        file: "jobaids/stair-ladder-walk-checklist.html", pdf: "jobaids/pdf/stair-ladder-walk-checklist.pdf",
        narration: "Print this one. It's the same walk, on one page, with a spot to log what you fixed." },

      { type: "continue" }
    ] }
  ],

  kc: { title: "Knowledge check: stairways", questions: [
    { id: "m2-kc1", question: "A temporary stair has 5 risers. What does it need along its one open side?", options: [
      { text: "A stairrail system, plus at least one handrail on the stair", correct: true, fb: "Right. 4 or more risers triggers both." },
      { text: "Caution tape and a sign", correct: false, fb: "Tape isn't a rail." },
      { text: "Nothing, as long as it rises less than 6 feet", correct: false, fb: "The trigger is 4 risers or 30 inches, not 6 feet." }],
      explain: "Stairways with 4 or more risers or rising more than 30 inches need at least one handrail and a stairrail along each unprotected side.", cite: "1926.1052(c)(1)" },
    { id: "m2-kc2", question: "Stair 2's pans are empty and the concrete is a week out. Nate's crew wants to use it today. What has to happen first?", options: [
      { text: "Fit the pans with wood or other solid material at least to the top edge of each pan", correct: true, fb: "Right. Then it's usable (with rails in place)." },
      { text: "Nothing, if they walk carefully", correct: false, fb: "No foot traffic on unfilled pans except for stair construction." },
      { text: "Put a sign at the bottom that says Use At Own Risk", correct: false, fb: "A sign doesn't fill a pan." }],
      explain: "No foot traffic on pan stairs until the pans are filled or temporarily fitted with solid material at least to the top edge.", cite: "1926.1052(b)(1)" },
    { id: "m2-kc3", question: "You measure a stair handrail at 39 inches above the nosing line. Is it compliant?", options: [
      { text: "No: handrails are 30 to 37 inches", correct: true, fb: "Right. Too high is as wrong as too low: it's hard to grab." },
      { text: "Yes: higher is always safer", correct: false, fb: "A handrail has to be where your hand is. 30 to 37 inches." },
      { text: "Yes: anything between 39 and 45 inches works", correct: false, fb: "That's the guardrail range. Handrails are 30 to 37 inches." }],
      explain: "Handrail height is 30 to 37 inches from the tread surface in line with the riser face at the forward edge of the tread.", cite: "1926.1052(c)(6)" },
    { id: "m2-kc4", question: "The Level 3 landing of Stair 2 has one open side, 14 feet above the floor below. What protects it?", options: [
      { text: "A guardrail system", correct: true, fb: "Right. Landing edges get guardrails built to Subpart M." },
      { text: "A handrail at 30 to 37 inches", correct: false, fb: "Too low for a landing edge, and the wrong kind of rail." },
      { text: "A stairrail at 36 inches", correct: false, fb: "Stairrails are for the flight. Landings need a guardrail." }],
      explain: "Unprotected sides and edges of stairway landings must have guardrail systems meeting Subpart M.", cite: "1926.1052(c)(12)" }
  ] }
});
