/* ==========================================================================
   Module 4 — Reading the open trench (40 min)
   Voice: Tasha, first person. Scenes: 'lateral' and 'pit' (content/scenes.js).
   Facts: docs/excavation-cp/BUILD-SPEC.md §7 (1926.651(c)–(h), (j), (l); 1926.652(f)).
   ========================================================================== */
COURSE.addModule({
  hero: 'img_m4_hero',
  id: 'm4', num: 4, title: 'Reading the open trench', minutes: 40,
  build: 'Storyline',
  tagline: 'The wall is only one of the ways a trench hurts people.',
  objectives: [
    'Identify existing and predictable hazards in and around an open excavation: cave-in, spoil, equipment, falling loads, water, atmosphere and falls at the edge.',
    'Place egress so no one in a trench 4 ft or deeper has more than 25 ft of lateral travel, and keep spoil, materials and equipment at least 2 ft from the edge.',
    'Test the atmosphere before entry where a hazardous atmosphere could reasonably be expected in excavations over 4 ft, and act on the readings.'
  ],
  citations: ['1926.651(c)(2)', '1926.651(e)', '1926.651(f)', '1926.651(g)(1)–(2)', '1926.651(h)', '1926.651(j)(2)', '1926.651(l)', '1926.501(b)(7)', '1926.652(f)', '1926.1053(b)(1)'],
  jobAids: [{ title: 'Trench toolbox talk', file: 'jobaids/trench-toolbox-talk.html', pdf: 'jobaids/pdf/trench-toolbox-talk.pdf',
              desc: 'A five-minute talk for the crew: in and out, the 2-ft edge, the bucket, water and air.' }],

  lessons: [
    /* ------------------------------------------------------------------ */
    { id: 'm4-l1', title: 'Spot the hazards: storm lateral', minutes: 12, blocks: [
      { type: 'hero', media: 'img_m4_hero', kicker: 'Module 4 · Reading the open trench', title: 'What you see from the edge',
        text: `Before I explain anything, look at the storm lateral with me. Same 90 seconds I get at 7:10 before the crew goes in.`,
        narration: `Module four. Before I explain anything, look at the storm lateral with me. You get the same ninety seconds I get at ten past seven, before the crew climbs in.`,
        sb: { visual: 'Photo of an open utility trench with an excavator, crew in full PPE.', search: 'utility trench excavator pipe crew', build: 'Rise banner block.' } },

      { type: 'hotspot', id: 'm4-lateral', scene: 'lateral', title: 'Spot the hazard: storm lateral, 7:10 a.m.',
        intro: `Tap every hazard you see. Some things look wrong and aren't. When you've found five, or time runs out, rank the three you'd fix first.`,
        timeLimit: 90, minFind: 5, rank: true,
        hazards: ['unprotected-walls', 'spoil-at-edge', 'no-egress', 'under-bucket', 'tension-crack', 'water-pooling', 'pipe-rolling'],
        narration: `Tap every hazard you see. Some things look wrong and aren't. When you've found five, or the time runs out, rank the three you'd fix first.`,
        sb: { visual: 'Illustrated scene assets/art/scene-lateral.svg (1600×900). Regions from content/scenes.js "lateral".', search: 'n/a (custom illustration)',
              build: 'Storyline: one slide, 7 hazard hotspots + 2 decoys (opacity 0). Variable HazFound. 90 s timer (soft). Each hotspot: Found state + layer with why/fix/cite. At HazFound ≥ 5 or time out: Rank layer (drag top 3).' } },

      { type: 'callout', variant: 'note', title: 'What the walk is really testing',
        body: `Nobody misses the open walls. What gets people is everything else: the pile right at the lip, the pipe that can roll, the ladder 60 feet away, the crack two feet back from the edge. A trench hurts people from every direction.`,
        narration: `Nobody misses the open walls. What gets people is everything else. The pile right at the lip. The pipe that can roll. The ladder sixty feet away. The crack two feet back from the edge. A trench hurts people from every direction.` },

      { type: 'quote', speaker: 'ray', mood: 'pushback',
        text: `It's six and a half feet of good clay and they'll be in there twenty minutes. Box is on the other side of the job. We've never had a cave-in.`,
        narration: `It's six and a half feet of good clay and they'll be in there twenty minutes. The box is on the other side of the job. We've never had a cave-in.` },

      { type: 'callout', variant: 'receipt', title: 'The receipt', cite: '1926.652(a)(1)',
        body: `Five feet or deeper, it needs a protective system unless it's entirely in stable rock. Twenty minutes or twenty days, same rule. Module 6 is how to pick one. Today: nobody goes in until it's there.`,
        narration: `Five feet or deeper needs a protective system, unless it's entirely in stable rock. Twenty minutes or twenty days, same rule. Module six covers how to pick one. For now: nobody goes in until it's there.` },

      { type: 'callout', variant: 'field-check', title: 'Field check', input: true,
        body: `Think about the last open trench you walked. What was sitting within two feet of the edge? Write it down.`,
        narration: `Think about the last open trench you walked. What was sitting within two feet of the edge? Write it down. Nobody sees it but you.` },

      { type: 'continue', label: 'Continue to lesson 2' }
    ]},

    /* ------------------------------------------------------------------ */
    { id: 'm4-l2', title: 'Getting in and out; what sits at the edge', minutes: 10, blocks: [
      { type: 'mcq', id: 'm4-ladders',
        question: `The storm lateral will be 100 ft long and 6½ ft deep. What's the fewest ladders that meets the egress rule, and where do they go?`,
        options: [
          { text: 'Two: about 25 ft in from each end, 50 ft apart', correct: true, fb: 'Right. Nobody anywhere in the trench is more than 25 ft of lateral travel from a way out.' },
          { text: 'One, in the middle', correct: false, fb: 'Someone at either end would have 50 ft to travel. The limit is 25.' },
          { text: 'Two, one at each end', correct: false, fb: 'Someone in the middle would have 50 ft to travel to either one.' },
          { text: 'None: they can climb out on the trench box', correct: false, fb: 'A box isn\'t a ladder, and climbing its walls isn\'t safe egress.' }
        ],
        explain: `Trenches 4 ft or deeper need a stairway, ladder, ramp or other safe means of egress within 25 ft of lateral travel.`,
        cite: '1926.651(c)(2)',
        narration: `Decide first. The storm lateral will be a hundred feet long and six and a half feet deep. What's the fewest ladders that meets the rule, and where do they go?`,
        sb: { build: 'Storyline multiple choice, 1 attempt, feedback layer per option.' } },

      { type: 'image', media: 'img_trench_ladder', size: 'inline', caption: 'A ladder inside the box, tied off and long enough to clear the top. Out the way you came in: inside the protection.', narration: 'Ladder inside the box, reaching well past the top. That is your way out, and it stays inside the protection.' },
      { type: 'art', src: 'assets/art/m4-egress.svg',
        alt: 'Plan view of a 100-foot trench with two ladders, each covering 25 feet of travel in both directions, and a section showing a ladder inside a trench box extending 3 feet above the top of the trench.',
        caption: 'Two ladders, placed right, cover 100 ft. Rails extend 3 ft above the top so people can step off safely.',
        narration: `Here's what that looks like. Two ladders, each twenty-five feet in from an end, and nobody is ever more than twenty-five feet from a way out. And the rails go three feet above the top, so people can get on and off safely.`,
        sb: { visual: 'Custom SVG assets/art/m4-egress.svg.', search: 'trench ladder trench box', build: 'Rise image block.' } },

      { type: 'dialogue', title: 'Ray and Nina, end of the box',
        lines: [
          { speaker: 'nina', text: `Ladder's at the far end of the run. When I'm done at this end I just climb the spreaders.` },
          { speaker: 'ray', text: `Everybody does. Faster.` },
          { speaker: 'tasha', text: `It's faster till your boot slips off a pipe with a wall over your shoulder. Ladder moves with the box. Every move.` }
        ],
        narration: `The ladder's at the far end of the run. When I'm done at this end I just climb the spreaders. Everybody does, it's faster. It's faster till your boot slips off a pipe with a wall over your shoulder. The ladder moves with the box. Every move.`,
        sb: { visual: 'Nina and Ray at the end of a trench box, Tasha at the edge.', search: 'pipe layer trench box ladder', build: 'Storyline dialogue slide.' } },

      { type: 'sort', id: 'm4-edge', title: 'The edge: OK or fix it?',
        prompt: `Everything around the lateral this morning. Tap an item, then decide.`,
        buckets: [
          { id: 'ok', label: 'OK as is' },
          { id: 'fix', label: 'Fix it before anyone goes in' }
        ],
        items: [
          { text: 'Spoil pile toe 3 ft back from the edge', bucket: 'ok', fb: 'At least 2 ft is the rule. Three is better. Watch it as the pile grows. <cite>1926.651(j)(2)</cite>' },
          { text: '12-inch pipe stacked 1 ft from the edge, no chocks', bucket: 'fix', fb: 'Move it back 2 ft or more, or chock it so it can\'t roll in. <cite>1926.651(j)(2)</cite>' },
          { text: 'Compactor parked right at the lip', bucket: 'fix', fb: 'Equipment stays at least 2 ft back, or behind a retaining device. Its weight also loads the wall. <cite>1926.651(j)(2)</cite>' },
          { text: 'Spoil 2½ ft back with a row of jersey barriers between it and the edge', bucket: 'ok', fb: 'Distance plus a retaining device. That\'s doing it right. <cite>1926.651(j)(2)</cite>' },
          { text: 'Ladder rails ending flush with the top of the trench', bucket: 'fix', fb: 'Rails extend at least 3 ft above the landing. <cite>1926.1053(b)(1)</cite>' },
          { text: 'Plank walkway across a 7-ft-deep trench, no rails', bucket: 'fix', fb: 'Walkways over an excavation 6 ft or more above the bottom need guardrails. <cite>1926.651(l)</cite>' },
          { text: 'Ladders 50 ft apart in a 100-ft trench, 25 ft from each end', bucket: 'ok', fb: 'Nobody more than 25 ft from a way out. <cite>1926.651(c)(2)</cite>' }
        ],
        narration: `Everything around the lateral this morning. Tap an item, then decide: OK as it is, or fix it before anyone goes in.`,
        sb: { visual: 'Seven cards with small icons (pile, pipe, compactor, barrier, ladder, plank).', build: 'Storyline drag-and-drop, 2 targets, per-item feedback.' } },


      { type: 'callout', variant: 'tip', title: 'Two feet is the minimum, not the target',
        body: `Plan the spoil before the first bucket. Pick the side, mark a line 2 ft back or more, and tell the operator. A heavy pile loads the wall even when it's legal, so farther is better.`,
        narration: `Two feet is the minimum, not the target. Plan the spoil before the first bucket. Pick the side, mark a line two feet back or more, and tell the operator. A heavy pile loads the wall even when it's legal, so farther is better.` },

      { type: 'continue' }
    ]},

    /* ------------------------------------------------------------------ */
    { id: 'm4-l3', title: 'Equipment, loads and struck-by', minutes: 8, blocks: [
      { type: 'quote', speaker: 'wes', mood: 'proud',
        text: `I've been swinging buckets over pipe crews for twenty-two years. I know where everybody is.`,
        narration: `I've been swinging buckets over pipe crews for twenty-two years. I know where everybody is.` },

      { type: 'scenario', id: 'm4-bucket', title: 'Wes and the bucket',
        intro: `The lateral, 9:30 a.m. Nina is setting pipe. Wes is loading the next section with the bucket over the trench.`,
        start: 'swing',
        nodes: {
          swing: { speaker: 'wes', text: `"Nina, hold up, I'll drop the bedding right next to you. Two seconds."`,
            choices: [
              { text: 'Stop the swing. Nina steps clear down the trench before anything goes over her.', next: 'truck', tone: 'good', fb: 'Nobody under a load handled by digging equipment. Not for two seconds.', cite: '1926.651(e)' },
              { text: 'Tell Nina to keep an eye on the bucket.', next: 'end_watch', tone: 'bad', fb: 'Watching a bucket doesn\'t stop rock or a failed hydraulic line.' }
            ] },
          truck: { speaker: 'tasha', text: `Ten minutes later a dump truck backs toward the edge to take spoil. From the cab, the driver can't see where the edge is.`,
            choices: [
              { text: 'Put a stop log down and give the driver a spotter with hand signals.', next: 'end_good', tone: 'good', fb: 'A warning system when the operator can\'t see the edge.', cite: '1926.651(f)' },
              { text: 'Have everyone in the trench climb out until the truck leaves, then wave it back.', next: 'end_ok', tone: 'ok', fb: 'Clears the people, but the truck can still put a wheel over the edge and take the wall with it.' }
            ] },
          end_good: { end: true, outcome: 'good', title: 'Boring morning. Perfect.',
            text: `Nina sets four joints without anything swinging over her head. The truck stops at the log every time. Wes grumbles about the extra swing and then gets used to it.`,
            cite: '1926.651(e)–(f)' },
          end_ok: { end: true, outcome: 'ok', title: 'People clear, edge exposed',
            text: `The driver backs on a wave and drops a rear wheel close enough to crack the lip. Nobody's in the trench, so nobody's hurt. But now the wall has a crack and a load on it, and you'll be re-inspecting before anyone goes back in.`,
            cite: '1926.651(f); 1926.651(k)(1)' },
          end_watch: { end: true, outcome: 'bad', title: 'A rock out of the bucket',
            text: `A softball-size rock rolls off the lip of the bucket and hits the pipe a foot from Nina's hand. Nobody's hurt, but she's done trusting the swing. So am I.`,
            cite: '1926.651(e)' }
        },
        narration: `Nine thirty. Nina is setting pipe and Wes is loading bedding with the bucket over the trench. Make the calls.`,
        sb: { visual: 'Excavator bucket over trench; pipe layer in trench; later a dump truck backing toward the edge.', search: 'excavator bucket over trench pipe laying', build: 'Storyline branching: 2 decision slides, 3 endings.' } },

      { type: 'art', src: 'assets/art/scene-lateral.svg', alt: 'Storm lateral with the excavator working at the trench edge and a worker in the trench below the bucket.', caption: 'Swing and backing paths are planned before the first bucket, not during it.' },

      { type: 'accordion', title: 'Struck-by around a trench',
        items: [
          { title: 'Under the bucket', body: `No one under loads handled by lifting or digging equipment. Step clear before the swing. <cite>1926.651(e)</cite>` },
          { title: 'Loading trucks', body: `Stand away from any vehicle being loaded or unloaded: spillage and falling material. <cite>1926.651(e)</cite>` },
          { title: 'Backing to the edge', body: `If the operator can't see the edge: barricades, hand or mechanical signals, or stop logs. Grade away from the trench when you can. <cite>1926.651(f)</cite>` },
          { title: 'Loose rock and soil', body: `Scale loose material off the face, or put up barricades. Material that falls six feet hits like a brick. <cite>1926.651(j)(1)</cite>` },
          { title: 'Working above someone', body: `On a sloped or benched face, nobody works above someone else unless the person below is protected from falling or rolling material. <cite>1926.652(f)</cite>` }
        ],
        narration: `Struck-by around a trench comes from five places: under the bucket, near trucks being loaded, equipment backing to the edge, loose rock and soil on the face, and people working above other people.`,
        sb: { build: 'Rise accordion, 5 items.' } },

      { type: 'continue' }
    ]},

    /* ------------------------------------------------------------------ */
    { id: 'm4-l4', title: 'Water and air', minutes: 10, blocks: [
      { type: 'hotspot', id: 'm4-pit', scene: 'pit', title: 'Spot the hazard: elevator pit',
        intro: `The elevator pit, 8 ft deep in sand and old fill. Find at least four hazards. Watch for the ones you can't see.`,
        minFind: 4,
        hazards: ['slope-too-steep', 'generator-exhaust', 'edge-no-barrier', 'worker-on-face-above', 'seepage-face', 'footing-undermined'],
        narration: `The elevator pit, eight feet deep in sand and old fill. Find at least four hazards. Watch for the ones you can't see.`,
        sb: { visual: 'Illustrated scene assets/art/scene-pit.svg (1600×900). Regions from content/scenes.js "pit".', search: 'n/a (custom illustration)', build: 'Storyline hotspot slide, 6 hazards + 2 decoys, no timer; feedback layer per hazard.' } },

      { type: 'scenario', id: 'm4-manhole', title: 'The tie-in at the manhole',
        intro: `Saturday, 10:40 a.m. The trench reaches the sanitary manhole at 11 ft. A gas-powered pump is running at the edge. Nina is about to go down to cut in.`,
        start: 'q1',
        nodes: {
          q1: { speaker: 'nina', text: `"Box is set, ladder's in. I'll be ten minutes on the cut-in."`,
            choices: [
              { text: 'Hold her. Test the air at the bottom with a calibrated four-gas meter before she goes down.', next: 'read', tone: 'good', fb: 'A live sewer and engine exhaust: a hazardous atmosphere can reasonably be expected, and the trench is over 4 ft.', cite: '1926.651(g)(1)(i)' },
              { text: 'She\'s in the open air. Trenches don\'t have bad air.', next: 'end_bad', tone: 'bad', fb: 'Sewer gas and exhaust are heavier than air and settle in the bottom.' }
            ] },
          read: { speaker: 'tasha', text: `The meter at the bottom reads oxygen 19.1 %, CO climbing, and a small flammable reading near the manhole.`,
            choices: [
              { text: 'Nobody in. Move the pump downwind and away, ventilate the trench, and retest until readings are normal. Keep testing while she works.', next: 'end_good', tone: 'good', fb: 'Below 19.5 % oxygen is deficient. Control it, then keep checking.', cite: '1926.651(g)(1)(ii)–(iv)' },
              { text: 'It\'s close to normal. Let her go fast and come right back up.', next: 'end_ok', tone: 'bad', fb: 'Close to normal is still oxygen deficient, and it was getting worse.' }
            ] },
          end_good: { end: true, outcome: 'good', title: 'Fresh air, then work',
            text: `Twenty minutes with a blower and the pump moved, and the meter reads clean. Nina wears the meter while she cuts in. It stays clean. You lost twenty minutes and nobody went down into air that was getting worse.`,
            cite: '1926.651(g)(1)' },
          end_ok: { end: true, outcome: 'bad', title: 'Dizzy at the bottom',
            text: `Six minutes in, Nina says she's lightheaded. She climbs out on her own, sits on the curb, and is fine in ten minutes. The meter was right. Ventilate, retest, then go.`,
            cite: '1926.651(g)(1)(ii)' },
          end_bad: { end: true, outcome: 'bad', title: 'The air you can\'t see',
            text: `The pump's exhaust has been sliding into the trench all morning and the manhole is breathing sewer gas. Nina gets a headache and climbs out early. The fix was a meter, a blower and moving the pump.`,
            cite: '1926.651(g)(1)(i)' }
        },
        narration: `Saturday morning. The trench reaches the manhole at eleven feet, a gas pump is running at the edge, and Nina's about to go down. Make the call.`,
        sb: { visual: 'Trench box at the manhole; gas pump at the edge; Tasha holding a four-gas meter.', search: 'four gas monitor confined space trench', build: 'Storyline branching: 2 decisions, 3 endings; meter readout graphic on the "read" slide.' } },


      { type: 'table', title: 'The numbers, in one place',
        headers: ['What', 'The rule', 'Receipt'],
        rows: [
          ['Egress', 'Stairway, ladder or ramp in trenches 4 ft or deeper; no more than 25 ft of lateral travel', '1926.651(c)(2)'],
          ['Ladder', 'Side rails at least 3 ft above the landing', '1926.1053(b)(1)'],
          ['Spoil, materials, equipment', 'At least 2 ft from the edge, or retaining devices, or both', '1926.651(j)(2)'],
          ['Atmosphere testing', 'Before entry into excavations over 4 ft where a hazardous atmosphere could reasonably be expected', '1926.651(g)(1)(i)'],
          ['Oxygen', 'Below 19.5 % is oxygen deficient: ventilate or respiratory protection', '1926.651(g)(1)(i)–(ii)'],
          ['Flammable gas', 'Keep at or below 20 % of the lower flammable limit', '1926.651(g)(1)(iii)'],
          ['Rescue equipment', 'Readily available where a hazardous atmosphere exists or may develop', '1926.651(g)(2)(i)'],
          ['Walkways', 'Over excavations; guardrails when 6 ft or more above the lower level', '1926.651(l)']
        ],
        note: 'The trench toolbox talk carries the same table.',
        narration: `Here are the numbers in one place. Egress within twenty-five feet at four feet deep. Ladder rails three feet above. Spoil and equipment two feet back. Test the air over four feet where bad air could reasonably be there. Oxygen below nineteen and a half percent is deficient. Flammable gas stays at or below twenty percent of the lower limit.`,
        sb: { build: 'Rise table block.' } },

      { type: 'callout', variant: 'warning', title: 'Water in the bottom',
        body: `No one works in a trench where water is standing or coming in unless you've taken real precautions: pumping it out with someone watching the pump, a support system built for it, or a harness and lifeline. Water also weakens the walls, so re-inspect.`,
        cite: '1926.651(h)(1)–(2)',
        narration: `Water in the bottom. Nobody works where water is standing or coming in unless you've taken real precautions: pumping with someone watching the pump, a support system built for wet conditions, or a harness and lifeline. Water weakens the walls too, so re-inspect.` },

      { type: 'video', media: 'vid_m4', caption: 'Hazards in and around an open trench.',
        watchFor: `Watch for the hazards that aren't the walls: spoil, equipment, water and air.`,
        narration: `Watch for the hazards that aren't the walls: spoil, equipment, water and air.`,
        sb: { visual: 'Embedded YouTube video with poster.', search: 'n/a (web video)', build: 'Rise Multimedia > Embed; Storyline Web Object.' } },

      { type: 'download', title: 'Trench toolbox talk', file: 'jobaids/trench-toolbox-talk.html', pdf: 'jobaids/pdf/trench-toolbox-talk.pdf',
        desc: 'Five minutes at the 6:30 huddle: in and out, the 2-ft edge, the bucket, water and air. With the numbers table.',
        sb: { build: 'Rise attachment / button linking to the PDF.' } },

      { type: 'callout', variant: 'monday', title: 'Monday',
        body: `At your next open trench, walk the whole length before anyone climbs in. Count the steps to each ladder, check the 2-ft line on both sides, and ask: what's in the air down there? Fix one thing before 9 a.m.`,
        narration: `Monday. At your next open trench, walk the whole length before anyone climbs in. Count the steps to each ladder, check the two-foot line on both sides, and ask what's in the air down there. Fix one thing before nine.` }
    ]}
  ],

  kc: { title: 'Knowledge check: reading the open trench', questions: [
    { id: 'm4-kc1', question: `A trench is 5 ft deep and 80 ft long. Where is egress required?`, options: [
      { text: 'Within 25 ft of lateral travel for everyone in the trench', correct: true, fb: 'Right: 4 ft or deeper, 25 ft max travel.' },
      { text: 'At each end only', correct: false, fb: 'Someone in the middle would be 40 ft from a ladder.' },
      { text: 'Not required under 6 ft', correct: false, fb: 'The trigger is 4 ft.' }],
      explain: 'Trenches 4 ft or more deep need a stairway, ladder, ramp or other safe egress so no one has more than 25 ft of lateral travel.', cite: '1926.651(c)(2)' },
    { id: 'm4-kc2', question: `How far from the edge must spoil, materials and equipment be kept (without retaining devices)?`, options: [
      { text: 'At least 2 ft', correct: true, fb: 'Right.' },
      { text: 'At least 1 ft', correct: false, fb: 'The minimum is 2 ft.' },
      { text: 'A distance equal to the trench depth', correct: false, fb: 'Good practice for heavy loads, but the rule is 2 ft or retaining devices.' }],
      explain: 'Keep materials and equipment at least 2 ft from the edge, use retaining devices, or both.', cite: '1926.651(j)(2)' },
    { id: 'm4-kc3', question: `Before anyone enters an 11-ft trench at a live sewer manhole, what's required?`, options: [
      { text: 'Test the atmosphere, because a hazardous atmosphere could reasonably be expected', correct: true, fb: 'Right.' },
      { text: 'Nothing: trenches are open to the air', correct: false, fb: 'Gases settle in the bottom.' },
      { text: 'Only a fan running at the top', correct: false, fb: 'Ventilation is a control. You still test first, and keep testing.' }],
      explain: 'Where oxygen deficiency or a hazardous atmosphere could reasonably be expected, test before entry into excavations over 4 ft.', cite: '1926.651(g)(1)(i)' },
    { id: 'm4-kc4', question: `A dump truck needs to back to the trench edge and the driver can't see the edge. What's required?`, options: [
      { text: 'A warning system: barricades, hand or mechanical signals, or stop logs', correct: true, fb: 'Right.' },
      { text: 'A backup alarm is enough', correct: false, fb: 'An alarm warns people behind the truck. It doesn\'t show the driver the edge.' },
      { text: 'Nothing if the trench is empty', correct: false, fb: 'The edge can still fail under the wheel.' }],
      explain: 'When mobile equipment approaches the edge and the operator lacks a clear view of it, use a warning system.', cite: '1926.651(f)' }
  ]}
});
