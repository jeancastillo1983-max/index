/* ==========================================================================
   Module 2 — Auditing stairways (15 min) · Competent person level (v2)
   The learner is the competent person: audits Stair 2, then opens it,
   corrects it first, or closes it now. Voice: Tasha (newly designated CP).
   Facts: docs/ladders-stairways/BUILD-SPEC.md §7 (1926.1051, 1926.1052, 1926.32(f)).
   ========================================================================== */
COURSE.addModule({
  id: "m2", num: 2, title: "Auditing stairways", minutes: 15,
  build: "Storyline + Rise",
  tagline: "A stair is open because you said so. Audit it like your name is on it.",
  hero: "img_m2_hero",
  objectives: [
    "Audit a temporary or permanent stairway against 1926.1052: pans filled or fitted with solid treads, handrail and stairrail at 4 or more risers or more than 30 inches, rail heights, landing guardrails, door platforms, clear and dry treads.",
    "Decide when to audit: before a stair is first used, after any change to it, and on your regular walks while it is temporary.",
    "Make the call on each stair (open it, fix it first, or close it now) and hold that call against schedule pressure from a subcontractor or the superintendent."
  ],
  citations: ["1926.32(f)", "1926.1050(b)", "1926.1051(a)(1)", "1926.1051(a)(3)", "1926.1051(b)", "1926.1052(a)(1)", "1926.1052(a)(4)–(7)", "1926.1052(b)(1)–(3)", "1926.1052(c)(1)", "1926.1052(c)(3)–(7)", "1926.1052(c)(11)–(12)"],
  jobAids: [{ title: "Stairway audit checklist", file: "jobaids/stair-ladder-walk-checklist.html", pdf: "jobaids/pdf/stair-ladder-walk-checklist.pdf",
              desc: "The competent person's stairway audit: pans, rails, heights, landings, doors, clear treads, your call on each stair, and a corrective-action log." }],

  lessons: [
    /* ------------------------------------------------------------------ */
    { id: "m2-l1", title: "Decide first: Stair 2 at 6:40", minutes: 5, blocks: [
      { type: "hero", kicker: "Module 2 · Auditing stairways", title: "Open it, fix it, or close it",
        text: "Stair 2 is steel pans with no concrete yet. Nate's crew wants it today. It's your call, and your name is on it.",
        media: "img_m2_hero",
        narration: "Module two. Stair 2 is steel pans with no concrete in them yet. Nate's crew wants it this morning. It's my call as the competent person, and today it's yours.",
        sb: { visual: "Full-bleed illustration of Stair 2: steel pan stairs, mid landing, Level 3 door.", search: "construction stairway steel stairs building interior", build: "Rise banner block with image overlay." } },

      { type: "scenario", id: "m2-sc-nate-stair", title: "Nate wants Stair 2",
        intro: "You're me, Tasha, the competent person on Riverside. It's 6:40. Nate's drywall crew is lining up at the bottom of Stair 2 with studs.",
        start: "n1",
        nodes: {
          n1: { speaker: "nate",
            text: "\"Stair 1 is all the way around the core. Twelve guys, fifty trips each. We're taking 2.\" You look up: empty pans, and no rail on the right side of the first flight. What's your call?",
            choices: [
              { text: "Close Stair 2 now. Barricade it, send the crew to Stair 1, and get treads and the rail in before it reopens.", next: "n2", tone: "good", fb: "That's the call. Empty pans and an open side are existing hazards you're authorized to correct on the spot. Close first, then fix.", cite: "1926.32(f); 1926.1052(b)(1)" },
              { text: "Let them use it if they go slow and keep one hand on the left rail.", next: "n2b", tone: "bad", fb: "You just approved foot traffic on unfilled pans with an open side. Slow doesn't fill a pan, and the studs take their hands." },
              { text: "Tell Nate it's his crew, his call. You'll mention it at the huddle.", next: "n2b", tone: "bad", fb: "On this site, the stair is yours to approve. Handing it to the sub's foreman isn't using the authority you were given." }
            ] },
          n2: { speaker: "marco",
            text: "Marco on the radio: \"I heard you shut 2. The drywall inspection is Thursday. How long?\"",
            choices: [
              { text: "\"Forty minutes. One sheet of plywood for treads, the rail goes back up, I walk it and reopen it. Stair 1 is open now.\"", next: "end_good", tone: "good", fb: "Give the superintendent the fix and the time, not just the no. That's what holds a stop.", cite: "1926.1052(b)(1), (b)(3); 1926.1052(c)(1)" },
              { text: "\"Fine, I'll reopen it at break and we'll fix it after the inspection.\"", next: "end_ok", tone: "ok", fb: "You held it for an hour, then gave it back with nothing fixed. The pans are just as empty at break." }
            ] },
          n2b: { speaker: "dee",
            text: "Ten minutes later Dee is halfway up with a bundle. Her boot catches a pan lip, the studs slide, and she grabs for a rail that isn't on the right side. She catches the left one.",
            choices: [
              { text: "Close the stair now, then fix the pans and the rail before anyone else goes up.", next: "end_ok", tone: "ok", fb: "Right fix, one near miss late. The audit should have closed it at 6:40.", cite: "1926.1052(b)(1)" },
              { text: "Help her restack the studs and let the crew keep going.", next: "end_bad", tone: "bad", fb: "Nothing changed. The next person up gets the same pans and the same open side." }
            ] },
          end_good: { end: true, outcome: "good", title: "Closed, fixed, reopened by 7:20",
            text: "Plywood treads cut to the pans, the rail back on, a push test at the top. You walk it and pull the barricade. Nate lost forty minutes, not a person. Marco has his answer in writing.", cite: "1926.1052(b)(1); 1926.1052(c)(1)" },
          end_ok: { end: true, outcome: "ok", title: "Fixed, but late",
            text: "The stair gets fixed eventually. But a call you made, or didn't make, left people on empty pans with an open side for longer than it took to fix them." },
          end_bad: { end: true, outcome: "bad", title: "You approved it by walking away",
            text: "Empty pans, an open side, and a full crew carrying studs. If you see it and let it run, you've approved it. Go back and close it." }
        },
        narration: "You're me, Tasha, the competent person on Riverside. It's six-forty. Nate's crew is lined up at Stair 2 with studs. Make the call.",
        sb: { visual: "Scenario: Tasha's POV at the bottom of Stair 2; Nate (yellow hat) with his crew; empty pans visible. Marco on the radio for node 2.", search: "construction foreman stairs crew", build: "Storyline branching: 4 decision slides + 3 outcome slides. Variable M2_StairCall (good/ok/bad) for the M4 debrief. Feedback layer per choice with citation." } },

      { type: "callout", variant: "receipt", title: "The receipt", cite: "1926.32(f); 1926.1052(b)(1)",
        body: "A competent person identifies existing and predictable hazards and is authorized to take prompt corrective measures. Here that means no foot traffic on unfilled pans until each one is filled or fitted with solid material to its top edge.",
        narration: "Here's the receipt. As competent person, you identify existing and predictable hazards, and you're authorized to fix them promptly. On Stair 2, that means nobody walks on unfilled pans until each one is filled, or fitted with solid material up to its top edge." },

      { type: "hotspot", id: "m2-hs-stair", scene: "stair", title: "Audit Stair 2",
        intro: "This is your audit. Tap everything that keeps Stair 2 from opening. Two things look wrong and are fine. Find at least four, then rank the three you'd correct first.",
        timeLimit: 75, minFind: 4, rank: true,
        hazards: ["pan-unfilled-in-use", "stairrail-missing", "handrail-missing", "landing-edge-open", "door-swing-landing", "stair-materials"],
        narration: "This is your audit. Tap everything that keeps Stair 2 from opening. Two things look wrong and are actually fine. Find at least four, then rank the three you'd correct first.",
        sb: { visual: "Illustrated scene assets/art/scene-stair.svg (1600×900); regions from content/scenes.js 'stair'.", search: "n/a (custom illustration)",
              build: "Storyline: one slide, 6 hazard hotspots (opacity 0) + 2 decoys (stairrail-good, pan-wood-filled). Variable HazFound. 75 s soft timer. Found state + why/fix/cite layer per hazard. When HazFound ≥ 4 or timer ends: Rank layer (drag top 3), framed as 'what you correct first'." } },

      { type: "callout", variant: "field-check", title: "Field check", input: true,
        body: "Which stair on your job is in use before it's finished? Who approved it for use, and when was it last checked?",
        narration: "Which stair on your job is in use before it's finished? Who approved it for use, and when did anyone last check it? Nobody sees this but you." },

      { type: "testout", id: "m2-testout-rails", title: "You probably already know this",
        text: "Next lesson is what you check on the rails, and the heights. Get all three right and you can skip it.",
        skips: ["m2-l2"],
        questions: [
          { question: "You're auditing a temporary stair with 3 risers and 24 inches of rise. Can you open it without rails?", options: [
            { text: "Yes: fewer than 4 risers and 30 inches or less", correct: true, fb: "Right. The trigger is 4 or more risers or more than 30 inches, whichever is less." },
            { text: "No: every stair needs rails before you open it", correct: false, fb: "Not under 1926.1052(c)(1). Below both triggers rails aren't required, though they're still a good idea." },
            { text: "Only if nobody carries material on it", correct: false, fb: "Carrying doesn't change the trigger: 4 risers or more than 30 inches." }] },
          { question: "You measure a handrail on the flight. What range passes?", options: [
            { text: "30 to 37 inches", correct: true, fb: "Right, measured from the tread at the nosing line." },
            { text: "42 inches, plus or minus 3", correct: false, fb: "That's a guardrail, like on a landing edge. Handrails are 30 to 37." },
            { text: "At least 24 inches", correct: false, fb: "Too low. 30 to 37 inches." }] },
          { question: "The open side of a landing has a handrail but nothing else. Pass or fail?", options: [
            { text: "Fail: landing edges need a guardrail system", correct: true, fb: "Right. Landings get guardrails, built to Subpart M." },
            { text: "Pass: a handrail is enough on a landing", correct: false, fb: "A handrail is for the flight. The landing edge needs a guardrail." },
            { text: "Pass, if the landing is under 12 feet up", correct: false, fb: "No height exception for landing edges under 1926.1052(c)(12)." }] }
        ],
        narration: "Next lesson is what you check on the rails, and the heights. Get all three right and you can skip it.",
        sb: { build: "Storyline 3-question quiz; on pass set Skip_M2L2 = True and mark lesson complete; on fail continue to lesson 2." } },

      { type: "continue", label: "Continue to lesson 2" }
    ] },

    /* ------------------------------------------------------------------ */
    { id: "m2-l2", title: "What you check: rails, landings, doors", minutes: 5, blocks: [
      { type: "text", heading: "Four risers or 30 inches. Whichever comes first.",
        body: ["At 4 or more risers, or more than 30 inches of rise, a stair can't pass your audit without at least one <b>handrail</b> and a <b>stairrail</b> on every open side.",
               "Handrail is for the hand. Stairrail keeps a body from going over the side. One rail can do both if it's 36 to 37 inches. <cite>1926.1052(c)(1), (c)(7)</cite>"],
        narration: "Four risers, or more than thirty inches of rise, whichever comes first. Past that, the stair can't pass your audit without at least one handrail and a stairrail on every open side. The handrail is for the hand. The stairrail keeps a body from going over the side. One rail can do both jobs if it sits at thirty-six to thirty-seven inches." },

      { type: "match", id: "m2-match-rails", title: "Your audit numbers",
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
          { text: "Measure from here", target: "t-nosing", fb: "Measure rail heights from the tread surface in line with the riser face, at the forward edge of the tread. <cite>1926.1052(c)(6)</cite>" },
          { text: "4+ risers or > 30 in → rails", target: "t-rise", fb: "The trigger for a handrail plus a stairrail on each open side. <cite>1926.1052(c)(1)</cite>" }
        ],
        narration: "Drag each number onto the part of the stair you'd check it on. Measure the way an inspector does: from the front edge of the tread.",
        sb: { visual: "assets/art/m2-stair-rails.svg, blueprint style elevation (no numbers baked in).", search: "n/a (custom diagram)", build: "Storyline drag-and-drop: 6 tags, 6 invisible drop targets at the listed % positions. Snap to center, one tag per target, Submit, per-tag feedback layer with citation." } },

      { type: "callout", variant: "tip", title: "Your audit: the push and the gap",
        body: "Push down and out on the top rail near the top of the flight: it has to take 200 pounds. Then check a temporary handrail has at least 3 inches of clearance from the wall so a hand fits around it.",
        cite: "1926.1052(c)(5); 1926.1052(c)(11)",
        narration: "Two checks that take ten seconds. Push down and out on the top rail near the top of the flight. It has to take two hundred pounds without failing. Then make sure a temporary handrail has at least three inches of clearance from the wall, so a hand actually fits around it." },

      { type: "cards", title: "Myth or field truth: the audit", mode: "myth",
        cards: [
          { front: "Caution tape on the open side is good enough while the rail is out for a delivery.", back: "Tape is a warning, not a stairrail. Close the stair, or put the rail back the minute the delivery is through.", verdict: "myth", cite: "1926.1052(c)(1)" },
          { front: "A door that swings across the top step means the stair fails your audit until there's a platform.", back: "True. A door opening onto a stair needs a platform, and the open door can't shrink it below 20 inches of usable width.", verdict: "truth", cite: "1926.1052(a)(4)" },
          { front: "A sturdy spiral stair is fine as temporary access.", back: "Spiral stairs are allowed only when they'll be a permanent part of the structure.", verdict: "myth", cite: "1926.1051(a)(1)" },
          { front: "Stud bundles on the landing are the trade's problem, not the audit's.", back: "Clear treads and landings are part of the audit. Material on a stair blocks the access point and trips people. Slippery spots get fixed before use.", verdict: "myth", cite: "1926.1051(a)(3); 1926.1052(a)(7)" }
        ],
        narration: "Myth or field truth. Flip each card.",
        sb: { build: "Rise flashcard grid, 4 cards; front = claim, back = verdict + why + cite." } },

      { type: "continue" }
    ] },

    /* ------------------------------------------------------------------ */
    { id: "m2-l3", title: "When you audit, and holding the call", minutes: 5, blocks: [
      { type: "timeline", title: "When the competent person audits a stair",
        items: [
          { label: "Before first use", title: "Temporary stair goes in", body: "Nobody uses it until you've walked it: pans filled or treaded, rails on, landings guarded, landings at least every 12 ft of rise. <cite>1926.1052(a)(1); 1926.1051(b)</cite>" },
          { label: "Every walk", title: "While it's temporary", body: "Rails get pulled for deliveries, treads shift, material piles up. Check it on your regular walk, every day it's in use." },
          { label: "After a change", title: "Something moved", body: "A rail removed, a door hung, a delivery, a pour scheduled. That's a predictable hazard: re-check before the next shift uses it. <cite>1926.32(f)</cite>" },
          { label: "Turnover", title: "Permanent stair", body: "Once it's finished and filled, it still needs its handrails, stairrails and clear, dry treads until the owner takes it." }
        ],
        narration: "When do you audit a stair? Before anyone uses a temporary stair the first time. On every walk while it's temporary. After anything changes, like a rail pulled for a delivery or a pour coming up. And a finished stair still gets checked until the owner takes it.",
        sb: { visual: "Four-step timeline with stair icons.", build: "Rise timeline block, 4 items." } },

      { type: "dialogue", title: "Holding the call",
        lines: [
          { speaker: "nate", text: "Concrete goes in next week. My guys have used those pans since Tuesday. Nobody's hurt." },
          { speaker: "tasha", text: "Nobody's hurt yet. One sheet of plywood gets you treads by 7:20. Until then it's Stair 1." },
          { speaker: "ray", text: "You're going to hold up twelve guys for forty minutes?" },
          { speaker: "tasha", text: "I'm holding up a stair. The guys can walk around. If I let it run, I approved it." }
        ],
        narration: "Concrete goes in next week. My guys have used those pans since Tuesday. Nobody's hurt. Nobody's hurt yet. One sheet of plywood gets you treads by seven-twenty. Until then it's Stair 1. You're going to hold up twelve guys for forty minutes? I'm holding up a stair. The guys can walk around. If I let it run, I approved it.",
        sb: { visual: "Dialogue: Nate (yellow hat), Tasha, Ray at the bottom of Stair 2.", search: "construction foreman discussion", build: "Storyline dialogue slide, click to advance." } },

      { type: "process", title: "Correcting Stair 2 before the pour",
        steps: [
          { title: "Close it", body: "Barricade the bottom and top, post a sign, send traffic to Stair 1. Tell the trades and the super." },
          { title: "Secure the pans", body: "Metal pan treads and landings secured in place before anything goes in them. <cite>1926.1052(a)(5)</cite>" },
          { title: "Fit solid treads", body: "Wood or other solid material, full width and depth, at least to the top edge of each pan. <cite>1926.1052(b)(1), (b)(3)</cite>" },
          { title: "Rails and landing guards", body: "Handrail and stairrail on every open side; guardrail on open landing edges. <cite>1926.1052(c)(1), (c)(12)</cite>" },
          { title: "Audit it, then open it", body: "Heights, the push test, projections, door swing, clear and dry treads. Log it. Then pull the barricade." }
        ],
        narration: "Here's the correction. Close it. Secure the pans. Fit solid treads up to the top edge of every pan. Get the rails and landing guards on. Then audit it, log it, and only then open it.",
        sb: { visual: "Five steps, one at a time, small icon per step.", search: "plywood stair treads construction", build: "Rise process block, 5 steps." } },

      { type: "sort", id: "m2-sort-stairs", title: "Your call on every stair",
        prompt: "Riverside stairs this week. Tap each one, then make the call.",
        buckets: [
          { id: "open", label: "Open it", hint: "Passes the audit" },
          { id: "fix", label: "Fix it first", hint: "Not in use yet" },
          { id: "close", label: "Close it now", hint: "People are on it" }
        ],
        items: [
          { text: "Stair 1: permanent, concrete-filled, handrail and stairrail both sides, treads clear", bucket: "open", fb: "Passes. This is where you send everyone while Stair 2 is down." },
          { text: "Stair 2 lower flight: pans fitted with plywood to the top edge, stairrail with midrail, handrail at 34 in", bucket: "open", fb: "Solid temporary treads, full rails, right heights. Open it and log it." },
          { text: "Stair 2 upper flight: empty pans, two plumbers on it right now", bucket: "close", fb: "People on unfilled pans. Stop it now, then fit treads. 1926.1052(b)(1)." },
          { text: "Loading dock: new 3-step wood stair, 24-inch rise, no rail", bucket: "open", fb: "Fewer than 4 risers and under 30 inches: rails aren't required. A rail is still a good idea." },
          { text: "Level 3 landing: open side, no guardrail, stair not opened yet", bucket: "fix", fb: "Nobody's on it yet. Guardrail on the open edge before it opens. 1926.1052(c)(12)." },
          { text: "Stair 2 handrail at 27 inches above the nosing line, stair in use", bucket: "close", fb: "Too low to grab when you need it, and people are using it. Close it until the rail is at 30 to 37 inches. 1926.1052(c)(6)." },
          { text: "New Level 2 door swings over the top step, door hung this morning, stair not reopened yet", bucket: "fix", fb: "Platform needed, 20 inches usable with the door open, before you reopen. 1926.1052(a)(4)." }
        ],
        narration: "Riverside stairs this week. Tap each one, then make the call: open it, fix it first, or close it now.",
        sb: { visual: "Seven text cards with stair icons; three drop buckets (green / amber / red).", build: "Storyline drag-and-drop, 3 drop targets, per-item feedback layer, submit when all placed. Rise alternative: Sorting activity." } },

      { type: "callout", variant: "monday", title: "Monday",
        body: "Audit every stair on your job before the huddle. Make a call on each one, open, fix first, or close now, and log it. If a sub pushes back, give the fix and the time.",
        narration: "Here's your Monday. Audit every stair on your job before the huddle. Make a call on each one, open it, fix it first, or close it now, and log it. If a sub pushes back, give them the fix and the time, not just the no." },

      { type: "download", title: "Stairway audit checklist",
        desc: "The competent person's stairway audit, your call on each stair, and a corrective-action log.",
        file: "jobaids/stair-ladder-walk-checklist.html", pdf: "jobaids/pdf/stair-ladder-walk-checklist.pdf",
        narration: "Print this one. It's the whole audit on one page, with a place to log your call and what you fixed." },

      { type: "continue" }
    ] }
  ],

  kc: { title: "Knowledge check: auditing stairways", questions: [
    { id: "m2-kc1", question: "Your audit finds a temporary stair with 5 risers and one open side with no rail. People aren't using it yet. What's your call?", options: [
      { text: "Fix it first: stairrail on the open side and at least one handrail before it opens", correct: true, fb: "Right. 4 or more risers triggers both, and nobody's exposed yet." },
      { text: "Open it with caution tape on the open side", correct: false, fb: "Tape isn't a rail. It fails your audit." },
      { text: "Open it: rails only matter above 6 feet", correct: false, fb: "The trigger is 4 risers or more than 30 inches, not 6 feet." }],
      explain: "Stairways with 4 or more risers or rising more than 30 inches need at least one handrail and a stairrail along each unprotected side.", cite: "1926.1052(c)(1)" },
    { id: "m2-kc2", question: "Nate's crew is already carrying studs up Stair 2's empty pans. The concrete is a week out. What do you do?", options: [
      { text: "Stop the traffic now, then fit solid treads to the top edge of each pan before reopening", correct: true, fb: "Right. Stop first, then correct. That's the authority 1926.32(f) gives you." },
      { text: "Let them finish this load, then close it", correct: false, fb: "Every trip on empty pans is exposure you can stop now." },
      { text: "Post a sign that says Use At Own Risk", correct: false, fb: "A sign doesn't fill a pan, and it isn't a correction." }],
      explain: "No foot traffic on pan stairs until the pans are filled or temporarily fitted with solid material at least to the top edge. A competent person takes prompt corrective measures.", cite: "1926.1052(b)(1); 1926.32(f)" },
    { id: "m2-kc3", question: "A rail on Stair 2 was pulled for a delivery yesterday and put back last night. When do you re-audit it?", options: [
      { text: "Before the next shift uses the stair", correct: true, fb: "Right. A change to the stair is a predictable hazard. Check it before people are on it." },
      { text: "At the end of the week", correct: false, fb: "Too late. The stair changed; check it before it's used." },
      { text: "Only if someone reports a problem", correct: false, fb: "Waiting for a report isn't identifying predictable hazards." }],
      explain: "A competent person identifies existing and predictable hazards. A rail removed and reinstalled is a change: verify it before the stair is used again.", cite: "1926.32(f); 1926.1052(c)(5)" },
    { id: "m2-kc4", question: "You measure the handrail on a flight in use at 39 inches above the nosing line. Pass or fail?", options: [
      { text: "Fail: handrails are 30 to 37 inches", correct: true, fb: "Right. Too high is as wrong as too low: it's not where a hand goes." },
      { text: "Pass: higher is safer", correct: false, fb: "A handrail has to be where a hand is. 30 to 37 inches." },
      { text: "Pass: 39 to 45 inches is the range", correct: false, fb: "That's the guardrail range. Handrails are 30 to 37 inches." }],
      explain: "Handrail height is 30 to 37 inches from the tread surface in line with the riser face at the forward edge of the tread.", cite: "1926.1052(c)(6)" }
  ] }
});
