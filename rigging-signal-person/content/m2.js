/* ==========================================================================
   Module 2 — Check the load: weight, center of gravity, sling angles (35 min · Storyline)
   Told from the competent person's chair: Tasha checks the crew's numbers before
   she approves a pick: weight (including rigging), center of gravity, sling
   tension at the actual angle; rejects legs below 30°; sees the flatter next pick coming.
   ========================================================================== */
COURSE.addModule({
  id: 'm2', num: 2, title: 'Check the load: weight, center of gravity, sling angles', minutes: 35,
  build: 'Storyline',
  tagline: 'The crew brings you the numbers. You check them before the hook moves.',
  hero: 'img_m2_hero',
  objectives: [
    'Check the crew\'s load weight, including the rigging, against tags, drawings and rules of thumb, and send back a number nobody can source.',
    'Verify the center of gravity and pick points, and stop a load that won\'t hang level before it goes to a connector.',
    'Check tension per sling leg with the load angle factor (60° 1.155, 45° 1.414, 30° 2.000), reject legs flatter than 30°, and plan for the flatter pick coming next.'
  ],
  citations: ['1926.32(f) (competent person)', '1926.251(a)(1)', '1926.1401 (definition of load)', 'OSHA Guidance on Safe Sling Use (rated load tables)', 'ASME B30.9'],
  jobAids: [{
    title: 'Sling angle & capacity card', file: 'jobaids/sling-angle-capacity-card.html', pdf: 'jobaids/pdf/sling-angle-capacity-card.pdf',
    desc: 'Pocket card: load angle factors, tension per leg, worked Riverside examples, hitch and choke-angle reductions, D/d note, weights of common materials.'
  }],
  lessons: [

    /* ------------------------------------------------------------------ */
    { id: 'm2-l1', title: 'What does it weigh?', minutes: 10, blocks: [
      { type: 'hero', kicker: 'Module 2', title: 'Check the load',
        text: `The crew brings me a number. My job as the competent person is to check it. If nobody can show where it came from, the hook doesn't move.`,
        media: 'img_m2_hero',
        narration: `Every pick starts with a number. Not "it's light." Not "we flew one like it yesterday." A weight. The crew brings it to me, and as the competent person I check it. If nobody can show me where it came from, the hook doesn't move.`,
        sb: { visual: 'Photo: steel beam rigged on a two-leg bridle, crew clear.', search: 'steel beam crane slings', build: 'Rise: Banner block.' } },

      { type: 'testout', id: 'm2-testout-load', title: 'You probably already know this',
        text: `Checked a lot of picks already? Get all three right and the center-of-gravity lesson is marked done. The sling-angle lesson is for everyone.`,
        questions: [
          { question: `A W12×26 beam is 30 ft long. About how much does it weigh?`,
            options: [
              { text: `About 360 lb`, correct: false },
              { text: `About 780 lb`, correct: true },
              { text: `About 2,600 lb`, correct: false }
            ] },
          { question: `The hook is not over the load's center of gravity. When it lifts, the load will…`,
            options: [
              { text: `Hang level anyway`, correct: false },
              { text: `Tilt until the center of gravity is under the hook`, correct: true },
              { text: `Spin but stay level`, correct: false }
            ] },
          { question: `On a two-leg bridle with unequal legs, which leg carries more?`,
            options: [
              { text: `The longer leg`, correct: false },
              { text: `The shorter leg, closer to the center of gravity`, correct: true },
              { text: `They always split it 50/50`, correct: false }
            ] }
        ],
        skips: ['m2-l2'],
        narration: `If you've been checking picks for years, prove it. Three right and you skip the center-of-gravity lesson.`,
        sb: { build: 'Storyline: 3-question quiz; all correct → set M2_L2_Skipped = true and mark lesson complete.' } },

      { type: 'mcq', id: 'm2-q-rtu',
        question: `Ray's lift sheet for the RTU says 6,800 lb, straight off the submittal. Bev asks you for the weight on the hook. Your call as the competent person?`,
        options: [
          { text: `Approve it. 6,800 lb is what the submittal says.`, correct: false, fb: `That's the unit. The hook also carries the spreader bar, slings and shackles.` },
          { text: `Send the sheet back: 6,800 lb plus the spreader bar and all the rigging. On our setup, 7,200 lb.`, correct: true, fb: `Right. The load includes everything below the hook. Fix the number before Bev checks her chart.` },
          { text: `Approve "about 7,000." Close enough.`, correct: false, fb: `Close enough is how charts get exceeded. Add it up.` }
        ],
        explain: `In Subpart CC the "load" is the object being hoisted plus the load-attaching equipment: load block, ropes, slings, shackles. On Riverside's RTU pick, the spreader bar and rigging add about 400 lb.`,
        cite: '1926.1401 (load)',
        narration: `Decide first. Ray's lift sheet says sixty-eight hundred pounds, from the submittal. Do you approve that number for Bev, or send it back?`,
        sb: { build: 'Storyline: pick-one, feedback layers. Show submittal snippet graphic.' } },

      { type: 'table', title: 'Where the weight comes from',
        headers: ['Source', 'Use it when', 'Watch for'],
        rows: [
          ['Manufacturer tag, submittal, shipping ticket', 'Equipment, RTUs, panels', 'Shipping weight vs. operating weight; crating'],
          ['Drawings and shape tables', 'Steel members', 'W12×26 means 26 lb per foot'],
          ['Volume × unit weight', 'Concrete, plate, bundles', 'Measure, don\'t eyeball'],
          ['Load cell or crane scale', 'Unknown or odd loads', 'Best number you can get']
        ],
        note: `Ask the crew which source they used. Add the rigging. Then check it against the lift plan.`,
        narration: `Here's where weights come from. Tags and submittals for equipment. Shape tables for steel. Volume times unit weight for concrete and plate. And when nobody knows, a load cell. When the crew hands me a number, I ask which one they used. Whatever the source, add the rigging.` },

      { type: 'table', title: 'Rules of thumb (verify on the job)',
        headers: ['Material', 'Weight'],
        rows: [
          ['Steel', '490 lb per cubic foot · 1 in plate ≈ 40.8 lb per sq ft'],
          ['Wide-flange beam', 'Designation in lb per foot (W12×26 = 26 lb/ft)'],
          ['Concrete (reinforced)', '150 lb per cubic foot'],
          ['Rebar #4 / #5 / #8', '0.668 / 1.043 / 2.670 lb per foot'],
          ['Water', '62.4 lb per cubic foot'],
          ['Aluminum', '≈ 165 lb per cubic foot'],
          ['Glass', '≈ 162 lb per cubic foot']
        ],
        note: `Rules of thumb from rigging tables and CRSI bar weights. Use the tag or drawing when you have one.`,
        narration: `Keep these in your pocket. Steel, four ninety a cubic foot. A wide-flange beam weighs its second number per foot. Concrete, one-fifty. Number five rebar, about a pound per foot. They're also on your sling angle card.`,
        sb: { visual: 'Two-column table with material icons.', search: 'steel beam rebar concrete block', build: 'Rise: Table block. Same values printed on the sling-angle card job aid.' } },

      { type: 'mcq', id: 'm2-q-rebar',
        question: `Dee's sheet for this morning's bundle: 60 bars of #5 rebar, each 30 ft long, "about 1,200 lb." Check her number. What should it be?`,
        options: [
          { text: `About 1,880 lb. Send it back and show her the math.`, correct: true, fb: `60 × 30 ft = 1,800 ft × 1.043 lb/ft ≈ 1,877 lb. Add the slings. Walk Dee through it so she catches it next time.` },
          { text: `About 1,200 lb. Her number is fine.`, correct: false, fb: `That's using #4 at 0.668 lb/ft. These are #5.` },
          { text: `About 4,800 lb`, correct: false, fb: `That would be #8 bar at 2.670 lb/ft.` }
        ],
        explain: `Bars × length × weight per foot: 60 × 30 × 1.043 = 1,877 lb. Then add the rigging.`,
        cite: 'CRSI standard bar weights',
        narration: `Your turn to check the crew's math. Sixty bars of number five, thirty feet each. Dee wrote twelve hundred.`,
        sb: { build: 'Storyline: pick-one with a numeric worked solution on the feedback layer. Alternative: numeric entry, ±50 lb.' } },

      { type: 'mcq', id: 'm2-q-panel',
        question: `The panels are tagged 1,100 lb. The glazer says, "They're all about the same." Tomorrow's corner panel is bigger. What's your call today?`,
        options: [
          { text: `Approve the corner panel on today's rigging plan.`, correct: false, fb: `"About the same" is a guess. Corner units often weigh more.` },
          { text: `Hold the corner panel until its own weight comes from its tag or the shop drawing.`, correct: true, fb: `Each piece gets its own number. Spotting the next pick's problem today is the "predictable hazards" half of your job. <cite>1926.32(f)</cite>` },
          { text: `Add 10% and approve it.`, correct: false, fb: `Better than nothing, still a guess. Get the real number.` }
        ],
        explain: `Every load needs its own weight. Never exceed the rated capacity of the rigging, which you can't check without a real number.`,
        cite: '1926.251(a)(1)',
        narration: `One more. The glazer says they're all about the same. Tomorrow's corner panel is bigger. What's your call today?` },

      { type: 'callout', variant: 'field-check', title: 'Field check',
        body: `Ask your crew where the weights for the next three picks come from: a tag, a drawing, or a calculation. Any answer that starts with "I think" doesn't get your approval yet.`,
        input: true,
        narration: `Ask your crew where the next three weights come from. If one of them starts with "I think," it doesn't get your approval yet. Help them find the real number.` },

      { type: 'continue', label: 'Next: center of gravity' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm2-l2', title: 'Center of gravity', minutes: 10, blocks: [
      { type: 'text', heading: 'Decide first',
        body: `Ray's crew has a 30 ft beam rigged with the bridle at the middle. A welded clip makes one end heavier, and Nico needs it to come up level. Do you approve the rigging as it is?`,
        narration: `Ray's crew rigged the beam at the middle. One end has a heavy clip welded on, and Nico needs it level to land it. Do you approve it? Think about it, then look at the diagram.` },

      { type: 'labeled', src: 'assets/art/dg-cg.svg',
        alt: 'Two panels: left, the hook is directly over the center of gravity and the beam hangs level; right, the hook is off to one side and the beam tilts until its center of gravity is under the hook.',
        markers: [
          { x: 25, y: 30, title: 'Hook over the CG', body: `The load hangs level. The legs share it by how close each one is to the CG.` },
          { x: 75, y: 30, title: 'Hook off the CG', body: `The load tilts until the CG is right under the hook. A tilting load can slide out of a hitch.` },
          { x: 25, y: 75, title: 'Find the CG', body: `Symmetric loads: the middle. Loads with clips, motors or ductwork: closer to the heavy end. Equipment: check the tag or drawing for a CG mark.` },
          { x: 75, y: 75, title: 'Fix it before it flies', body: `Lift a few inches, watch it, set it down, adjust. That's the trial lift.` }
        ],
        caption: `The load always ends up with its center of gravity under the hook. Your job is to check that the crew made that happen on purpose.`,
        narration: `Here's the rule that never changes. A load always ends up with its center of gravity under the hook. If you rig it right, that means it hangs level. If you don't, it tilts until it gets there, and a tilting load can walk right out of a hitch.`,
        sb: { visual: 'dg-cg.svg with 4 markers.', search: 'load center of gravity diagram rigging', build: 'Rise: Labeled Graphic, 4 markers.' } },

      { type: 'callout', variant: 'note', title: 'The shorter leg carries more',
        body: `When the pick points aren't the same distance from the CG, the leg closer to the CG, usually the shorter, steeper one, carries more. A 780 lb beam picked 12 ft and 18 ft from its CG: the near leg carries about 468 lb, the far leg about 312 lb.`,
        narration: `When the pick points aren't evenly spaced, the legs don't split it evenly. The leg closer to the center of gravity carries more. Twelve feet on one side, eighteen on the other: the near leg takes about sixty percent. Size every leg for the heavier share.` },

      { type: 'sequence', id: 'm2-seq-cg', title: 'Getting a load to hang level',
        prompt: `Put the checks Tasha runs on the clip-heavy beam in order.`,
        items: [
          'Get the weight and look for anything that shifts the CG (clips, attachments)',
          'Estimate the CG and set the pick points so the hook sits over it',
          'Size each leg for the share it actually carries',
          'Lift a few inches and watch it hang',
          'Set it down and adjust if it tilts, then lift'
        ],
        fb: `Weight, CG, sized legs, then a short trial lift. Adjust on the ground, never with the load in the air and somebody's hands on it.`,
        narration: `Put my checks in order. Notice where the trial lift lands.`,
        sb: { build: 'Storyline: drag-to-order, 5 items, Submit; correct order layer.' } },

      { type: 'quote', speaker: 'nico', mood: 'serious',
        text: `If it comes up crooked, don't send it to me and hope. I'm standing on a beam. Fix it on the ground.`,
        narration: `Nico's the one at the top. He'd like you to fix it on the ground.` },

      { type: 'mcq', id: 'm2-q-cg',
        question: `Trial lift: the beam comes up a few inches and tips toward the clip end. Ray says, "Send it, Nico can muscle it." Your call?`,
        options: [
          { text: `Approve it. Nico can muscle it level.`, correct: false, fb: `Never hand a tilted load to a connector at height.` },
          { text: `Stop it: land it, move the pick points toward the heavy end, and trial-lift again.`, correct: true, fb: `Exactly. Adjust on the ground. Stopping it is the prompt corrective measure you're authorized to take. <cite>1926.32(f)</cite>` },
          { text: `Add a tag line to hold it level.`, correct: false, fb: `Tag lines control spin and swing. They don't fix a CG problem.` }
        ],
        explain: `A tilt means the hook isn't over the CG. Land it, move the rigging toward the heavy end, retry.`,
        cite: 'ASME B30.9 (rigging practice)',
        narration: `Trial lift tips toward the clip end, and Ray wants to send it. Your call.` },

      { type: 'continue', label: 'Next: the angle changes everything' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm2-l3', title: 'Sling angles', minutes: 15, blocks: [
      { type: 'mcq', id: 'm2-q-angle-first',
        question: `Two rigging plans land on your clipboard for the same 1,100 lb panel and the same two slings. Plan A: legs at 60° from horizontal. Plan B: legs at 30°. Which plan puts more tension in each leg?`,
        options: [
          { text: `Rig A, the steeper one.`, correct: false, fb: `Steeper legs carry less. Watch the calculator.` },
          { text: `Rig B, the flatter one. Each leg carries the full 1,100 lb.`, correct: true, fb: `Right. At 30°, each leg sees twice its share.` },
          { text: `Same. The load didn't change.`, correct: false, fb: `The load didn't change. The tension in each leg did.` }
        ],
        explain: `Tension per leg = (load ÷ legs) × load angle factor. Factor = 1 ÷ sin(angle from horizontal): 60° → 1.155, 30° → 2.000.`,
        cite: 'OSHA Guidance on Safe Sling Use',
        narration: `Decide first. Two plans for the same panel, same slings, two angles. Which legs are working harder?`,
        sb: { build: 'Storyline: pick-one, two side-by-side diagrams, feedback layers.' } },

      { type: 'table', title: 'Load angle factors',
        headers: ['Leg angle from horizontal', 'Factor (1 ÷ sin θ)', 'Each leg of a 2-leg, 1,000 lb lift'],
        rows: [
          ['90° (vertical)', '1.000', '500 lb'],
          ['60°', '1.155', '578 lb'],
          ['50°', '1.305', '653 lb'],
          ['45°', '1.414', '707 lb'],
          ['30°', '2.000', '1,000 lb'],
          ['Below 30°', 'climbs fast', 'Don\'t rig it']
        ],
        note: `Tension per leg = (load ÷ number of legs) × factor. Measure the angle from horizontal.`,
        narration: `Here's the table. At sixty degrees, multiply each leg's share by one point one five five. At forty-five, one point four one four. At thirty, two. Below thirty, the numbers run away from you, and you don't rig it.`,
        sb: { visual: 'Table with small leg-angle icons.', search: 'sling angle chart', build: 'Rise: Table block. Same values on the sling-angle card.' } },

      { type: 'slingcalc', id: 'm2-calc-panel', title: 'Predict it: the curtain-wall panel',
        intro: `A 1,100 lb panel on a 2-leg web sling bridle. Each leg is rated 1,000 lb vertical. The headroom is tight, so the legs end up at 30°. Predict the tension in each leg, then slide the angle.`,
        load: 1100, legs: 2, angle: 30, wll: 1000, slingLabel: 'Synthetic web, 2 legs',
        predict: { angle: 30 },
        explain: `At 30°, each leg carries 1,100 ÷ 2 × 2.000 = 1,100 lb, over the 1,000 lb rating. Longer slings that raise the angle to 60° drop it to about 635 lb per leg.`,
        cite: 'OSHA Guidance on Safe Sling Use · ASME B30.9',
        narration: `Predict before you play. Eleven-hundred-pound panel, two legs, thirty degrees. What's each leg holding? Type your number, then move the slider and watch what longer slings do.`,
        sb: { visual: 'Live diagram: hook, two legs, panel; legs flatten as the slider drops; tension labels on each leg turn red over the WLL.', search: 'n/a (custom diagram)', build: 'Storyline: numeric entry (±3%) → slider 15–90° (variable Angle). Tension = 550 / sin(Angle). Leg color state Red when Tension > 1000 or Angle < 30.' } },

      { type: 'dialogue', title: 'Rooftop unit, pre-lift',
        lines: [
          { speaker: 'ray', text: `Use the short slings on the spreader. Less to swing around.` },
          { speaker: 'tasha', text: `Short slings flatten the angle. At 45° each leg sees over 5,000 lb. These are rated 5,000.` },
          { speaker: 'ray', text: `It's forty-five degrees. That's fine.` },
          { speaker: 'tasha', text: `Not on these slings. Long slings at 60°, or I don't sign the plan. Let's run the numbers before Bev picks it.` }
        ],
        narration: `Ray wants short slings for the rooftop unit. Listen to why I won't sign off on it, then run it yourself.`,
        sb: { build: 'Storyline dialogue sim, 4 lines.' } },

      { type: 'slingcalc', id: 'm2-calc-rtu', title: 'Run it: the rooftop unit',
        intro: `7,200 lb on the hook (RTU plus spreader and rigging) hanging from a 2-leg wire rope bridle. Each leg is rated 5,000 lb vertical. Try each preset.`,
        load: 7200, legs: 2, angle: 60, wll: 5000, slingLabel: 'Wire rope, 2-leg bridle',
        presets: [{ label: '60° (long slings)', angle: 60 }, { label: '45° (Ray\'s short slings)', angle: 45 }, { label: '30° (way too short)', angle: 30 }],
        explain: `60°: 3,600 × 1.155 ≈ 4,158 lb per leg, under 5,000. 45°: 3,600 × 1.414 ≈ 5,091 lb, over. 30°: 7,200 lb per leg. Same load, same slings: only the angle changed.`,
        cite: 'OSHA Guidance on Safe Sling Use · ASME B30.9',
        narration: `Try all three. Sixty degrees, you're under the rating. Forty-five, Ray's short slings, you're over. Thirty, each leg holds the whole unit. Same load. Same slings. Only the angle changed.`,
        sb: { visual: 'Live diagram: spreader-bar top rig, two legs; preset buttons.', search: 'n/a (custom diagram)', build: 'Storyline: 3 preset buttons set Angle; Tension = 3600 / sin(Angle); completes when all 3 tried.' } },

      { type: 'callout', variant: 'warning', title: 'Below 30°: don\'t rig it',
        body: `Flat legs multiply tension, pull the pick points sideways, and squeeze the load. Rigging tables stop at 30°. If you can't get 30° or more, get longer slings or a spreader bar.`,
        cite: 'OSHA Guidance on Safe Sling Use',
        narration: `Below thirty degrees, the legs are pulling more sideways than up. Tension climbs, the pick points get side-loaded, and the load gets squeezed. A plan below thirty doesn't get approved. Longer slings or a spreader bar. Those are the fixes you send it back with.` },

      { type: 'callout', variant: 'note', title: 'Predictable: the next pick will be flatter',
        body: `The upper-floor panels land with less headroom, and the crew will want shorter slings to make it. That's a predictable hazard. Check the angle for the tightest landing now, and approve longer slings or a spreader bar before the first panel flies.`,
        cite: '1926.32(f)',
        narration: `Here's the part of the job that's easy to miss. The upper-floor panels land with less headroom, and the crew will shorten the slings to make it. I can see that coming today. So I check the tightest landing now and get longer slings or a spreader on the rack before the first panel flies.` },

      { type: 'mcq', id: 'm2-q-tension',
        question: `The crew's plan: a 4,000 lb load on a 2-leg bridle at 45°. Check their tension number. Each leg?`,
        options: [
          { text: `2,000 lb`, correct: false, fb: `That's the vertical share. Multiply by the 45° factor.` },
          { text: `About 2,828 lb`, correct: true, fb: `2,000 × 1.414 = 2,828 lb.` },
          { text: `4,000 lb`, correct: false, fb: `That's what each leg sees at 30°.` }
        ],
        explain: `(4,000 ÷ 2) × 1.414 = 2,828 lb per leg.`,
        cite: 'OSHA Guidance on Safe Sling Use',
        narration: `Quick math. Four thousand pounds, two legs, forty-five degrees.` },

      { type: 'callout', variant: 'monday', title: 'Monday: the sling angle card',
        body: `Print the sling angle & capacity card. Before you approve the next bridle pick, have the rigger say the angle and the factor out loud: "Forty-five, one point four." Coach it until the crew does it without you asking.`,
        narration: `Print the card. Before you approve the next bridle pick, have the rigger say the angle and the factor out loud. Forty-five, one point four. Coach it until the crew does it without you asking.` },

      { type: 'download', title: 'Sling angle & capacity card', desc: 'Angle factors, tension per leg, Riverside worked examples, hitch reductions, weights.',
        file: 'jobaids/sling-angle-capacity-card.html', pdf: 'jobaids/pdf/sling-angle-capacity-card.pdf' }
    ] }
  ],

  kc: { title: 'Knowledge check: Module 2', questions: [
    { question: `As the angle between a sling leg and the horizontal gets smaller, the tension in that leg…`,
      options: [
        { text: `Decreases`, correct: false, fb: `It's the other way.` },
        { text: `Increases`, correct: true, fb: `At 30° it's double the vertical share.` },
        { text: `Stays the same`, correct: false, fb: `The load is the same; the leg tension is not.` }
      ],
      explain: `Tension per leg = (load ÷ legs) ÷ sin(angle). Smaller angle, smaller sine, bigger tension.`, cite: 'OSHA Guidance on Safe Sling Use' },
    { question: `A 2,400 lb load on a 2-leg bridle at 60°. Each leg carries about:`,
      options: [
        { text: `1,200 lb`, correct: false, fb: `Vertical share only.` },
        { text: `1,386 lb`, correct: true, fb: `1,200 × 1.155.` },
        { text: `2,400 lb`, correct: false, fb: `That's the 30° answer.` }
      ],
      explain: `(2,400 ÷ 2) × 1.155 ≈ 1,386 lb.`, cite: 'OSHA Guidance on Safe Sling Use' },
    { question: `Ray's lift sheet lists only the RTU's weight. Before you approve it, what weight does Bev need?`,
      options: [
        { text: `The object's weight only`, correct: false, fb: `Add what's below the hook. Send the sheet back.` },
        { text: `The object plus all the load-attaching equipment (spreader, slings, shackles)`, correct: true, fb: `That's the load.` },
        { text: `Whatever the lift plan from last week said`, correct: false, fb: `Each load gets its own number.` }
      ],
      explain: `In Subpart CC the load includes load-attaching equipment such as slings and shackles.`, cite: '1926.1401' },
    { question: `You're watching the trial lift and the load tilts. What's the cause, and your call?`,
      options: [
        { text: `The hook isn't over the center of gravity. Stop, land it and adjust the pick points.`, correct: true, fb: `Right. Fix it on the ground.` },
        { text: `The slings are too long.`, correct: false, fb: `Length changes the angle, not the balance.` },
        { text: `The tag line is too short.`, correct: false, fb: `Tag lines don't balance a load.` }
      ],
      explain: `A load hangs with its CG under the hook. If it tilts, move the rigging toward the heavy end.`, cite: 'ASME B30.9 (rigging practice)' }
  ] }
});
