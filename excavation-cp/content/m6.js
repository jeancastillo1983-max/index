/* ==========================================================================
   Module 6 — Protective systems: slope, shore or shield (50 min)
   Voice: Tasha, first person. Decide first, then the standard behind it.
   Facts: docs/excavation-cp/BUILD-SPEC.md §7 (1926.652, Appendices A–F).
   Slope math: setback per side = depth × ratio (H:V); top width = bottom + 2 × setback.
   ========================================================================== */
COURSE.addModule({
  hero: "img_m6_hero",
  id: "m6", num: 6, title: "Protective systems: slope, shore or shield", minutes: 50,
  build: "Storyline",
  tagline: "Dirt doesn't negotiate. Pick a system it can't argue with.",
  objectives: [
    "State when a protective system is required: 5 feet or deeper unless the cut is entirely in stable rock, and under 5 feet whenever the competent person sees signs of a potential cave-in.",
    "Use Appendix B to set maximum allowable slopes (stable rock, Type A ¾:1, Type B 1:1, Type C 1½:1) and calculate the width a sloped excavation needs at the top.",
    "Explain the shoring options: timber per Appendix C, aluminum hydraulic shoring per the manufacturer's tabulated data first and Appendix D only when that data can't be used.",
    "Verify a trench shield against its tabulated data: depth and soil rating, the 2-foot rule below the box, no one inside while it moves vertically, safe entry and exit, and the 18-inch rule when the soil above is sloped.",
    "Select a protective system with the Appendix F logic, and know that anything over 20 feet needs a registered professional engineer's design."
  ],
  citations: ["1926.652(a)", "1926.652(b)", "1926.652(c)", "1926.652(d)", "1926.652(e)", "1926.652(f)", "1926.652(g)", "1926.650(b)", "Subpart P App. A", "App. B", "App. C", "App. D", "App. E", "App. F"],
  jobAids: [{ title: "Protective system selection guide", file: "jobaids/protective-system-selection.html", pdf: "jobaids/pdf/protective-system-selection.pdf",
              desc: "Appendix F as a field flow: when you need protection, slope ratios and the top-width math, shoring and shield checks, and when to call the engineer." }],

  lessons: [
    /* ------------------------------------------------------------------ */
    { id: "m6-l1", title: "When protection is required", minutes: 10, blocks: [
      { type: "hero", media: "img_m6_hero", kicker: "Module 6 · Protective systems", title: "Slope it, shore it, or shield it",
        text: "Every trench at Riverside gets one of three answers. Before I explain anything, make a call.",
        narration: "Module six. Every trench at Riverside gets one of three answers: slope it, shore it, or shield it. Before I explain anything, make a call.",
        sb: { visual: "Photo: trench shield in a sloped utility excavation, crew in full PPE.", search: "trench box excavation utility crew" } },

      { type: "poll", id: "m6-poll-depth", question: "The storm lateral is 4½ feet deep in stiff clay. Do you need a protective system?",
        options: [
          { label: "No. Under 5 feet, never.", pct: 41 },
          { label: "Yes. Every trench, every time.", pct: 17 },
          { label: "Depends on what my examination of the ground shows.", pct: 42 }
        ],
        note: "Under 5 feet is the only depth where your judgment decides. If you see any sign of a potential cave-in, it gets protected.",
        narration: "The storm lateral is four and a half feet deep in stiff clay. Do you need a protective system? Pick one, then see how other foremen answered.",
        sb: { build: "Rise knowledge check (survey style) or Storyline freeform pick-one with static result bars." } },

      { type: "text", heading: "The rule, in plain words",
        body: [
          "Everyone in an excavation is protected from cave-ins by an adequate system. Two exceptions only.",
          "One: the cut is entirely in stable rock. Two: it's under 5 feet and <b>my examination of the ground</b> shows no sign of a potential cave-in.",
          "Under 5 feet is a judgment call. It's mine, and I make it fresh every time."
        ],
        narration: "Here's the rule in plain words. Everyone in an excavation is protected from cave-ins by an adequate system. Two exceptions only. The cut is entirely in stable rock. Or it's under five feet and my examination of the ground shows no sign of a potential cave-in. Under five feet is a judgment call. It's mine, and I make it fresh every time." },

      { type: "accordion", items: [
        { title: "5 feet or deeper", body: "A protective system, period, unless it's entirely stable rock. Slope, bench, shore or shield, designed by one of the four options in the standard. <cite>1926.652(a)(1)</cite>" },
        { title: "Under 5 feet", body: "Protection when my look at the ground shows any sign: cracks, sloughing, water, vibration, disturbed soil. No signs, no system required. I write down what I checked. <cite>1926.652(a)(1)(ii)</cite>" },
        { title: "Over 20 feet", body: "A registered professional engineer designs it. Appendix B slopes and the Appendix C and D shoring tables stop at 20 feet. <cite>1926.652(b)–(c); App. B, F</cite>" },
        { title: "Strong enough for the real load", body: "Whatever goes in has to resist every load it can reasonably get: soil, water, spoil, the excavator parked up top. <cite>1926.652(a)(2)</cite>" }
      ],
        narration: "Four lines to remember. Five feet or deeper: a protective system unless it's all stable rock. Under five feet: protection when the ground shows any sign. Over twenty feet: an engineer designs it. And whatever goes in has to handle the real load.",
        sb: { visual: "Depth gauge graphic: 0–5 ft (CP judgment), 5–20 ft (system required: App. A–F or tabulated data), 20 ft+ (RPE design).", build: "Rise accordion; Storyline: 4 tabs on a depth ruler." } },

      { type: "quote", speaker: "ray", mood: "pushback",
        text: "Four and a half feet? I can step out of that. We've never put a box in anything that shallow.",
        narration: "Four and a half feet? I can step out of that. We've never put a box in anything that shallow." },

      { type: "callout", variant: "field-check", title: "Measure it, don't eyeball it",
        body: "Measure depth from the top of the bank to the bottom of the cut at the deepest point a worker will stand, including any bell hole. A 4½-foot trench with a 1-foot bell hole is a 5½-foot trench.",
        narration: "Field check. Measure depth from the top of the bank to the bottom of the cut at the deepest point a worker will stand, including any bell hole. A four and a half foot trench with a one foot bell hole is a five and a half foot trench." },

      { type: "mcq", id: "m6-mcq-under5", question: "4½-foot trench, stiff clay. You see a hairline crack running parallel to the edge, 2 feet back. What now?",
        options: [
          { text: "Protect it: slope, shore or shield before anyone goes in", correct: true, fb: "Right. A crack parallel to the edge is a sign of a potential cave-in. Under 5 feet, that sign is what triggers protection. <cite>1926.652(a)(1)(ii)</cite>" },
          { text: "It's under 5 feet, so no system is required", correct: false, fb: "Under 5 feet is only exempt when your examination shows no indication of a cave-in. A tension crack is one. <cite>1926.652(a)(1)(ii)</cite>" },
          { text: "Let the crew in but keep them away from that side", correct: false, fb: "A wall that cracks on one side can fail on that side while they're bent over the pipe. Protect it first." }
        ],
        explain: "Under 5 feet, the competent person's examination decides. Any indication of a potential cave-in means a protective system.",
        narration: "Four and a half feet, stiff clay, and a hairline crack running parallel to the edge. What now?" },

      { type: "continue" }
    ]},

    /* ------------------------------------------------------------------ */
    { id: "m6-l2", title: "Sloping and benching", minutes: 14, blocks: [
      { type: "text", heading: "Slope = the soil type decides the angle",
        body: "Sloping cuts the walls back so the soil has nothing to fall with. Appendix B gives the steepest slope each soil type allows. The weaker the soil, the flatter the slope and the wider the hole at the top.",
        narration: "Sloping cuts the walls back so the soil has nothing to fall with. Appendix B gives the steepest slope each soil type allows. The weaker the soil, the flatter the slope, and the wider the hole at the top." },

      { type: "table", title: "Appendix B, Table B-1: maximum allowable slopes (20 feet or less)",
        headers: ["Soil", "Max slope (H : V)", "Angle from horizontal", "For every foot down, go back…"],
        rows: [
          ["Stable rock", "Vertical", "90°", "0 ft"],
          ["Type A", "¾ : 1", "53°", "¾ ft (9 in)"],
          ["Type B", "1 : 1", "45°", "1 ft"],
          ["Type C", "1½ : 1", "34°", "1½ ft"]
        ],
        note: "Type A short-term (open 24 hours or less, 12 feet deep or less): ½ : 1 (63°). Over 20 feet: engineer-designed. Signs of distress: cut back at least another ½ : 1 flatter. <cite>App. B, Table B-1</cite>",
        narration: "Here's Appendix B, table B-1. Stable rock can stand vertical. Type A, three quarters to one. Type B, one to one. Type C, one and a half to one. For every foot down, Type C goes back a foot and a half on each side.",
        sb: { build: "Rise table block. Storyline: static table on the calculator base layer for reference." } },

      { type: "art", src: "assets/art/m6-slopes.svg", alt: "Four trench cross-sections, each 8 feet deep with a 4-foot bottom: stable rock with vertical walls 4 feet wide at the top; Type A at three-quarters to one, 16 feet at the top; Type B at one to one, 20 feet at the top; Type C at one and a half to one, 28 feet at the top. A worker in full PPE stands in each.",
        caption: "Same trench, same 8 feet, four soils. Type C needs a hole 28 feet wide at the top.",
        narration: "Same trench, same eight feet, four soils. In stable rock it's four feet wide at the top. In Type C, it's twenty-eight.",
        sb: { visual: "assets/art/m6-slopes.svg (flat, 4 panels).", build: "Rise image block; Storyline: image with 4 hotspots that zoom each panel." } },

      { type: "process", title: "The math, three steps",
        steps: [
          { title: "1 · Classify the soil", body: "Type A, B, C or stable rock. That gives you the ratio: ¾, 1 or 1½ feet back for every foot down. Layered? Use the weakest layer." },
          { title: "2 · Setback per side", body: "<b>Setback = depth × ratio.</b> Type C, 8 feet deep: 8 × 1½ = 12 feet back on each side." },
          { title: "3 · Width at the top", body: "<b>Top width = bottom width + 2 × setback.</b> 4-foot bottom: 4 + 12 + 12 = 28 feet. Now check: do you have 28 feet, and room for spoil 2 feet past that?" }
        ],
        narration: "The math is three steps. One, classify the soil to get your ratio. Two, setback equals depth times ratio. Type C, eight feet deep, is twelve feet back on each side. Three, top width equals bottom width plus two setbacks. Four plus twelve plus twelve is twenty-eight feet. Then check you actually have that room, plus two feet for spoil.",
        sb: { build: "Rise process block (3 steps). Storyline: 3 states on one slide." } },

      { type: "scenario", id: "m6-slopecalc", title: "Slope calculator: five Riverside cuts",
        intro: "Work each one out on your phone or in your head. Bottom width is the width you need at the bottom of the cut. Wrong answers show the worked math.",
        start: "c1",
        nodes: {
          c1: { speaker: "tasha", art: "assets/art/m6-slopes.svg",
            text: "<b>Cut 1 · Sanitary lateral, sand and old fill (Type C, 1½ : 1).</b> 8 feet deep, 4-foot bottom. How wide is it at the top?",
            choices: [
              { text: "28 feet", next: "c2", tone: "good", fb: "Right. Setback 8 × 1½ = 12 ft per side. Top = 4 + 12 + 12 = 28 ft. <cite>App. B, Table B-1</cite>" },
              { text: "16 feet", next: "c2", tone: "bad", fb: "You set back only one side. Setback 8 × 1½ = 12 ft, on <b>both</b> sides: 4 + 12 + 12 = 28 ft." },
              { text: "20 feet", next: "c2", tone: "bad", fb: "That's 1 : 1, the Type B slope. Type C is 1½ : 1: 8 × 1½ = 12 ft per side, so 4 + 24 = 28 ft." }
            ] },
          c2: { speaker: "tasha",
            text: "<b>Cut 2 · Roof drain line, stiff clay with a few fissures (Type B, 1 : 1).</b> 6 feet deep, 4-foot bottom. Top width?",
            choices: [
              { text: "16 feet", next: "c3", tone: "good", fb: "Right. Setback 6 × 1 = 6 ft per side. Top = 4 + 6 + 6 = 16 ft. Fissured clay can't be Type A. <cite>App. A; App. B</cite>" },
              { text: "13 feet", next: "c3", tone: "bad", fb: "That's ¾ : 1, a Type A slope. Fissured soil is never Type A. Type B: 6 × 1 = 6 ft per side, 4 + 12 = 16 ft." },
              { text: "22 feet", next: "c3", tone: "ok", fb: "Safe, since flatter is always allowed, but you dug 6 extra feet of width. Type B is 1 : 1: 4 + 6 + 6 = 16 ft." }
            ] },
          c3: { speaker: "tasha",
            text: "<b>Cut 3 · Footing excavation, unfissured hard clay, no vibration, never disturbed (Type A, ¾ : 1).</b> 10 feet deep, 4-foot bottom. Top width?",
            choices: [
              { text: "19 feet", next: "c4", tone: "good", fb: "Right. Setback 10 × ¾ = 7½ ft per side. Top = 4 + 7½ + 7½ = 19 ft. <cite>App. B, Table B-1</cite>" },
              { text: "24 feet", next: "c4", tone: "ok", fb: "That's the Type B slope, 1 : 1. Legal, just bigger than you need. Type A: 10 × ¾ = 7½ per side, 4 + 15 = 19 ft." },
              { text: "11½ feet", next: "c4", tone: "bad", fb: "One side only. 10 × ¾ = 7½ ft on <b>each</b> side: 4 + 7½ + 7½ = 19 ft." }
            ] },
          c4: { speaker: "tasha",
            text: "<b>Cut 4 · Same Type A footing, but it's open less than 24 hours.</b> Appendix B allows a short-term ½ : 1 slope in Type A up to 12 feet deep. At 10 feet, what's the setback per side?",
            choices: [
              { text: "5 feet", next: "c5", tone: "good", fb: "Right. 10 × ½ = 5 ft per side, top = 4 + 10 = 14 ft. Only Type A, only 12 ft or less, only open 24 hours or less. <cite>App. B, Table B-1 note</cite>" },
              { text: "7½ feet", next: "c5", tone: "ok", fb: "That's the regular ¾ : 1. Fine and legal. The short-term ½ : 1 gives 10 × ½ = 5 ft per side." },
              { text: "Short-term means you can cut it vertical", next: "c5", tone: "bad", fb: "No. Short-term Type A is still ½ : 1, about 63°. Vertical is only for stable rock. 10 × ½ = 5 ft per side." }
            ] },
          c5: { speaker: "tasha",
            text: "<b>Cut 5 · The street tie-in on Riverside Avenue. Old fill and sand, traffic vibration, water at 9 feet (Type C).</b> 11 feet deep, 4-foot bottom. Top width?",
            choices: [
              { text: "37 feet", next: "fit", tone: "good", fb: "Right. 11 × 1½ = 16½ ft per side. Top = 4 + 16½ + 16½ = 37 ft." },
              { text: "26 feet", next: "fit", tone: "bad", fb: "That's 1 : 1. The street is Type C: 11 × 1½ = 16½ ft per side, 4 + 33 = 37 ft." },
              { text: "20½ feet", next: "fit", tone: "bad", fb: "One side only. 16½ ft on <b>each</b> side: 4 + 33 = 37 ft." }
            ] },
          fit: { speaker: "marco",
            text: "\"Thirty-seven feet? The lane closure gives us about 24, curb to centerline stripe. And there's a sidewalk and a gas main on the far side.\"",
            choices: [
              { text: "Then sloping is off the table here. We shield it with a box rated for 11 feet in Type C, and the data sheet rides in the truck.", next: "end", tone: "good", fb: "Right call. When the slope won't fit, you shore or shield. <cite>1926.652(c)(2); App. F</cite>" },
              { text: "Slope what fits and steepen the rest a little", next: "end_bad", tone: "bad", fb: "Steeper than 1½ : 1 in Type C isn't a slope option. It's an unprotected wall." },
              { text: "Slope it under the sidewalk and patch it later", next: "end_bad", tone: "bad", fb: "Undermining the sidewalk needs its own support system. And the gas main sits right there. <cite>1926.651(i)(3)</cite>" }
            ] },
          end: { end: true, outcome: "good", title: "You can do the math, and you know when it doesn't fit",
            text: "Setback = depth × ratio. Top = bottom + 2 × setback. Type C at 11 feet needs 37 feet of surface. When you don't have it, the answer is shoring or a shield, not a steeper slope.",
            cite: "1926.652(b); App. B, Table B-1" },
          end_bad: { end: true, outcome: "bad", title: "A slope that doesn't fit isn't a slope",
            text: "Appendix B gives the steepest slope allowed. Anything steeper is an unprotected wall, and undermining the sidewalk adds a second hazard. On the street, a rated shield or engineered shoring is the answer.",
            cite: "1926.652(b)(1)–(2); 1926.651(i)(3)" }
        },
        narration: "Slope calculator. Five Riverside cuts. Work each one out, then pick the answer. Wrong answers show you the worked math.",
        sb: { visual: "Cross-section that redraws per node: soil color by type, depth and bottom dimension labeled, top width shown after answer.",
              build: "Storyline: one slide per cut. Number variables Depth, Bottom, Ratio; Setback = Depth × Ratio; Top = Bottom + 2 × Setback (Adjust variable triggers on slide start). 3 choice buttons per cut; feedback layer shows worked math using %Setback% and %Top% references. Last cut branches to the Marco 'does it fit' slide. Optional free-entry version: numeric entry field with ±0.5 ft tolerance." } },

      { type: "text", heading: "Benching: steps instead of a ramp",
        body: "Benching cuts the wall back in steps. It's allowed in Type A, and in Type B only in cohesive soil. The steps still have to sit inside the soil's slope line. Type C gets no benching at all.",
        narration: "Benching cuts the wall back in steps instead of one ramp. It's allowed in Type A, and in Type B only in cohesive soil. The steps still have to sit inside the slope line for that soil. Type C gets no benching at all." },

      { type: "art", src: "assets/art/m6-benching.svg", alt: "Three cross-sections: Type A multiple benches inside a three-quarters to one envelope, each bench no more than 4 feet high; Type B benches in cohesive soil inside a one to one envelope; Type C benching crossed out, with a one and a half to one slope shown instead.",
        caption: "Benches live inside the slope line. Type C: slope it 1½ : 1, or shore or shield.",
        narration: "Benches live inside the slope line. In Type C, slope it one and a half to one, or shore or shield.",
        sb: { visual: "assets/art/m6-benching.svg", build: "Rise image block." } },

      { type: "accordion", items: [
        { title: "Bench height", body: "Each bench in the Appendix B drawings is 4 feet high or less. Check the figure for your soil before you cut. <cite>App. B, Figures B-1.1, B-1.2</cite>" },
        { title: "Vertical lower portion (Type A)", body: "An unsupported vertical side at the bottom is 3½ feet max in a trench 8 feet or less. 8 to 12 feet deep: 1 : 1 above it, still 3½ feet max. <cite>App. B, Figure B-1.1</cite>" },
        { title: "Box or shoring at the bottom, slope above", body: "The support or shield has to stick up at least 18 inches above the top of the vertical side. Then slope above it for the soil type. <cite>App. B, Figures B-1.1–B-1.3</cite>" },
        { title: "Working on the face", body: "Nobody works on a sloped or benched face above other workers unless the people below are protected from anything that falls, rolls or slides. <cite>1926.652(f)</cite>" }
      ],
        narration: "A few details. Each bench is four feet high or less in the Appendix B drawings. In Type A, an unsupported vertical side at the bottom is three and a half feet max. If you put a box or shoring at the bottom and slope above it, the box sticks up at least eighteen inches above the vertical side. And nobody works on a slope above other workers unless the people below are protected.",
        sb: { build: "Rise accordion, 4 items." } },

      { type: "continue" }
    ]},

    /* ------------------------------------------------------------------ */
    { id: "m6-l3", title: "Shoring", minutes: 8, blocks: [
      { type: "text", heading: "When you can't lay it back, hold it up",
        body: "Shoring pushes on the walls so they can't move. Timber, aluminum hydraulic, pneumatic, screw jacks. Every one of them is only as good as the data it was installed from.",
        narration: "When you can't lay it back, you hold it up. Shoring pushes on the walls so they can't move: timber, aluminum hydraulic, pneumatic, screw jacks. Every one of them is only as good as the data it was installed from." },

      { type: "tabs", items: [
        { title: "Aluminum hydraulic", media: "img_hydraulic_shoring",
          body: "The manufacturer's tabulated data comes first: spacing, cylinder size, sheeting, depth, soil type. Appendix D is the fallback only when the manufacturer's data can't be used. Type C needs sheeting behind the wales. <cite>1926.652(c)(1)–(2); App. D</cite>" },
        { title: "Timber", body: "Appendix C tables size the uprights, wales and cross braces by soil type and depth, for trenches up to 20 feet. Extra surcharge, like a heavy machine at the edge, can make the table members too small. <cite>1926.652(c)(1); App. C</cite>" },
        { title: "Other systems", body: "Pneumatic and hydraulic shores, trench jacks, shields: Appendix E shows them. Each one goes in by its own tabulated data or an engineer's design. <cite>App. E; 1926.652(c)(2)–(4)</cite>" }
      ],
        narration: "Three families. Aluminum hydraulic shoring: the manufacturer's tabulated data comes first, Appendix D only when that data can't be used, and Type C needs sheeting. Timber: Appendix C tables, up to twenty feet. Everything else: its own tabulated data or an engineer's design.",
        sb: { visual: "Photo per tab: aluminum hydraulic shores with plywood sheeting; timber uprights and cross braces; trench jacks.", search: "hydraulic trench shoring; timber shoring trench", build: "Rise tabs block, 3 tabs." } },

      { type: "sequence", id: "m6-seq-shore", title: "Shoring goes in and comes out in an order",
        prompt: "Put the steps for a hydraulic shore installation in order, from arriving at the trench to backfilling.",
        items: [
          "Check the manufacturer's tabulated data for this depth and soil type",
          "Inspect the shores, cylinders and sheeting for damage",
          "Set the shores from the top, with nobody in the unprotected trench",
          "Pressurize and confirm each shore is tight to the wall",
          "Crew enters inside the shored section only",
          "Remove from the bottom up, backfilling as the shores come out"
        ],
        fb: "Data first, then inspection, then install from outside the trench. Removal starts at the bottom and backfill follows it up. <cite>1926.652(c)(2); 1926.652(d); 1926.652(e)(1)</cite>",
        narration: "Shoring goes in and comes out in an order. Put these steps in sequence.",
        sb: { build: "Storyline sequence drag-and-drop (6 items) or Rise sorting." } },

      { type: "callout", variant: "warning", title: "Damaged? Out of service.",
        body: "A bent rail, leaking cylinder or cracked upright gets examined by the competent person. If there's doubt, it's out of service until an engineer approves it. Tag it and set it aside.",
        cite: "1926.652(d)(3)",
        narration: "A bent rail, a leaking cylinder, a cracked upright: I examine it. If there's any doubt, it's out of service until an engineer approves it. Tag it and set it aside." },

      { type: "callout", variant: "field-check", title: "The 2-foot gap at the bottom",
        body: "You can dig up to 2 feet below the bottom of the shores, but only if the system is rated for the full depth and there's no sign of soil coming out from behind or below it. Watch the toe.",
        cite: "1926.652(e)(2)(i)",
        narration: "Field check. You can dig up to two feet below the bottom of the shores, but only if the system is rated for the full depth of the trench and there's no sign of soil coming out from behind or below it. Watch the toe." },

      { type: "continue" }
    ]},

    /* ------------------------------------------------------------------ */
    { id: "m6-l4", title: "Shields and tabulated data", minutes: 10, blocks: [
      { type: "quote", speaker: "nina", mood: "calm",
        text: "The box is my office. I'm in there eight hours. I just want to know somebody checked the plate.",
        narration: "The box is my office. I'm in there eight hours. I just want to know somebody checked the plate." },

      { type: "text", heading: "A shield doesn't hold the dirt back. It protects whoever is inside it.",
        body: "A trench box lets the wall fail around it while the crew stays safe inside. That only works if it's rated for the depth and the soil, set right, and the crew stays inside it.",
        narration: "A shield doesn't hold the dirt back. It protects whoever is inside it. A trench box lets the wall fail around it while the crew stays safe. That only works if it's rated for the depth and the soil, set right, and the crew stays inside." },

      { type: "labeled", src: "assets/art/m6-trench-box.svg",
        alt: "Cross-section of a trench shield in Type C soil: steel side panels with lifting lugs, two spreaders, a data plate, a ladder inside the box, a pipe layer at work, an open gap behind the right panel, the box rising above the vertical trench side, sloped soil above, a spoil pile set back from the edge, and the floor dug a short distance below the box.",
        markers: [
          { x: 38.9, y: 65, title: "Data plate and tabulated data", body: "Max depth by soil type. The manufacturer's tabulated data stays on the job, and you follow every limit in it. Deviations need the manufacturer's written approval. <cite>1926.652(c)(2)</cite>" },
          { x: 38.9, y: 35.3, title: "Lift points", body: "Rigged at the lugs only. Nobody inside while the box is being installed, removed or moved vertically. <cite>1926.652(g)(1)(iv)</cite>" },
          { x: 48.4, y: 42.9, title: "Spreaders", body: "The right size and pinned. Never pull one to make room for pipe unless the manufacturer's data allows it." },
          { x: 60.6, y: 66.7, title: "Gap at the wall", body: "Set the box to limit lateral movement. A big gap lets the wall run and the box shift. Backfill it or close it up. <cite>1926.652(g)(1)(ii)</cite>" },
          { x: 65, y: 41.3, title: "18 inches above the vertical side", body: "If the soil above is sloped, the box sticks up at least 18 inches above the top of the vertical wall. <cite>App. B</cite>" },
          { x: 36.1, y: 87.8, title: "No more than 2 feet below", body: "Digging under the box: 2 feet max, only if rated for full depth and nothing is running from below it. <cite>1926.652(g)(2)</cite>" },
          { x: 55.3, y: 27.8, title: "Ladder inside the box", body: "Get in and out inside the protection, within 25 feet of travel. Climbing over the end or walls is how people get caught. <cite>1926.652(g)(1)(iii); 1926.651(c)(2)</cite>" },
          { x: 6.9, y: 21.7, title: "Spoil set back", body: "At least 2 feet from the edge, and the box's rating has to cover any surcharge it adds. <cite>1926.651(j)(2)</cite>" }
        ],
        narration: "Tap each marker on the trench box. The data plate, the lift points, the spreaders, the gap at the wall, the eighteen inch rule, the two foot rule, the ladder, and the spoil.",
        sb: { visual: "assets/art/m6-trench-box.svg", build: "Rise labeled graphic, 8 markers. Storyline: 8 hotspots with layers." } },

      { type: "match", id: "m6-box", title: "Check the box",
        src: "assets/art/m6-trench-box.svg",
        alt: "Cross-section of a trench shield with its data plate, lift lugs, spreaders, the gap behind one panel, the box top above the vertical wall, the floor below the box, the ladder and the spoil pile.",
        targets: [
          { id: "t-plate", x: 38.9, y: 65 },
          { id: "t-lug", x: 38.9, y: 35.3 },
          { id: "t-gap", x: 60.6, y: 66.7 },
          { id: "t-18", x: 65, y: 41.3 },
          { id: "t-2ft", x: 36.1, y: 87.8 },
          { id: "t-ladder", x: 55.3, y: 27.8 }
        ],
        tags: [
          { text: "Rated depth ≥ trench depth, this soil", target: "t-plate", fb: "The plate and the tabulated data set the limit. A box rated 8 ft in Type C doesn't go in an 11-ft Type C trench. 1926.652(c)(2)." },
          { text: "Nobody inside while it moves", target: "t-lug", fb: "No one in the shield while it's installed, removed or moved vertically. 1926.652(g)(1)(iv)." },
          { text: "Close or backfill the gap", target: "t-gap", fb: "Installed to restrict lateral movement. 1926.652(g)(1)(ii)." },
          { text: "≥ 18 in above the vertical side", target: "t-18", fb: "Slope above a shield? The shield extends at least 18 in above the vertical side. Appendix B." },
          { text: "≤ 2 ft below the box", target: "t-2ft", fb: "Only if rated for the full depth and no soil loss from behind or below. 1926.652(g)(2)." },
          { text: "In and out inside the box", target: "t-ladder", fb: "Protected from cave-ins while entering and exiting; egress within 25 ft. 1926.652(g)(1)(iii); 1926.651(c)(2)." }
        ],
        narration: "Check the box. Drag each rule onto the part of the drawing it applies to.",
        sb: { visual: "assets/art/m6-trench-box.svg, same as the labeled graphic.", build: "Storyline drag-and-drop: 6 drag tags, 6 invisible drop targets at the % positions. Snap to center; Submit; per-tag feedback with citation." } },

      { type: "scenario", id: "m6-sc-plate", title: "Monday, 6:40 a.m.: the box that showed up",
        start: "q",
        nodes: {
          q: { speaker: "wes", media: "img_trench_box",
            text: "\"Rental yard sent the 8-footer. The 12 is out on another job. Street cut's 11 feet. We'll just dig it a little shallower near the box.\"",
            choices: [
              { text: "Check the tabulated data. If the 8-footer isn't rated for 11 ft in Type C, it doesn't go in. Call the yard or stack a rated extension per the data.", next: "good", tone: "good", fb: "The data sets the limit, not the box's height and not the schedule." },
              { text: "Use it. 2 feet of digging below the box is allowed anyway.", next: "bad", tone: "bad", fb: "Only if the box is rated for the full depth. An 8-ft box in an 11-ft trench leaves 3 ft." },
              { text: "Use it and slope the top 3 feet back", next: "ok", tone: "ok", fb: "Could work, if the data allows it and the box stands 18 in above the vertical side. You haven't checked either yet." }
            ] },
          good: { end: true, outcome: "good", title: "Forty minutes late, 11 feet protected",
            text: "The yard sends a stacking kit approved in the tabulated data. Nina's crew starts at 7:20. Marco grumbles about forty minutes. Nobody talks about it again.",
            cite: "1926.652(c)(2); 1926.652(g)(1)(i)" },
          bad: { end: true, outcome: "bad", title: "Three feet of unrated wall",
            text: "The 2-foot allowance below a shield only applies when the shield is rated for the full depth of the trench. This box isn't. The bottom 3 feet are an unprotected Type C wall.",
            cite: "1926.652(g)(2)" },
          ok: { end: true, outcome: "ok", title: "Maybe. Check first.",
            text: "Sloping above a shield is a real option. The box has to stand at least 18 inches above the vertical side, the slope above has to be 1½ : 1 in Type C, and the tabulated data has to allow that setup. Check before you dig.",
            cite: "App. B; 1926.652(c)(2)" }
        },
        narration: "Monday, six-forty. The rental yard sent the wrong box. What do you do?",
        sb: { build: "Storyline branching, 1 decision, 3 outcome layers." } },

      { type: "cards", title: "Myth or field truth?", mode: "myth",
        cards: [
          { front: "\"The box makes the whole trench safe.\"", back: "Only inside it. Step past the open end to set pipe and you're in an unprotected trench.", verdict: "myth", cite: "1926.652(g)(1)(iii)" },
          { front: "\"Tabulated data can stay at the yard.\"", back: "It stays on the jobsite while the system is in use, and you follow every limit in it.", verdict: "myth", cite: "1926.652(c)(2)" },
          { front: "\"You can dig a little below the box.\"", back: "Up to 2 feet, only if it's rated for the full depth and nothing's coming out from under it.", verdict: "truth", cite: "1926.652(g)(2)" },
          { front: "\"Ride the box while the operator drags it ahead. Saves time.\"", back: "Nobody inside while a shield is installed, removed or moved vertically. Get out, move it, get back in.", verdict: "myth", cite: "1926.652(g)(1)(iv)" },
          { front: "\"Under 5 feet, no protection, no exceptions.\"", back: "Under 5 feet, your examination decides. Any sign of a cave-in and it gets protected.", verdict: "myth", cite: "1926.652(a)(1)(ii)" }
        ],
        narration: "Myth or field truth? Flip each card." },

      { type: "image", media: "img_box_rigged", size: "inline", caption: "Rigged at the lift points and clear of people. Nobody stays in a box while it is set, lifted or moved vertically.", narration: "Rigged right, lifted clear. And nobody is inside a box while it moves." },
      { type: "video", media: "vid_m6_box", caption: "Trench shields: setting, moving and working inside them.",
        watchFor: "Watch where the crew stands while the box is lifted, and how they get in and out.",
        narration: "Watch where the crew stands while the box is lifted, and how they get in and out." },

      { type: "continue" }
    ]},

    /* ------------------------------------------------------------------ */
    { id: "m6-l5", title: "Choosing the system", minutes: 8, blocks: [
      { type: "process", title: "Appendix F, the way I run it in my head",
        steps: [
          { title: "1 · Preliminary decisions", body: "How deep? Under 5 feet with no signs? Entirely stable rock? Over 20 feet means an engineer, full stop. Otherwise, pick slope or support." },
          { title: "2 · Sloping options", body: "Classify the soil (Appendix A). Use the Appendix B slope, the 1½ : 1 default with no classification, other tabulated data, or an engineer's design. Check you have the room." },
          { title: "3 · Shoring and shielding", body: "No room to slope? Manufacturer's tabulated data for the shield or shores, Appendix C timber or Appendix D aluminum, other tabulated data, or an engineer's design." }
        ],
        narration: "Here's Appendix F the way I run it. One: preliminary decisions. Depth, signs, stable rock. Over twenty feet means an engineer. Two: sloping options. Classify the soil, use Appendix B, or the one and a half to one default, or tabulated data, or an engineer. Three: no room to slope? Shoring or shielding from tabulated data, Appendix C or D, or an engineer.",
        sb: { visual: "Simplified Appendix F flowchart: three columns (Preliminary, Sloping, Shoring/Shielding).", build: "Rise process block; Storyline flowchart with clickable decision diamonds." } },

      { type: "scenario", id: "m6-select", title: "Three holes, one morning",
        intro: "Jordan asked me to sign off on the protective systems for this week's three excavations before the 6:30 huddle. You make the calls.",
        start: "pit",
        nodes: {
          pit: { speaker: "tasha", media: "img_sloped_excavation",
            text: "<b>The elevator pit.</b> 8 feet deep, sand and old fill (Type C), open site on all four sides, no traffic nearby. What goes in?",
            choices: [
              { text: "Slope all four sides at 1½ : 1. We have the room: 12 feet back on each side, plus 2 feet for spoil.", next: "lateral", tone: "good", fb: "Type C at 8 ft: 8 × 1½ = 12 ft per side. Open site, so it fits. <cite>App. B, Table B-1</cite>" },
              { text: "Bench it in 4-foot steps. Faster than sloping.", next: "pit_bench", tone: "bad", fb: "Benching isn't an Appendix B option in Type C." },
              { text: "Cut it vertical. Sand that's been sitting there for years is tight.", next: "pit_bench", tone: "bad", fb: "Vertical is for stable rock only." }
            ] },
          pit_bench: { speaker: "safety",
            text: "Jordan stops by: \"Type C doesn't get benched or cut vertical. Slope it at 1½ : 1, or shore or shield it. What do you want to do?\"",
            choices: [
              { text: "Slope it at 1½ : 1. We have the room.", next: "lateral", tone: "ok", fb: "Got there, with help. Type C: slope, shore or shield. <cite>App. B</cite>" }
            ] },
          lateral: { speaker: "ray", media: "img_pipe_laying",
            text: "<b>The storm lateral.</b> 5½ feet, stiff clay, a tension crack 2 feet back from the east edge. Ray: \"It's five and a half feet. Clay stands all day. No box. We'll be out by lunch.\"",
            choices: [
              { text: "\"5½ is over 5, and that crack tells me the clay is fissured, so it's Type B at best. A 1 : 1 slope or the 6-foot box. Your pick.\"", next: "street", tone: "good", fb: "Depth triggers it, the crack drops the classification, and you gave Ray two ways to say yes. <cite>1926.652(a)(1); App. A</cite>" },
              { text: "\"Fine, no box. But nobody gets near the east wall.\"", next: "lat_bad", tone: "bad", fb: "Over 5 feet, there's no 'stay away from that wall' option." },
              { text: "\"Dig it a foot shallower so it's under 5.\"", next: "lat_ok", tone: "ok", fb: "Under 5 feet still needs protection if you see signs. You saw a crack." }
            ] },
          lat_ok: { speaker: "ray",
            text: "Ray: \"The grade's set by the engineer, Tasha. The pipe goes where the pipe goes.\" He's right, and the crack's still there either way. Now what?",
            choices: [
              { text: "\"Then it's 1 : 1 or the 6-foot box. Pick one and we start.\"", next: "street", tone: "ok", fb: "Back on track. Depth and the crack both say protect it. <cite>1926.652(a)(1)</cite>" }
            ] },
          lat_bad: { end: true, outcome: "bad", title: "10:50 a.m.",
            text: "The east wall lets go along the crack while Dee is kneeling to set the bedding. It catches her to the knees. The crew pulls her out in two minutes, bruised and shaking. A 6-foot trench box was sitting on the trailer the whole time.",
            cite: "1926.652(a)(1); 1926.651(k)(2)" },
          street: { speaker: "marco", media: "img_street_work",
            text: "<b>The street tie-in.</b> 11 feet, Type C, lane closure about 24 feet wide, gas main on the far side. Marco: \"Whatever's fastest. The permit window doesn't move.\"",
            choices: [
              { text: "A trench box rated for at least 11 feet in Type C, set by its tabulated data, data sheet on site, ladder inside the box.", next: "deep", tone: "good", fb: "Slope won't fit (37 ft). A rated shield is the fast, legal answer. <cite>1926.652(c)(2); 1926.652(g)</cite>" },
              { text: "Timber shoring from the Appendix C tables", next: "deep", tone: "ok", fb: "Legal up to 20 ft, but slow with traffic beside you, and Type C means close sheeting. The box is the better fit here." },
              { text: "Slope it 1½ : 1 into the sidewalk", next: "street_bad", tone: "bad", fb: "37 feet doesn't fit in 24, and you'd undermine the sidewalk and the gas main." }
            ] },
          street_bad: { end: true, outcome: "bad", title: "It doesn't fit",
            text: "Type C at 11 feet needs 37 feet at the top. The street gives you 24. Cutting into the sidewalk undermines it and exposes the gas main without support. The city shuts you down before lunch.",
            cite: "App. B; 1926.651(i)(3); 1926.651(b)(4)" },
          deep: { speaker: "marco",
            text: "Marco calls back at 9:15: \"City says the old main's deeper at the manhole: about 22 feet. Same box, right? We'll just dig deeper.\"",
            choices: [
              { text: "\"Over 20 feet, a registered professional engineer designs the system. I'll call Jordan and the engineer now; we work the shallow end meanwhile.\"", next: "end_good", tone: "good", fb: "Over 20 ft, Appendices B, C and D don't apply. RPE design, in writing, on site. <cite>1926.652(b)(4), (c)(4); App. F</cite>" },
              { text: "\"Stack a second box on top and go.\"", next: "end_ok", tone: "ok", fb: "Maybe, if the manufacturer's tabulated data covers that depth and stack. You haven't checked." },
              { text: "\"Same box, dig 2 feet under it, close enough.\"", next: "end_bad", tone: "bad", fb: "The 2-foot rule needs a box rated for the full depth. And over 20 ft needs an engineer." }
            ] },
          end_good: { end: true, outcome: "good", title: "Three holes, three right answers",
            text: "Pit sloped at 1½ : 1. Lateral protected because of depth and the crack. Street in a rated shield. And the 22-foot manhole waits for an engineer's written design. The crew works the shallow end that day and loses nothing that matters.",
            cite: "1926.652(a)–(c); App. B, F" },
          end_ok: { end: true, outcome: "ok", title: "Check the data first",
            text: "Stacked shields are common, but only as the manufacturer's tabulated data allows, and at 22 feet the system has to be designed or approved by a registered professional engineer. Make the call after you've seen it in writing.",
            cite: "1926.652(c)(2), (c)(4); App. F" },
          end_bad: { end: true, outcome: "bad", title: "Unrated, over 20, and nobody knows",
            text: "A box rated for 11 feet in a 22-foot cut leaves 11 feet of Type C wall unprotected. Over 20 feet, the system needs a registered professional engineer. This one has neither.",
            cite: "1926.652(g)(2); 1926.652(c)(4); App. F" }
        },
        narration: "Three holes, one morning. Jordan wants your protective systems before the huddle. Make the calls.",
        sb: { visual: "Site plan of Riverside with three excavations highlighted in turn: elevator pit, storm lateral (north lot), street tie-in (Riverside Ave).",
              build: "Storyline branching, 8 decision slides + 5 end layers. Variable M6_SelectPath. Recovery slides (pit_bench, lat_ok) return to the main path with an 'ok' tone. Replay resets to 'pit'." } },

      { type: "video", media: "vid_m6", caption: "Protective systems: sloping, shoring and shielding.",
        watchFor: "Watch for who decides which system goes in, and what they check first.",
        narration: "Watch for who decides which system goes in, and what they check first." },

      { type: "reflect", id: "m6-gut", prompt: "Gut check: on your last trench job, could you have shown someone the tabulated data for the box or shores in use? Where was it?",
        placeholder: "e.g. In the rental yard's office, not on site…",
        narration: "Gut check. On your last trench job, could you have shown someone the tabulated data for the box or shores? Where was it? This is private." },

      { type: "download", title: "Protective system selection guide", file: "jobaids/protective-system-selection.html", pdf: "jobaids/pdf/protective-system-selection.pdf",
        desc: "Appendix F as a field flow, the slope table and top-width math, shoring and shield checks, and when to call the engineer." },

      { type: "callout", variant: "monday", title: "Monday",
        body: "Before anyone goes in, find the tabulated data for every box and shore on site. Check rated depth against actual depth and soil type. If the data isn't on site, get it there before the crew enters.",
        narration: "Monday. Before anyone goes in, find the tabulated data for every box and shore on site. Check rated depth against actual depth and soil type. If the data isn't on site, get it there before the crew enters." }
    ]}
  ],

  kc: { title: "Knowledge check: protective systems", questions: [
    { id: "m6-kc1", question: "When is a protective system required?", options: [
      { text: "5 feet or deeper unless entirely in stable rock, and under 5 feet when the competent person sees signs of a potential cave-in", correct: true, fb: "Right. Those are the only two exceptions." },
      { text: "Only at 6 feet or deeper", correct: false, fb: "Six feet is the fall protection trigger. Cave-in protection starts at 5 feet." },
      { text: "Only when the soil is Type C", correct: false, fb: "Every soil type needs protection at 5 feet. Only stable rock is exempt." }],
      explain: "1926.652(a)(1): protection required except entirely stable rock, or under 5 feet with no indication of a potential cave-in.", cite: "1926.652(a)(1)" },
    { id: "m6-kc2", question: "Type C soil, 8 feet deep, 4-foot bottom, sloped at the maximum Appendix B allows. How wide is the top?", options: [
      { text: "28 feet", correct: true, fb: "8 × 1½ = 12 ft per side; 4 + 12 + 12 = 28 ft." },
      { text: "16 feet", correct: false, fb: "That's one side only." },
      { text: "20 feet", correct: false, fb: "That's 1 : 1, Type B." }],
      explain: "Setback = depth × ratio; top width = bottom width + 2 × setback. Type C max slope 1½ : 1.", cite: "App. B, Table B-1" },
    { id: "m6-kc3", question: "Your trench box is rated for 10 feet in Type C. The trench is 11 feet. Can the crew work inside it?", options: [
      { text: "No. The shield has to be rated for the full depth before anyone digs below it.", correct: true, fb: "Right. The 2-foot allowance below a shield only applies if it's rated for the full trench depth." },
      { text: "Yes. You can always dig 2 feet below a shield.", correct: false, fb: "Only if the shield is designed for the full depth and no soil is lost from behind or below." },
      { text: "Yes, as long as they stay in the middle of the box", correct: false, fb: "Position doesn't fix an under-rated shield." }],
      explain: "1926.652(g)(2): up to 2 ft below the shield only if it's designed to resist the forces for the full trench depth.", cite: "1926.652(g)(2)" },
    { id: "m6-kc4", question: "Who designs the protective system for a 24-foot-deep excavation?", options: [
      { text: "A registered professional engineer", correct: true, fb: "Right. Over 20 feet, Appendices B, C and D don't apply." },
      { text: "The competent person, using Appendix B", correct: false, fb: "Appendix B covers 20 feet or less." },
      { text: "The excavator operator, from experience", correct: false, fb: "Experience doesn't replace an engineer's written design." }],
      explain: "Appendix B, C, D cover excavations of 20 feet or less; Appendix F: deeper excavations must be designed by a registered professional engineer.", cite: "1926.652(b)(4), (c)(4); App. B, F" },
    { id: "m6-kc5", question: "Aluminum hydraulic shoring is going in. What do you install it from?", options: [
      { text: "The manufacturer's tabulated data, with Appendix D only if that data can't be used", correct: true, fb: "Right. Manufacturer's data first." },
      { text: "Appendix C timber tables", correct: false, fb: "Appendix C is for timber." },
      { text: "Whatever spacing worked on the last job", correct: false, fb: "Spacing comes from the data for this depth and soil." }],
      explain: "1926.652(c)(1)–(2): aluminum hydraulic shoring per the manufacturer's tabulated data; Appendix D when that data can't be used.", cite: "1926.652(c)(2); App. D" }
  ]}
});
