/* ==========================================================================
   Module 5 — Soil: what the dirt is telling you (45 min)
   Voice: Tasha, first person. Decide first, then Appendix A behind it.
   Facts: docs/excavation-cp/BUILD-SPEC.md §7 (Appendix A, verified).
   ========================================================================== */
COURSE.addModule({
  id: 'm5', num: 5, title: 'Soil: what the dirt is telling you', minutes: 45,
  build: 'Storyline',
  tagline: 'The dirt decides how steep, how strong and how close. Your job is to listen to it honestly.',
  objectives: [
    'Describe Type A, Type B, Type C and stable rock using Appendix A, including unconfined compressive strength.',
    'List the conditions that keep any soil out of Type A: fissured, vibrated, previously disturbed, layers dipping into the cut, other factors.',
    'Classify a deposit with at least one visual and at least one manual test (thumb penetration, plasticity, dry strength, drying, pocket penetrometer).',
    'Classify a layered system by its weakest layer and reclassify when conditions change.'
  ],
  citations: ['1926.652(b)(2)', 'Subpart P App. A (b)', 'App. A (c)(1)–(5)', 'App. A (d)(1)', 'App. A (d)(2)'],
  jobAids: [{ title: 'Soil classification field card', file: 'jobaids/soil-classification-card.html', pdf: 'jobaids/pdf/soil-classification-card.pdf',
              desc: 'Pocket card: Type A/B/C and stable rock, the "never Type A" list, the visual and manual tests, and the max slopes they lead to.' }],

  lessons: [
    /* ------------------------------------------------------------------ */
    { id: 'm5-l1', title: 'Type A, B, C and stable rock', minutes: 12, blocks: [
      { type: 'hero', kicker: 'Module 5 · Soil', title: 'What the dirt is telling you',
        text: 'Every slope angle, every shoring table and every trench box rating starts with one call: what kind of soil is this?',
        narration: 'Module five. Every slope angle, every shoring table and every trench box rating starts with one call. What kind of soil is this? That call is yours.',
        sb: { visual: 'Photo: trench wall showing soil layers, crew in full PPE in the background.', search: 'trench wall soil layers excavation' } },

      { type: 'mcq', id: 'm5-decide', question: 'North lot storm lateral. Stiff brown clay, holds a clean vertical face, hard to dent with your thumb. The lateral runs right alongside the old parking lot that was dug up for a water line two years ago. What do you call it?',
        options: [
          { text: 'Type A. It stands up and it\'s stiff.', correct: false, fb: 'Strength alone isn\'t enough. Soil that was previously disturbed can never be Type A.' },
          { text: 'Type B at best, until I know exactly where the old water line trench is.', correct: true, fb: 'Right. The old trench is previously disturbed soil. Find its limits before you call anything Type A.' },
          { text: 'Stable rock. It\'s holding vertical.', correct: false, fb: 'Stable rock is solid mineral matter. Clay that holds today is still soil.' }
        ],
        explain: 'Previously disturbed soil is excluded from Type A, no matter how stiff it feels. It\'s Type B unless it would otherwise be Type C.',
        cite: 'Subpart P App. A (b) Type A (iii); Type B (iii)',
        narration: 'Decide first. Stiff clay that holds a clean face, right next to an old water line trench. What do you call it?',
        sb: { build: 'Storyline MCQ, 3 options, feedback layer per option, citation chip on the feedback.' } },

      { type: 'quote', speaker: 'wes', mood: 'proud',
        text: 'I can feel it through the bucket. This is good clay. It\'ll stand all day.',
        narration: 'I can feel it through the bucket. This is good clay. It\'ll stand all day.' },

      { type: 'text', heading: 'Wes is half right',
        body: 'Wes really can feel stiff clay through the bucket. That\'s a useful clue. But a feel is not a classification. Appendix A asks for a visual test and a manual test, done by the competent person. That\'s me, and on your jobs, you.',
        narration: 'Wes really can feel stiff clay through the bucket. That\'s a useful clue. But a feel isn\'t a classification. Appendix A wants a visual test and a manual test, done by the competent person. On your jobs, that\'s you.' },

      { type: 'tabs', title: 'The four classes',
        items: [
          { title: 'Stable rock', body: ['Natural solid mineral matter you can dig with vertical sides that stays intact while it\'s open.', '<b>What you do:</b> be sure it\'s rock, not hard clay or fractured rock. Fractured or wet rock drops a class.'] },
          { title: 'Type A', body: ['Cohesive soil, unconfined compressive strength <b>1.5 tsf or more</b>: clay, silty clay, sandy clay, clay loam. Caliche and hardpan too.', '<b>What you do:</b> run the "never Type A" list before you write an A.'] },
          { title: 'Type B', body: ['Cohesive soil <b>over 0.5 and under 1.5 tsf</b>. Angular gravel, silt, silt loam, sandy loam. Previously disturbed soil. Type A soil that\'s fissured or vibrated. Dry rock that isn\'t stable.'] },
          { title: 'Type C', body: ['Cohesive soil <b>0.5 tsf or less</b>. Gravel, sand, loamy sand. Submerged soil or soil that water is freely seeping from. Layers dipping into the cut at 4H:1V or steeper.', '<b>What you do:</b> when in doubt, call it C.'] }
        ],
        narration: 'Four classes. Stable rock. Type A, the strongest soil, one and a half tons per square foot or more. Type B in the middle. Type C, the weakest: soft clay, sand, gravel, anything wet and seeping. When you\'re in doubt, call it C.',
        sb: { visual: 'Four tabs, each with a soil swatch illustration (rock, clay, silt, sand) in course palette.', build: 'Rise Tabs block (4 tabs) or Storyline tabs interaction with 4 layers.' } },

      { type: 'accordion', title: 'No soil is Type A if…',
        items: [
          { title: 'It\'s fissured', body: 'Cracks, open or hairline, that let a block split off the face. Look for them on a fresh cut and in dried clumps.' },
          { title: 'It\'s subject to vibration', body: 'Heavy traffic, pile driving, compactors, a working excavator next to the cut. Riverside Avenue counts.' },
          { title: 'It was previously disturbed', body: 'Old trenches, backfill, utility corridors, demolished foundations. Disturbed dirt has lost the bond that made it strong.' },
          { title: 'Layers dip into the cut at 4H:1V or steeper', body: 'Layers tilted toward the trench can slide on each other like books off a shelf.' },
          { title: 'Something else says it\'s weaker', body: 'Water, freezing and thawing, a surcharge you didn\'t plan for. Your judgment can always drop a class. It can never raise one.' }
        ],
        narration: 'Here\'s the list to run before you ever write Type A. Fissured. Vibrated. Previously disturbed. Layers dipping into the cut at four to one or steeper. Or anything else that makes it weaker. If any one is true, it\'s not Type A.',
        sb: { build: 'Rise Accordion, 5 items. Storyline alt: 5 tabs with icons (crack, vibration, shovel, tilted layers, water).' } },

      { type: 'callout', variant: 'receipt', title: 'Why it matters on the tape measure',
        body: 'The class sets your slope. Type A ¾:1. Type B 1:1. Type C 1½:1. Call a Type C trench "A" and your walls are twice as steep as they should be.',
        cite: 'Subpart P App. B, Table B-1',
        narration: 'The class sets your slope. Type A, three quarters to one. Type B, one to one. Type C, one and a half to one. Call a Type C trench Type A, and your walls are twice as steep as they should be.' },

      { type: 'continue' }
    ]},

    /* ------------------------------------------------------------------ */
    { id: 'm5-l2', title: 'Visual tests', minutes: 10, blocks: [
      { type: 'text', heading: 'Look before you touch',
        body: 'The visual test is a walk, not a glance. Walk the length of the cut and the area around it. Look at the face, the spoil and everything within reach of the trench.',
        narration: 'The visual test is a walk, not a glance. Walk the length of the cut and the area around it. Look at the face, the spoil, and everything within reach of the trench.' },

      { type: 'process', title: 'The visual walk',
        steps: [
          { title: '1. Particle size', body: 'Fine and sticky, or gritty and loose? Sand and gravel you can see grain by grain are granular. Granular means B or C.' },
          { title: '2. The spoil pile', body: 'Clumps that hold together point to cohesive soil. Spoil that runs and spreads like sugar is granular.' },
          { title: '3. Cracks and spalling', body: 'Tension cracks parallel to the edge, chunks flaking off the face. Either one is fissured soil, or a wall that\'s already moving.' },
          { title: '4. Disturbed ground and utilities', body: 'Old trench lines, patched pavement, utility marks. Disturbed soil runs along every one of them.' },
          { title: '5. Layers', body: 'Different colors and textures stacked in the face. Note which way they dip and how steeply.' },
          { title: '6. Water', body: 'Seeping from the face, standing in the bottom, a wet band at one depth. Seeping water makes soil Type C.' },
          { title: '7. Vibration', body: 'Traffic, compactors, a breaker, the excavator itself. Anything that shakes the ground near the cut.' }
        ],
        narration: 'Seven things to look at. Particle size. The spoil pile. Cracks and spalling. Old disturbed ground and utilities. Layers and which way they dip. Water. And anything that shakes the ground.',
        sb: { visual: 'Each step with a small flat icon; photo img_soil_test on step 1.', build: 'Rise Process block, 7 steps. Storyline: numbered hotspots on a trench-wall image.' } },

      { type: 'art', src: 'assets/art/scene-pit.svg', alt: 'Elevator pit excavation in sand and old fill, with water seeping from one face.', caption: 'Read the face: color bands are layers, dark patches are wet, and the spoil tells you how the soil behaves.' },
      { type: 'video', media: 'vid_m5', caption: 'OSHA on soil classification: the visual and manual tests in the field.', watchFor: 'How the inspector pairs one visual test with one manual test before calling the soil type.', narration: 'Short OSHA piece on classifying soil. Watch how they never call it from one test alone.' },

      { type: 'callout', variant: 'field-check', title: 'Field check: your next open cut',
        body: 'Walk it end to end before anyone goes in. Name one thing you can see that would keep it out of Type A. If you can\'t find one, look again at the spoil and the street.',
        narration: 'Field check. Next open cut you have, walk it end to end before anyone goes in. Name one thing you can see that would keep it out of Type A.' },

      { type: 'mcq', id: 'm5-visual-q', question: 'Elevator pit, 7 a.m. Overnight a dark wet band showed up about 6 ft down, and water is trickling out of it into the bottom. Yesterday you called the face Type B. Now?',
        options: [
          { text: 'Still Type B. The rest of the face is dry.', correct: false, fb: 'Soil water is freely seeping from is Type C, and a layered face is classified by its weakest layer.' },
          { text: 'Type C, and the protective system gets rechecked before anyone goes in.', correct: true, fb: 'Right. Conditions changed, so the class changed, so the slope or system has to match it.' },
          { text: 'Type B until the engineer comes out to look.', correct: false, fb: 'You don\'t wait for an engineer to call it weaker. Reclassify now and keep people out until it\'s right.' }
        ],
        explain: 'Seeping water puts soil in Type C. When properties change, the competent person reclassifies and the protection has to match the new class.',
        cite: 'Subpart P App. A (b) Type C (iii); App. A (c)(5)',
        narration: 'Elevator pit, seven a.m. A wet band is seeping water six feet down. Yesterday it was Type B. What is it now?' },

      { type: 'continue' }
    ]},

    /* ------------------------------------------------------------------ */
    { id: 'm5-l3', title: 'Manual tests', minutes: 13, blocks: [
      { type: 'text', heading: 'Now get your hands dirty',
        body: 'Appendix A wants at least one manual test on top of the visual. Use a fresh clump from the face or the spoil, taken as soon as you can after it\'s dug. Gloves on.',
        narration: 'Appendix A wants at least one manual test on top of the visual one. Use a fresh clump from the face or the spoil, taken as soon as you can after it\'s dug. Gloves on.' },

      { type: 'process', title: 'Five manual tests',
        steps: [
          { title: 'Thumb penetration', body: 'Press your thumb into a fresh clump. Type A: dents easily, but you can push in only with very great effort. Type C: thumb sinks in several inches.' },
          { title: 'Plasticity (the "thread" or "ribbon")', body: 'Roll a moist sample into a thread ⅛ inch thick. If you can hold a 2-inch length by one end without it tearing, it\'s cohesive.' },
          { title: 'Dry strength', body: 'Break a dry clump. Crumbles to grains or powder: granular. Breaks into clumps that are hard to break further: cohesive.' },
          { title: 'Drying test', body: 'Dry a sample about 1 inch thick and 6 inches across. It cracks as it dries? Fissured. Crumbles to powder? Granular.' },
          { title: 'Pocket penetrometer or shearvane', body: 'Reads strength in tons per square foot. 1.5 or more can support Type A. Take several readings; use the low ones.' }
        ],
        narration: 'Five manual tests. Thumb penetration. Plasticity, the thread test, an eighth of an inch thick and two inches long. Dry strength. The drying test. And a pocket penetrometer or shearvane, which reads strength in tons per square foot. Take several readings and trust the low ones.',
        sb: { visual: 'Flat illustrations of gloved hands doing each test.', search: 'soil thumb test hands gloves; pocket penetrometer', build: 'Rise Process, 5 steps with images; Storyline alt: click-to-reveal per test.' } },

      { type: 'cards', title: 'Myth or field truth?', mode: 'myth',
        cards: [
          { front: '"One good penetrometer reading and it\'s Type A."', back: 'Strength is one test. Run the "never Type A" list too: fissured, vibrated, disturbed, dipping layers.', verdict: 'myth', cite: 'App. A (b) Type A' },
          { front: '"Test the spoil, not just the wall."', back: 'A fresh clump of spoil is exactly what Appendix A suggests for the thumb test, as soon as practical after it\'s dug.', verdict: 'truth', cite: 'App. A (d)(2)(iii)' },
          { front: '"Classify it once in the morning. Done."', back: 'Rain, seepage, traffic or a deeper cut can change the soil. When it changes, you reclassify.', verdict: 'myth', cite: 'App. A (c)(5)' },
          { front: '"A plate-bearing test is the field test for a CP."', back: 'Plate bearing is an engineer\'s test. Your kit is your eyes, your thumb, a thread and a penetrometer.', verdict: 'myth', cite: 'App. A (d)(2)' }
        ],
        narration: 'Myth or field truth? Flip each card.',
        sb: { build: 'Rise Flashcards, 4 cards, verdict stamp on back. Storyline: flip states.' } },

      { type: 'sort', id: 'm5-soils', title: 'Classify the samples',
        prompt: 'Each card is what Tasha saw and felt at a Riverside excavation. Tap a card, then tap its class.',
        buckets: [
          { id: 'rock', label: 'Stable rock' },
          { id: 'a', label: 'Type A', hint: '≥ 1.5 tsf, none of the exclusions' },
          { id: 'b', label: 'Type B', hint: '0.5–1.5 tsf, or A with a problem' },
          { id: 'c', label: 'Type C', hint: '≤ 0.5 tsf, granular, seeping' }
        ],
        items: [
          { text: 'Gray clay, undisturbed, no cracks, far from traffic. Penetrometer reads 2.0–2.5 tsf. Thumb dents it but won\'t go in.', bucket: 'a', fb: 'Strength over 1.5 tsf and none of the exclusions. That\'s an honest Type A.', },
          { text: 'Same stiff clay, 2.0 tsf, but 10 ft from Riverside Avenue with trucks rolling by all day.', bucket: 'b', fb: 'Type A strength, but subject to vibration. That drops it to Type B.' },
          { text: 'Clean tan sand. Runs off the shovel. Won\'t hold a thread or a clump.', bucket: 'c', fb: 'Granular sand is Type C.' },
          { text: 'Stiff clay, but the drying sample cracked into blocks and the face shows hairline cracks.', bucket: 'b', fb: 'Fissured. Type A strength with fissures is Type B.' },
          { text: 'Brown clay, thumb sinks in about 3 inches with light pressure. Penetrometer reads 0.4 tsf.', bucket: 'c', fb: 'Under 0.5 tsf and easily penetrated several inches. Type C.' },
          { text: 'Old backfill from a previous utility trench. Mixed clay and gravel, holds a clump when moist.', bucket: 'b', fb: 'Previously disturbed soil is Type B, unless it would otherwise be Type C.' },
          { text: 'Any soil at all with water freely seeping out of the face.', bucket: 'c', fb: 'Freely seeping water makes it Type C, whatever it was yesterday.' },
          { text: 'Solid limestone, no fractures, no water, the excavator had to use a breaker and the face stands vertical.', bucket: 'rock', fb: 'Solid mineral matter that stays intact with vertical sides. Check again for fractures and water.' },
          { text: 'Silty clay, penetrometer 1.0 tsf, thread holds, no cracks, no water.', bucket: 'b', fb: 'Cohesive, between 0.5 and 1.5 tsf. Type B.' },
          { text: 'Layered clay and sand, layers tilted toward the trench at about 3H:1V.', bucket: 'c', fb: 'Layers dipping into the excavation at 4H:1V or steeper are Type C. 3:1 is steeper than 4:1.' }
        ],
        narration: 'Ten samples from around the site. Tap each one, then tap its class. Watch for the one problem that drops a strong soil down a class.',
        sb: { visual: 'Cards with a small soil swatch icon per sample.', build: 'Storyline drag-and-drop or tap-to-sort: 10 drag items, 4 drop zones; per-item feedback layer with citation; variable M5_SoilsCorrect.' } },

      { type: 'callout', variant: 'warning', title: 'When the tests disagree',
        body: 'The thumb says A, the drying test cracks, the face is wet. Go with the weakest answer. You\'re allowed to be conservative. You\'re never allowed to round up.',
        narration: 'When the tests disagree, go with the weakest answer. You\'re allowed to be conservative. You\'re never allowed to round up.' },

      { type: 'continue' }
    ]},

    /* ------------------------------------------------------------------ */
    { id: 'm5-l4', title: 'Classify the Riverside soils', minutes: 10, blocks: [
      { type: 'text', heading: 'Layered walls: the weakest layer wins',
        body: 'Most real trench walls are layered. You classify the whole system by its weakest layer. One exception: where a stronger layer sits under a weaker one, that lower layer may be classified on its own.',
        narration: 'Most real trench walls are layered. You classify the whole system by its weakest layer. One exception: where a stronger layer sits under a weaker one, that lower layer may be classified on its own.' },

      { type: 'match', id: 'm5-layers', title: 'Read the street trench wall',
        src: 'assets/art/m5-soil-layers.svg',
        alt: 'Cross-section of the Riverside Avenue trench wall: asphalt over old fill with brick and debris, a thick sand layer, a water table line around 9 ft with water seeping from the face, stiff clay at the bottom, a dump truck on the street above, and a clipboard for the classification.',
        targets: [
          { id: 't-fill', x: 60, y: 39 },
          { id: 't-sand', x: 62, y: 66 },
          { id: 't-seep', x: 25, y: 81 },
          { id: 't-clay', x: 62, y: 90 },
          { id: 't-vib', x: 66, y: 19 },
          { id: 't-class', x: 11, y: 11 }
        ],
        tags: [
          { text: 'Previously disturbed: never A', target: 't-fill', fb: 'Old fill with brick and pipe scraps is previously disturbed. Type B at best. App. A (b).' },
          { text: 'Granular: Type C', target: 't-sand', fb: 'Sand is granular. Type C. App. A (b) Type C (ii).' },
          { text: 'Seeping water: Type C', target: 't-seep', fb: 'Water freely seeping from the face makes it Type C. App. A (b) Type C (iii).' },
          { text: 'Stiff, but vibrated: B at best', target: 't-clay', fb: 'Strong clay, but traffic shakes it all day. Vibration keeps it out of Type A. App. A (b) Type A (ii).' },
          { text: 'Vibration source', target: 't-vib', fb: 'Heavy traffic on Riverside Avenue. It counts against every layer in this wall.' },
          { text: 'Wall: Type C (weakest layer)', target: 't-class', fb: 'A layered system is classified by its weakest layer. This wall is Type C. App. A (c)(4).' }
        ],
        narration: 'Here\'s the trench wall at the street tie-in. Drag each tag onto the part of the wall it describes, then classify the whole wall on the clipboard.',
        sb: { visual: 'assets/art/m5-soil-layers.svg, cross-section in flat style.', build: 'Storyline drag-and-drop: 6 drag tags, 6 drop targets at the listed % positions; snap to center; Submit; per-tag feedback with citation.' } },

      { type: 'scenario', id: 'm5-classify', title: 'Classify the street trench',
        intro: 'Friday before tie-in weekend. The potholing crew just exposed the first 4 feet at the street. Marco wants the soil call so the box can be ordered.',
        start: 'start',
        nodes: {
          start: { speaker: 'marco', text: '"Wes says it\'s good clay down there. Call it Type A and we can order the lighter box. It\'s cheaper and it\'s here tomorrow."',
            choices: [
              { text: 'Go look first: walk the cut, check the spoil, and run a thumb test and a penetrometer on fresh clumps.', next: 'look', tone: 'good', fb: 'A classification is a visual and a manual test, by you. Not a description over the radio.' },
              { text: 'Take Wes\'s word. He\'s been digging 22 years.', next: 'end_trust', tone: 'bad', fb: 'Wes is a good source of clues. The call is still yours, and it needs tests.' }
            ] },
          look: { speaker: 'tasha', text: 'Top 2 feet: asphalt over old fill with brick in it. Below that, tan sand that runs off the shovel. The geotech report says groundwater around 9 feet. Trucks rolling by the whole time.',
            choices: [
              { text: 'The fill and the sand are the weak layers. The wall is Type C.', next: 'deeper', tone: 'good', fb: 'Weakest layer wins: granular sand is Type C.' },
              { text: 'Type B. The fill is just disturbed, not wet.', next: 'end_b', tone: 'bad', fb: 'You read the fill and missed the sand under it.' }
            ] },
          deeper: { speaker: 'wes', text: '"At 10 feet I\'m into that stiff clay. Penetrometer on it reads 2.0. That\'s Type A down there, right? Can\'t we go steeper at the bottom?"',
            choices: [
              { text: 'Stiff, but it\'s under the water table and shaking with traffic. It\'s not Type A, and the system is chosen for Type C.', next: 'end_good', tone: 'good', fb: 'Vibration rules out Type A, and the water table makes it worse. Design to C.' },
              { text: 'Yes. Classify the bottom layer as Type A and slope it at ¾:1.', next: 'end_mixed', tone: 'bad', fb: 'A stronger layer under a weaker one can be classified separately, but not as Type A while it\'s vibrated and wet.' }
            ] },
          end_good: { end: true, outcome: 'good', title: 'Type C. The right box gets ordered.',
            text: 'Marco grumbles about the heavier box, then sees there\'s no room to slope 1½:1 in a two-lane street anyway. The box rated for Type C at 11 feet shows up Saturday. Nobody has to argue about it in the hole.',
            cite: 'App. A (b) Type C (ii)–(iii); App. A (c)(4)' },
          end_trust: { end: true, outcome: 'bad', title: 'A guess on paper',
            text: 'The lighter box arrives, rated for less load than the sand at 11 feet can put on it. Saturday morning Nina\'s crew is in a box that was never meant for this soil. Go back and test it.',
            cite: 'App. A (c)(2); 1926.652(c)(2)' },
          end_b: { end: true, outcome: 'bad', title: 'You stopped one layer too soon',
            text: 'The fill really is Type B. But the sand under it is granular, and a layered wall is only as good as its weakest layer. Type B tabulated data under-protects this trench.',
            cite: 'App. A (c)(4)' },
          end_mixed: { end: true, outcome: 'ok', title: 'Right idea, wrong layer',
            text: 'You remembered that a stronger layer under a weaker one can be classified on its own. Good. But that clay is vibrated by traffic and near the water table, so it can\'t be A. Call it B at best, and the box is still sized for the Type C wall.',
            cite: 'App. A (b) Type A (ii); App. A (c)(4)' }
        },
        narration: 'Friday before tie-in weekend. Marco wants the soil call so the box can be ordered. Make the call.',
        sb: { visual: 'Street tie-in at Riverside Ave: Marco with radio, Wes in the excavator cab, Tasha at the cut with a penetrometer.', build: 'Storyline branching: 3 decision slides, 4 end layers (outcome color). Variable M5_Class.' } },

      { type: 'callout', variant: 'monday', title: 'Monday: write it down',
        body: 'For every excavation this week, write the class and the two tests you used on your inspection sheet. "Type C: sand runs, thumb in 3 inches." If you can\'t name the tests, you haven\'t classified it.',
        narration: 'Monday. For every excavation this week, write the soil class and the two tests you used. If you can\'t name the tests, you haven\'t classified it.' },

      { type: 'download', title: 'Soil classification field card', desc: 'Type A, B, C and rock; the "never Type A" list; visual and manual tests; the max slopes for each class.',
        file: 'jobaids/soil-classification-card.html', pdf: 'jobaids/pdf/soil-classification-card.pdf',
        narration: 'Download the soil classification field card. It fits in your vest pocket.' }
    ]}
  ],

  kc: {
    title: 'Module 5 knowledge check',
    questions: [
      { id: 'm5-kc1', question: 'What is the minimum Appendix A requires before you classify a soil deposit?',
        options: [
          { text: 'One visual test', correct: false, fb: 'A visual alone isn\'t enough.' },
          { text: 'At least one visual and at least one manual test', correct: true, fb: 'Right: both kinds, by the competent person.' },
          { text: 'A lab test signed by an engineer', correct: false, fb: 'Field tests by the competent person are what Appendix A calls for.' },
          { text: 'A pocket penetrometer reading only', correct: false, fb: 'That\'s one manual test. You still need a visual.' }
        ],
        explain: 'Classification is based on at least one visual and at least one manual analysis.',
        cite: 'Subpart P App. A (c)(2)' },
      { id: 'm5-kc2', question: 'Clay with a penetrometer reading of 2.0 tsf. Which condition keeps it out of Type A?',
        options: [
          { text: 'It\'s next to a street with heavy truck traffic', correct: true, fb: 'Vibration from heavy traffic excludes Type A.' },
          { text: 'It\'s brown, not gray', correct: false, fb: 'Color doesn\'t set the class.' },
          { text: 'The trench is over 5 ft deep', correct: false, fb: 'Depth decides whether you need protection, not the soil type.' },
          { text: 'The thumb dents it', correct: false, fb: 'Type A can be readily indented by the thumb; it just can\'t be penetrated without very great effort.' }
        ],
        explain: 'No soil is Type A if it is fissured, subject to vibration, previously disturbed, in layers dipping into the cut at 4H:1V or steeper, or subject to other factors.',
        cite: 'Subpart P App. A (b) Type A' },
      { id: 'm5-kc3', question: 'A wall has stiff clay on top, a sand layer in the middle and clay below. How do you classify the wall?',
        options: [
          { text: 'By the strongest layer', correct: false, fb: 'The strongest layer doesn\'t hold up the weak one.' },
          { text: 'By the weakest layer: the sand makes it Type C', correct: true, fb: 'Right. Layered systems go by the weakest layer.' },
          { text: 'By the average of the layers', correct: false, fb: 'There\'s no averaging. Weakest layer wins.' }
        ],
        explain: 'A layered system is classified by its weakest layer; a more stable layer under a less stable one may be classified separately.',
        cite: 'Subpart P App. A (c)(4)' },
      { id: 'm5-kc4', question: 'Plasticity test: how do you tell the soil is cohesive?',
        options: [
          { text: 'A ⅛-inch thread at least 2 inches long holds by one end without tearing', correct: true, fb: 'That\'s the Appendix A plasticity test.' },
          { text: 'It sticks to your glove', correct: false, fb: 'Sticky isn\'t a test.' },
          { text: 'It crumbles into powder when dry', correct: false, fb: 'That points to granular soil.' }
        ],
        explain: 'Roll a moist sample into a thread as thin as ⅛ inch; if a 2-inch length can be held by one end without tearing, the soil is cohesive.',
        cite: 'Subpart P App. A (d)(2)(i)' }
    ]
  }
});
