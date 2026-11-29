/* ==========================================================================
   Module 3 — Set it up right, climb it right (20 min · Storyline)
   Voice: Tasha (lead hand, competent person), first person, peer to peer.
   Facts: docs/ladders-stairways/BUILD-SPEC.md §7 (1926.1053(b)).
   ========================================================================== */
COURSE.addModule({
  id: 'm3', num: 3, title: 'Set it up right, climb it right', minutes: 20,
  build: 'Storyline',
  tagline: 'Most ladder falls start before anyone climbs.',
  hero: 'img_m3_hero',
  objectives: [
    'Set up a non-self-supporting ladder at 1:4, with side rails 3 ft above the landing or the top secured with a grab device, on level and stable footing, secured against displacement.',
    'Apply the stepladder rules: fully open and locked, never on the top cap or top step, never folded and leaned as a single ladder.',
    'Protect a ladder in a doorway or passageway and choose a nonconductive ladder near exposed energized parts.',
    'Climb and descend facing the ladder with at least one hand on it and nothing carried that could cause a fall.'
  ],
  citations: ['1926.1053(b)(1)', '1926.1053(b)(4)', '1926.1053(b)(5)(i)', '1926.1053(b)(6)', '1926.1053(b)(8)', '1926.1053(b)(9)',
              '1926.1053(b)(11)', '1926.1053(b)(12)', '1926.1053(b)(13)', '1926.1053(b)(16)', '1926.1053(b)(20)–(22)'],
  jobAids: [{ title: 'Ladder setup & selection pocket card', file: 'jobaids/ladder-pocket-card.html', pdf: 'jobaids/pdf/ladder-pocket-card.pdf',
              desc: 'The 1:4 table by working length, 3 ft above the landing, stepladder rules and climbing habits. Fits a vest pocket.' }],

  lessons: [
    /* ------------------------------------------------------------------ */
    { id: 'm3-l1', title: 'Decide first: the Level 2 ladder walk', minutes: 6, blocks: [
      { type: 'hero', kicker: 'Module 3 · Set it up right, climb it right', title: 'Most ladder falls start on the floor',
        text: 'Before I tell you a single rule, walk Level 2 with me. Ninety seconds. Tap what you\'d stop.',
        media: 'img_m3_hero',
        narration: 'Module three. Before I tell you a single rule, walk Level 2 with me. You get ninety seconds. Tap anything you would stop.',
        sb: { visual: 'Full-bleed photo: interior drywall work, worker on a stepladder in full PPE.', search: 'construction worker stepladder drywall hard hat', build: 'Rise banner block.' } },

      { type: 'quote', speaker: 'tasha', mood: 'calm',
        text: '9:15. Nate\'s crew is hanging board, Rosa\'s pulling wire, and every ladder on the job is somewhere on this floor.',
        narration: 'Nine fifteen. Nate\'s crew is hanging board, Rosa\'s pulling wire, and every ladder on the job is somewhere on this floor.' },

      { type: 'hotspot', id: 'm3-hs-ladders', scene: 'ladders', title: 'Spot the hazard: Level 2, 9:15 a.m.',
        intro: 'Tap every ladder setup you would stop. Two of them are done right. When you\'ve found six, or time runs out, rank the three you\'d fix first.',
        timeLimit: 90, minFind: 6, rank: true,
        hazards: ['step-top-cap', 'step-folded-leaning', 'ext-short-landing', 'ladder-doorway', 'metal-near-panel', 'carry-load', 'base-unstable', 'broken-rung'],
        narration: 'Tap every ladder setup you would stop. Two of them are done right. When you have found six, or time runs out, rank the three you would fix first.',
        sb: { visual: 'Illustrated scene assets/art/scene-ladders.svg (1600×900). Regions from content/scenes.js \'ladders\'.', search: 'n/a (custom illustration)',
              build: 'Storyline: one slide, 8 hotspot shapes (opacity 0) + 2 decoys (ext-good, step-good). Variable HazFound. 90 s soft timer. Found state + why/fix/cite layer per hotspot. At HazFound ≥ 6 or timer end: Rank layer (drag top 3 into slots); compare to severity.' } },

      { type: 'callout', variant: 'note', title: 'What the walk is really testing',
        body: 'Nobody misses a ladder lying on the floor. What gets people is the setup that looks normal because everybody does it: the folded stepladder, the top cap, the ladder a foot short of the landing.',
        narration: 'Nobody misses a ladder lying on the floor. What gets people is the setup that looks normal because everybody does it. The folded stepladder. The top cap. The ladder a foot short of the landing.' },

      { type: 'poll', id: 'm3-poll-setup',
        question: 'Honest answer. When you set up an extension ladder, how do you get the angle?',
        options: [
          { label: 'I eyeball it', pct: 46 },
          { label: 'Arm or elbow test', pct: 31 },
          { label: 'I count rungs and measure out', pct: 12 },
          { label: 'Angle sticker on the rail', pct: 11 }
        ],
        note: 'Scripted peer results for this course. Eyeballing works until the floor is tight and the base creeps in. Next lesson: the number behind the habit.',
        narration: 'Pick the one that\'s true. Nobody sees your answer but you.',
        sb: { visual: 'Four tap targets; bars animate in after choice.', build: 'Storyline freeform pick-one, no score; results layer with static bars 46/31/12/11.' } },

      { type: 'callout', variant: 'field-check', title: 'Field check', input: true,
        body: 'Which ladder setup on your job does everybody walk past? The one that\'s "always been fine." Write it down.',
        narration: 'Which ladder setup on your job does everybody walk past? The one that has always been fine. Write it down.' },

      { type: 'continue', label: 'The numbers behind the setup' }
    ]},

    /* ------------------------------------------------------------------ */
    { id: 'm3-l2', title: 'The 1:4 rule and 3 ft above', minutes: 5, blocks: [
      { type: 'text', heading: 'One out for every four up',
        body: ['A leaning ladder goes at about 1:4. For every 4 feet of <b>working length</b>, the foot sits 1 foot out from the top support. That\'s roughly 75 degrees. <cite>1926.1053(b)(5)(i)</cite>',
               'Working length is measured along the ladder, from the foot to where the top rests. Not the ladder\'s total length.'],
        narration: 'A leaning ladder goes at about one to four. For every four feet of working length, the foot sits one foot out from the top support. That\'s about seventy-five degrees. Working length is measured along the ladder, from the foot to where the top rests. Not the length printed on the label.' },

      { type: 'match', id: 'm3-match-setup', title: 'Set up the mezzanine ladder',
        src: 'assets/art/m3-ladder-setup.svg',
        alt: 'Side view of an extension ladder leaning against the Level 2 mezzanine edge: base on the floor, top resting on the platform edge with the rails extending above it, a tie at the top, the area around the base and the top.',
        targets: [
          { id: 't-ratio', x: 30, y: 92 },
          { id: 't-length', x: 46, y: 48 },
          { id: 't-ext', x: 70, y: 10 },
          { id: 't-tie', x: 66, y: 22 },
          { id: 't-foot', x: 22, y: 88 },
          { id: 't-clear', x: 10, y: 70 }
        ],
        tags: [
          { text: '1 ft out for every 4 ft up', target: 't-ratio', fb: 'Base out about one quarter of the working length. 1926.1053(b)(5)(i).' },
          { text: 'Working length: foot to top support', target: 't-length', fb: 'Measured along the rails, from the foot to the point where the top rests. That\'s the number you divide by 4.' },
          { text: '≥ 3 ft above the landing', target: 't-ext', fb: 'Side rails at least 3 ft past the landing so you have something to hold stepping on and off. 1926.1053(b)(1).' },
          { text: 'Tied at the top / grab device', target: 't-tie', fb: 'Secured so it can\'t slide or kick out. If the rails can\'t reach 3 ft above, the top is secured to a rigid support and you add a grab device. 1926.1053(b)(1).' },
          { text: 'Level, firm, slip-resistant feet', target: 't-foot', fb: 'Stable and level footing, or secured against displacement. Feet don\'t replace care in placing. 1926.1053(b)(6)–(7).' },
          { text: 'Clear area top and bottom', target: 't-clear', fb: 'No cords, offcuts or buckets around the base or the top. 1926.1053(b)(9).' }
        ],
        narration: 'Drag each tag onto the part of the setup it belongs to.',
        sb: { visual: 'assets/art/m3-ladder-setup.svg, flat style; six invisible drop targets.', search: 'extension ladder setup angle diagram', build: 'Storyline drag-and-drop: 6 drag tags, 6 drop targets at listed % positions, snap to center, one item per target, Submit; per-tag feedback layer with citation.' } },

      { type: 'mcq', id: 'm3-base-16',
        question: 'The ladder rests on the mezzanine edge. Working length, foot to top support, is 16 ft. How far out does the foot go?',
        options: [
          { text: '2 ft', correct: false, fb: 'Too steep. 16 ÷ 4 = 4. At 2 ft the ladder can tip back when you lean out.' },
          { text: '4 ft', correct: true, fb: 'Right. 16 ÷ 4 = 4 ft out.' },
          { text: '6 ft', correct: false, fb: 'Too flat. At 6 ft the base can kick out and the rails take extra bending load.' }],
        explain: 'Base distance = working length ÷ 4.', cite: '1926.1053(b)(5)(i)',
        narration: 'Quick math. Sixteen feet of working length. How far out does the foot go?' },

      { type: 'mcq', id: 'm3-base-20',
        question: 'Rosa needs to reach a beam clamp. Working length is 20 ft. Where does the foot go?',
        options: [
          { text: '3 ft out', correct: false, fb: '20 ÷ 4 = 5. At 3 ft it\'s too steep.' },
          { text: '5 ft out', correct: true, fb: 'Right. 20 ÷ 4 = 5 ft.' },
          { text: '8 ft out', correct: false, fb: 'Too flat. 20 ÷ 4 = 5 ft.' }],
        explain: 'Base distance = working length ÷ 4.', cite: '1926.1053(b)(5)(i)',
        narration: 'Twenty feet of working length. Where does the foot go?' },

      { type: 'mcq', id: 'm3-ext-length',
        question: 'The mezzanine is 12 ft up. Dee grabs an extension ladder that reaches exactly 12 ft at the right angle. What\'s wrong?',
        options: [
          { text: 'Nothing. It reaches the landing.', correct: false, fb: 'Reaching isn\'t enough. Stepping off a ladder that ends at the edge is how people fall.' },
          { text: 'It\'s too short: the rails need to reach at least 3 ft above the landing, or the top secured with a grab device', correct: true, fb: 'Right. She needs about 15 ft of working length at the top, or a secured top and a grabrail.' },
          { text: 'It\'s too long for a 12 ft rise', correct: false, fb: 'Longer is fine. Short is the problem.' }],
        explain: 'Portable ladders used to reach an upper landing: rails at least 3 ft above the landing, or the top secured to a rigid support with a grasping device.', cite: '1926.1053(b)(1)',
        narration: 'The mezzanine is twelve feet up. Dee grabs an extension ladder that reaches exactly twelve feet. What\'s wrong?' },

      { type: 'process', title: 'Extension ladder setup, five moves',
        steps: [
          { title: '1 · Look before you carry', body: 'Right type and duty rating for you plus tools and material. Fiberglass if anything energized is near. Quick inspection: rungs, rails, feet, locks.' },
          { title: '2 · Foot it, then raise it', body: 'Base against something solid or a partner footing it. Walk it up, extend it before anyone climbs. Never extend or move it while occupied. <cite>1926.1053(b)(11)</cite>' },
          { title: '3 · Set the angle', body: 'Base out ¼ of the working length. The arm test (toes at the feet, arms straight out to a rung) is a habit for checking it, not the rule itself.' },
          { title: '4 · Top and bottom', body: 'Rails 3 ft above the landing, both rails bearing evenly, locks engaged. Tie the top, secure the base. Clear the area. <cite>1926.1053(b)(1), (b)(10)</cite>' },
          { title: '5 · Protect it', body: 'In a doorway, passageway or driveway: lock the door or barricade, or secure the ladder so traffic can\'t knock it. <cite>1926.1053(b)(8)</cite>' }
        ],
        narration: 'Five moves. Look before you carry. Foot it, then raise it. Set the angle, a quarter of the working length. Top and bottom: three feet above, both rails bearing, tied. And protect it from traffic.',
        sb: { visual: 'Five-step process with a small icon each (ladder, hands, angle, tie, barricade).', build: 'Rise Process block, 5 steps.' } },

      { type: 'callout', variant: 'tip', title: 'Foreman: the label is part of the setup',
        body: 'Duty rating counts the climber plus clothing, PPE, tools and material. A 220 lb electrician with a 35 lb bag on a Type II (225 lb) ladder is over capacity. <cite>1926.1053(b)(3)</cite>',
        narration: 'Foremen, the label is part of the setup. The duty rating counts the person plus clothes, PPE, tools and material. A two-hundred-twenty-pound electrician with a thirty-five-pound bag is over a Type Two ladder.' },

      { type: 'video', media: 'vid_m3', caption: 'From the American Ladder Institute.',
        watchFor: 'Watch how they check the angle and how far the rails run past the landing. Then compare it to the drag activity you just did.',
        narration: `Short one from the American Ladder Institute. Watch the setup: the angle, and how far the rails run past the landing.`,
        sb: { visual: 'Embedded YouTube video with poster and caption.', search: 'n/a (web video)', build: 'Rise: Multimedia > Embed (YouTube). Storyline: Web Object.' } },
      { type: 'continue' }
    ]},

    /* ------------------------------------------------------------------ */
    { id: 'm3-l3', title: 'Stepladders, doorways and power', minutes: 5, blocks: [
      { type: 'dialogue', title: 'Ray and the folded stepladder',
        lines: [
          { speaker: 'tasha', text: 'Ray, that stepladder\'s folded and leaned on the wall.' },
          { speaker: 'ray', text: 'I\'ve used a stepladder folded my whole life. It\'s a ladder.' },
          { speaker: 'tasha', text: 'It\'s a ladder built to stand open. Folded, the feet are at the wrong angle and the back rails slide.' },
          { speaker: 'ray', text: 'So what, I go get the extension ladder from the trailer?' },
          { speaker: 'tasha', text: 'Or open this one and stand it under the work. Two minutes either way.' }
        ],
        narration: 'Ray, that stepladder\'s folded and leaned on the wall. I\'ve used a stepladder folded my whole life. It\'s a ladder. It\'s a ladder built to stand open. Folded, the feet are at the wrong angle and the back rails slide. So what, I go get the extension ladder? Or open this one and stand it under the work. Two minutes either way.',
        sb: { visual: 'Dialogue: Tasha and Ray avatars, chat bubbles; Level 2 corridor.', build: 'Storyline dialogue slide, click to advance.' } },

      { type: 'labeled', src: 'assets/art/m3-stepladder.svg',
        alt: 'Open stepladder with the top cap and top step marked, spreader bars locked, rear cross-bracing, and slip-resistant feet.',
        markers: [
          { x: 50, y: 10, title: 'Top cap', body: 'Not a step. Ever. <cite>1926.1053(b)(13)</cite>' },
          { x: 50, y: 24, title: 'Top step', body: 'Not a step either. If you need it, you need a taller ladder.' },
          { x: 50, y: 52, title: 'Spreaders', body: 'Fully open and locked before you climb. <cite>1926.1053(a)(8)</cite>' },
          { x: 76, y: 50, title: 'Rear cross-bracing', body: 'Not for climbing unless it\'s built as a twin-step ladder. <cite>1926.1053(b)(14)</cite>' },
          { x: 30, y: 92, title: 'Feet', body: 'All four on a level, stable surface. No buckets, no offcuts. <cite>1926.1053(b)(6)</cite>' }
        ],
        caption: 'Tap each marker.',
        narration: 'Tap through the stepladder. Top cap and top step: not steps. Spreaders open and locked. Back bracing is not for climbing. All four feet on level, stable ground.',
        sb: { visual: 'assets/art/m3-stepladder.svg with 5 markers.', build: 'Rise Labeled Graphic, 5 markers.' } },

      { type: 'cards', title: 'Myth or field truth: stepladders', mode: 'myth',
        cards: [
          { front: 'A folded stepladder leaned on a wall is fine for a quick reach.', back: 'Ladders are used only for the purpose they were designed for. Open it, or get a leaning ladder.', verdict: 'myth', cite: '1926.1053(b)(4)' },
          { front: 'Standing on the top cap is OK if someone holds the ladder.', back: 'The top and top step are never steps, held or not. Get a taller ladder or a lift.', verdict: 'myth', cite: '1926.1053(b)(13)' },
          { front: 'You can\'t move a ladder with someone on it, even a foot.', back: 'Right. Not moved, shifted or extended while occupied. Climb down, move it, climb back up.', verdict: 'truth', cite: '1926.1053(b)(11)' }
        ],
        narration: 'Myth or field truth. Flip each card.',
        sb: { build: 'Rise flashcard grid, 3 cards; front = claim, back = verdict, why, cite.' } },

      { type: 'text', heading: 'A ladder in front of a door is a ladder waiting to be hit',
        body: 'Somebody pushes through the corridor door with a cart and your ladder goes with it. In a doorway, passageway or driveway: lock or block the door, barricade the area, or secure the ladder. <cite>1926.1053(b)(8)</cite>',
        narration: 'Somebody pushes through the corridor door with a cart, and your ladder goes with it. In a doorway, a passageway or a driveway, lock or block the door, barricade the area, or secure the ladder.' },

      { type: 'scenario', id: 'm3-rosa-panel', title: 'Clock scenario: the open panel',
        intro: 'Level 4 electrical room. Rosa\'s pulling a feeder into a panel that\'s still energized. Every choice costs time. Watch the clock.',
        clock: { label: 'Minutes lost', unit: 'min', limit: 20, warnAt: 10 },
        start: 'n0',
        narration: 'Level 4 electrical room. Rosa is pulling a feeder into a panel that is still energized. Every choice costs time.',
        sb: { visual: 'Storyline scene: electrical room, open panel with cover off, aluminum extension ladder leaning beside it, Rosa and Dee avatars. Clock top right.', search: 'electrician panel construction ladder illustration', build: 'Storyline: number variable Clock (+time per choice); amber at 10, red at 20. Three end layers with Replay.' },
        nodes: {
          n0: { speaker: 'dee',
            text: 'Dee drags in the only ladder on the floor: a 20 ft aluminum extension ladder. "Rosa, where do you want it? Right next to the panel?"',
            choices: [
              { text: 'Stop. Aluminum doesn\'t go near an open, energized panel. Get a fiberglass ladder.', next: 'n1', tone: 'good', time: 5,
                fb: 'Five minutes to the gang box on Level 3. Cheap.', cite: '1926.1053(b)(12)' },
              { text: 'Fine, as long as Rosa keeps the ladder a couple of feet from the bus.', next: 'bad', tone: 'bad', time: 0,
                fb: 'One slip of the rail and the ladder is the path to ground. The rule is nonconductive side rails, not a guess at distance.' },
              { text: 'Wrap the rails in tape where they\'re closest to the panel.', next: 'bad', tone: 'bad', time: 2,
                fb: 'Tape is not insulation for a ladder rail. Nonconductive side rails or no ladder near exposed energized parts.' }
            ] },
          n1: { speaker: 'rosa',
            text: 'Rosa comes back with a fiberglass stepladder. "This one tall enough? The pull box is about 9 ft up." It\'s a 6 ft stepladder.',
            choices: [
              { text: 'Too short. On a 6 ft stepladder she\'d be on the top cap. Get the 8 ft fiberglass one.', next: 'n2', tone: 'good', time: 4,
                fb: 'Right ladder, right height. Top cap and top step are never steps.', cite: '1926.1053(b)(13)' },
              { text: 'She can stand on the top step for one pull.', next: 'ok', tone: 'bad', time: 0,
                fb: 'One pull is how it happens. The top step is not a step.' }
            ] },
          n2: { speaker: 'marco',
            text: 'Marco on the radio: "Inspector walks Level 4 at ten. Can you knock that out before then?" The door to the room opens onto the corridor where carts run.',
            choices: [
              { text: 'Prop a cone and a sign at the door, block it open, and tell Marco ten-fifteen.', next: 'good', tone: 'good', time: 3,
                fb: 'Door blocked, area barricaded, schedule told. Fifteen minutes late beats a ladder knocked over in an electrical room.', cite: '1926.1053(b)(8)' },
              { text: 'Hurry. The door\'s fine, nobody comes in here.', next: 'ok', tone: 'ok', time: 0,
                fb: 'Somebody always comes in. Doorways get locked, blocked or barricaded.' }
            ] },
          good: { end: true, outcome: 'good', title: 'Pulled clean',
            text: 'Fiberglass ladder, right height, door blocked. Rosa makes the pull, and the inspector sees a setup with nothing to write up.', cite: '1926.1053(b)(8), (b)(12), (b)(13)' },
          ok: { end: true, outcome: 'ok', title: 'You got away with it',
            text: 'Nothing happened. But the setup had one open door to a bad day. Next time: nonconductive, tall enough, and the doorway controlled.' },
          bad: { end: true, outcome: 'bad', title: 'Stop',
            text: 'A conductive ladder beside an open, energized panel is the kind of setup that ends a career. Nonconductive side rails anywhere the ladder or the climber could contact exposed energized parts.', cite: '1926.1053(b)(12)' }
        } },

      { type: 'quote', speaker: 'rosa', mood: 'serious',
        text: 'I don\'t care how far it is from the bus. If the cover\'s off, the aluminum stays in the hall.',
        narration: 'I don\'t care how far it is from the bus. If the cover is off, the aluminum stays in the hall.' },

      { type: 'video', media: 'vid_m3_step', caption: 'From the American Ladder Institute.',
        watchFor: 'Watch for the two places on a stepladder that are never steps, and how the spreaders lock.',
        narration: `Stepladders next. Watch for the two places that are never steps, and how the spreaders lock.`,
        sb: { visual: 'Embedded YouTube video with branded title-card poster.', search: 'n/a (web video)', build: 'Rise: Multimedia > Embed (YouTube). Storyline: Web Object.' } },
      { type: 'continue' }
    ]},

    /* ------------------------------------------------------------------ */
    { id: 'm3-l4', title: 'Climbing', minutes: 4, blocks: [
      { type: 'quote', speaker: 'dee', mood: 'worried',
        text: 'I had a box of fittings in one hand. I figured one hand was enough. Then my boot caught the rung.',
        narration: 'I had a box of fittings in one hand. I figured one hand was enough. Then my boot caught the rung.' },

      { type: 'text', heading: 'Three points of contact: the habit behind the rule',
        body: ['The rule says three things: face the ladder going up and down, keep at least one hand grasping it, and carry nothing that could throw your balance. <cite>1926.1053(b)(20)–(22)</cite>',
               'Three points of contact (two hands and a foot, or two feet and a hand) is the habit that keeps you inside all three. Tools go on a belt or a hand line.'],
        narration: 'The rule says three things. Face the ladder going up and down. Keep at least one hand grasping it. And carry nothing that could throw your balance. Three points of contact is the habit that keeps you inside all three. Tools go on a belt or up a hand line.' },

      { type: 'sequence', id: 'm3-seq-climb', title: 'Put the climb in order',
        prompt: 'Dee needs a box of fittings on the mezzanine. Put her moves in the right order.',
        items: [
          'Check the setup: angle, 3 ft above the landing, tied, feet level',
          'Clip the box to a hand line or put fittings in a pouch',
          'Face the ladder and climb with three points of contact',
          'Step off at the top holding the rails that extend above the landing',
          'Haul the box up on the hand line'
        ],
        fb: 'Setup first, hands free, face it, use the extended rails to step off, then bring the load up.',
        narration: 'Put Dee\'s moves in order.',
        sb: { build: 'Storyline sequence drag-drop, 5 items; Rise alternative: Sorting.' } },

      { type: 'callout', variant: 'receipt', title: 'The receipt', cite: '1926.1053(b)(20)–(22)',
        body: 'Face the ladder. At least one hand on it while moving. No object or load that could cause you to lose your balance.',
        narration: 'Face the ladder. At least one hand on it while you move. No load that could cost you your balance.' },

      { type: 'callout', variant: 'field-check', title: 'Field check', input: true,
        body: 'What does your crew carry up ladders that should go up a hand line or in a pouch? Name one thing.',
        narration: 'What does your crew carry up ladders that should go up a hand line or in a pouch? Name one thing.' },

      { type: 'download', title: 'Ladder setup & selection pocket card', file: 'jobaids/ladder-pocket-card.html', pdf: 'jobaids/pdf/ladder-pocket-card.pdf',
        desc: 'The 1:4 table by working length, 3 ft above the landing, stepladder rules and climbing. Vest pocket size.',
        sb: { build: 'Rise attachment/button linking to the PDF in the LMS package.' } },

      { type: 'callout', variant: 'monday', title: 'Monday',
        body: 'Pick three ladders in use before 9 a.m. Check each one: angle, 3 ft above, tied, feet, doorway, top step. Fix one thing on the spot.',
        narration: 'Monday. Pick three ladders in use before nine. Check the angle, three feet above, tied, feet, doorway and top step. Fix one thing on the spot.' }
    ]}
  ],

  kc: { title: 'Knowledge check: setup and climbing', questions: [
    { id: 'm3-kc1', question: 'An extension ladder has 24 ft of working length to its top support. How far out should the foot be?', options: [
      { text: '4 ft', correct: false, fb: '24 ÷ 4 = 6.' },
      { text: '6 ft', correct: true, fb: 'Right. One quarter of the working length.' },
      { text: '8 ft', correct: false, fb: 'Too flat. 24 ÷ 4 = 6 ft.' }],
      explain: 'Non-self-supporting ladders: horizontal distance from top support to foot about one quarter of the working length.', cite: '1926.1053(b)(5)(i)' },
    { id: 'm3-kc2', question: 'The extension ladder to the mezzanine can\'t reach 3 ft above the landing. What makes it acceptable?', options: [
      { text: 'A second worker footing the base', correct: false, fb: 'Footing helps the base. It doesn\'t give you a handhold at the top.' },
      { text: 'Securing the top to a rigid support and providing a grab device such as a grabrail', correct: true, fb: 'Right. That\'s the alternative the rule gives.' },
      { text: 'Setting it a little steeper', correct: false, fb: 'Steeper doesn\'t solve stepping off at the top.' }],
      explain: 'Rails at least 3 ft above the landing, or the top secured to a rigid support with a grasping device.', cite: '1926.1053(b)(1)' },
    { id: 'm3-kc3', question: 'Which of these stepladder uses are allowed? Select all that apply.', multi: true, options: [
      { text: 'Fully open with spreaders locked, standing below the top step', correct: true, fb: 'That\'s how it\'s designed to be used.' },
      { text: 'Folded and leaned against a wall', correct: false, fb: 'Used only for its designed purpose. (b)(4).' },
      { text: 'Standing on the top cap with a coworker holding it', correct: false, fb: 'Top and top step are never steps. (b)(13).' },
      { text: 'Fiberglass stepladder next to an energized panel', correct: true, fb: 'Nonconductive rails near exposed energized parts. (b)(12).' }],
      explain: 'Open and locked, below the top step, nonconductive near power.', cite: '1926.1053(b)(4), (b)(12), (b)(13)' },
    { id: 'm3-kc4', question: 'Dee needs to get a box of fittings to the mezzanine. What\'s the right way?', options: [
      { text: 'Carry it in one hand and climb with the other', correct: false, fb: 'At least one hand is the minimum, and the box can still throw her balance.' },
      { text: 'Climb facing the ladder with hands free, then haul the box up on a hand line', correct: true, fb: 'Right. Face it, hands on, load separate.' },
      { text: 'Climb facing out so she can see where she\'s putting the box', correct: false, fb: 'Always face the ladder going up and down.' }],
      explain: 'Face the ladder; at least one hand grasping it; no load that could cause a fall.', cite: '1926.1053(b)(20)–(22)' }
  ] }
});
