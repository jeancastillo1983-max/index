/* ==========================================================================
   Module 2 — Know your machine: groups, types and the rules (30 min)
   Voice: Tasha (lead hand, site MEWP supervisor), first person, peer to peer.
   Owen (rental tech) delivers two machines on Monday: a slab scissor for Vic's
   atrium crew and a telescopic boom for Nina's curtain wall.
   ========================================================================== */
COURSE.addModule({
  id: 'm2', num: 2, title: 'Know your machine: groups, types and the rules', minutes: 30,
  build: 'Rise + Storyline',
  tagline: 'Same yellow paint. Different machine, different rule book.',
  hero: 'img_m2_hero',
  objectives: [
    'Classify a MEWP by ANSI/SAIA A92.20 group (A or B) and type (1, 2 or 3).',
    'Name the main parts and safety devices on a boom lift and a scissor lift.',
    'Identify which federal rules apply: boom lifts under 1926.453; scissor lifts as mobile scaffolds under 1926.451, 1926.452(w) and 1926.454; training under 1926.21(b)(2).'
  ],
  citations: ['29 CFR 1926.453(a)(1)', '29 CFR 1926.453(a)(2)', '29 CFR 1926.453(b)(2)', '29 CFR 1926.451(g)', '29 CFR 1926.452(w)', '29 CFR 1926.454',
              '29 CFR 1926.21(b)(2)', 'OSHA letters of interpretation, Feb 23 and Aug 1, 2000 (scissor lifts)', 'OSHA Hazard Alert 3842 (scissor lifts)',
              'ANSI/SAIA A92.20', 'ANSI/SAIA A92.22', 'ANSI/SAIA A92.24'],

  lessons: [
    /* ------------------------------------------------------------------ */
    { id: 'm2-l1', title: 'Decide first: two machines, two rule books', minutes: 8, blocks: [
      { type: 'hero', kicker: 'Module 2 · Know your machine', title: 'Same paint, different rules',
        text: `Monday, 6:40 a.m. Owen's truck backs two machines onto the north lot. They look like cousins. The rules treat them like strangers.`,
        media: 'img_m2_hero',
        narration: `Module two. Monday, six-forty. Owen's rental truck backs two machines onto the north lot. A scissor lift for Vic's crew in the atrium, and a sixty-foot telescopic boom for Nina's glaziers. They look like cousins. The rules treat them like strangers.`,
        sb: { visual: 'Banner photo: boom lift and scissor lift on a jobsite.', search: 'boom lift scissor lift construction site', build: 'Rise: Banner block with image overlay.' } },

      { type: 'quote', speaker: 'owen', mood: 'calm',
        text: `Twenty-six-foot slab scissor for the atrium, sixty-foot stick boom for the glass. Sign here, and I'll walk your operators through both before anybody goes up.`,
        narration: `Twenty-six-foot slab scissor for the atrium, sixty-foot stick boom for the glass. Sign here, and I'll walk your operators through both before anybody goes up.` },

      { type: 'mcq', id: 'm2-decide-rules',
        question: `Before you sign: which statement about these two machines is right under federal OSHA?`,
        options: [
          { text: `Both are "aerial lifts" under 1926.453, so everyone on either one ties off to the platform.`, correct: false,
            fb: `That's the common belief. OSHA says scissor lifts aren't covered by 1926.453. They're treated as mobile scaffolds.` },
          { text: `The boom falls under the aerial lift rule, 1926.453. The scissor is treated as a mobile scaffold: guardrails are its fall protection.`, correct: true,
            fb: `Right. Boom: <cite>1926.453</cite>, harness and lanyard to the platform. Scissor: scaffold rules, <cite>1926.451(g)</cite> and <cite>1926.452(w)</cite>.` },
          { text: `Neither is covered by OSHA. Only the ANSI A92 standards apply to MEWPs.`, correct: false,
            fb: `OSHA covers both. ANSI A92 adds the design, safe-use and training detail, and OSHA can point to it.` }
        ],
        explain: `Booms are aerial lifts. Scissors are mobile scaffolds. Different fall protection, different training references.`,
        cite: '1926.453(a)(1); OSHA letters of interpretation, Feb 23 and Aug 1, 2000',
        narration: `Before you sign, make the call. Which statement about these two machines is right under federal OSHA?`,
        sb: { visual: 'Photo pair: scissor lift and telescopic boom side by side on the north lot.', search: 'scissor lift and boom lift side by side', build: 'Storyline: pick-one with per-option feedback layers. Variable M2_Decide (text) for the M9 debrief.' } },

      { type: 'dialogue', title: 'Owen, Vic and the scissor',
        lines: [
          { speaker: 'vic', text: `Do my guys tie off in the scissor, or not? Last job said yes, the job before said no.` },
          { speaker: 'owen', text: `This one has guardrails all the way around and a self-closing gate. Those are the fall protection. Keep the gate shut and stay on the deck.` },
          { speaker: 'tasha', text: `And if a company rule or the manufacturer says clip in, we clip to the anchor the manufacturer put there. Never to the rail.` },
          { speaker: 'owen', text: `The boom's different. Harness on, lanyard to the platform anchor, every time.` }
        ],
        narration: `Do my guys tie off in the scissor, or not? Last job said yes, the job before said no. This one has guardrails all the way around and a self-closing gate. Those are the fall protection. Keep the gate shut and stay on the deck. And if a company rule or the manufacturer says clip in, we clip to the anchor the manufacturer put there. Never to the rail. The boom's different. Harness on, lanyard to the platform anchor, every time.`,
        sb: { visual: 'Dialogue: Vic, Owen and Tasha avatars beside the scissor lift.', search: 'construction workers talking scissor lift', build: 'Storyline dialogue slide, click-to-advance; Rise: Scenario block (conversation).' } },

      { type: 'callout', variant: 'receipt', title: 'The receipt', cite: 'OSHA letter of interpretation, Aug 1, 2000; 1926.451(g)(1); 1926.453(b)(2)(v)',
        body: `OSHA: no tie-off is required in a scissor lift with properly maintained guardrails. Scaffold fall protection kicks in above 10 feet. In a boom lift, you're tied to the boom or basket.`,
        narration: `OSHA's position: no tie-off is required in a scissor lift with properly maintained guardrails. Scaffold fall protection kicks in above ten feet. In a boom lift, you're tied to the boom or the basket. Different machines, different rules.` },

      { type: 'match', id: 'm2-match-boom', title: 'Name the parts: boom lift',
        src: 'assets/art/m2-boom-diagram.svg',
        alt: 'Articulating boom lift: orange chassis on four rough-terrain tires, turntable with counterweight and a ground control box, lower boom, riser, upper boom, jib, and a platform with a worker in a harness clipped to the floor anchor, and a platform control box on the front rail.',
        targets: [
          { id: 't-platform', x: 86.3, y: 44 }, { id: 't-pcontrols', x: 90.4, y: 31.9 }, { id: 't-anchor', x: 80.1, y: 36.3 },
          { id: 't-jib', x: 77.5, y: 23.6 }, { id: 't-boom', x: 59.6, y: 24 }, { id: 't-turntable', x: 27.5, y: 60 },
          { id: 't-gcontrols', x: 41.7, y: 61.9 }, { id: 't-chassis', x: 15.8, y: 72.1 }, { id: 't-tires', x: 48.75, y: 80 }
        ],
        tags: [
          { text: 'Platform', target: 't-platform', fb: `The platform, or basket. Its rated load is on the decal right there. People, tools and materials all count.` },
          { text: 'Platform controls', target: 't-pcontrols', fb: `Platform controls, with the emergency stop. Tested before every shift. <cite>1926.453(b)(2)(i)</cite>` },
          { text: 'Lanyard anchor', target: 't-anchor', fb: `The manufacturer's anchor on the platform. Your lanyard goes here, never to the building. <cite>1926.453(b)(2)(iii), (v)</cite>` },
          { text: 'Jib', target: 't-jib', fb: `The jib: a short boom at the tip that fine-tunes the platform position. Not every boom has one.` },
          { text: 'Boom', target: 't-boom', fb: `The boom. Telescopic booms extend straight out; articulating booms fold at a knuckle like this one.` },
          { text: 'Turntable', target: 't-turntable', fb: `The turntable rotates the boom and carries the counterweight. Watch the tail swing: it crushes people at ground level.` },
          { text: 'Ground controls', target: 't-gcontrols', fb: `Ground controls. They must be able to override the platform controls: that's how we get someone down. <cite>1926.453(b)(2)(ix)</cite>` },
          { text: 'Chassis', target: 't-chassis', fb: `The chassis: drive, steering, and on many booms, the tilt sensor and tie-down points.` },
          { text: 'Tires', target: 't-tires', fb: `Tires. Many booms use foam-filled tires as part of their stability. Chunks, cuts or the wrong replacement tire take a machine out of service.` }
        ],
        narration: `Owen hands you the keys to the boom. Before anyone goes up, name the parts. Tap a tag, then tap the spot it belongs on.`,
        sb: { visual: 'Diagram assets/art/m2-boom-diagram.svg (1200×700) with 9 numbered drop targets.', search: 'boom lift diagram parts', build: 'Storyline: drag-and-drop, 9 drag items to 9 drop targets (snap). Correct state per target; feedback layer per drop. Rise alternative: Labeled graphic with 9 markers.' } },

      { type: 'callout', variant: 'field-check', title: 'Field check', input: true,
        body: `On the lift you ran last: where were the ground controls, and where was the emergency lowering? If you have to think about it, that's your answer.`,
        narration: `On the lift you ran last: where were the ground controls, and where was the emergency lowering? If you have to think about it, that's your answer.` },

      { type: 'testout', id: 'm2-testout-types', title: 'You probably already know this',
        text: `Next lesson covers ANSI groups and types. Get all three right and you can skip it.`,
        skips: ['m2-l2'],
        questions: [
          { question: `A MEWP whose platform can be positioned outside the tipping lines (like a boom lift) is…`, options: [
            { text: 'Group A', correct: false, fb: 'Group A keeps the platform center inside the tipping lines: scissors and vertical masts.' },
            { text: 'Group B', correct: true, fb: 'Right. Group B can reach out past the tipping lines: booms.' },
            { text: 'Type 3', correct: false, fb: 'Type is about travel, not reach.' }] },
          { question: `A machine you can drive while elevated, using the controls on the platform, is…`, options: [
            { text: 'Type 1', correct: false, fb: 'Type 1 travels only stowed.' },
            { text: 'Type 2', correct: false, fb: 'Type 2 travels elevated, but controlled from the chassis.' },
            { text: 'Type 3', correct: true, fb: 'Right. Type 3: elevated travel, controlled from the platform.' }] },
          { question: `A push-around vertical mast lift is classified as…`, options: [
            { text: '1A', correct: true, fb: 'Right. Platform stays inside the tipping lines, and it moves only when stowed.' },
            { text: '3A', correct: false, fb: 'It can\'t drive itself while elevated. It\'s pushed, stowed.' },
            { text: '1B', correct: false, fb: 'Its platform never reaches outside the tipping lines, so it\'s Group A.' }] }
        ],
        narration: `Next lesson covers ANSI groups and types. If you already know them cold, get all three right and you can skip it.`,
        sb: { visual: 'Three quick questions on one slide, then pass/fail layer.', search: 'n/a', build: 'Storyline: 3 pick-one questions; if all correct set M2_L2_Skip = true and mark m2-l2 complete. Rise: Knowledge check with conditional continue.' } }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm2-l2', title: 'Group A or B, Type 1, 2 or 3', minutes: 12, blocks: [
      { type: 'text', heading: 'Two letters and a number',
        body: [`Since June 1, 2020, new lifts are built to ANSI/SAIA A92.20 and called <b>MEWPs</b>: mobile elevating work platforms.`,
               `Every MEWP has a <b>group</b> (where the platform can go) and a <b>type</b> (how it travels). Together they tell you what the machine can do to you.`],
        narration: `Since June first, twenty twenty, new lifts are built to the A92 point twenty design standard and called MEWPs: mobile elevating work platforms. Every MEWP has a group, which is where the platform can go, and a type, which is how it travels. Put them together and they tell you what the machine can do to you.` },

      { type: 'tabs',
        items: [
          { title: 'Group A', body: [`The center of the platform always stays <b>inside the tipping lines</b>: straight up over the wheels.`, `Scissor lifts and vertical masts. Tip-over risk comes from slopes, holes, curbs, wind and overload.`] },
          { title: 'Group B', body: [`The platform can reach <b>outside the tipping lines</b>.`, `Boom lifts: telescopic, articulating, trailer- and truck-mounted. Reach adds leverage, so capacity charts and the ground under the wheels matter even more.`] }
        ],
        narration: `Group A: the center of the platform always stays inside the tipping lines, straight up over the wheels. Scissors and vertical masts. Group B: the platform can reach outside the tipping lines. Booms. Reach adds leverage, so the capacity chart and the ground under the wheels matter even more.`,
        sb: { visual: 'Two tabs, each with an illustration: scissor (platform over chassis) and boom (platform reaching past the wheels) with dashed tipping lines.', search: 'scissor lift; telescopic boom lift', build: 'Rise: Tabs block, 2 tabs with images.' } },

      { type: 'table', title: 'Types: how it travels',
        headers: ['Type', 'Travel', 'Controlled from', 'Example'],
        rows: [
          ['1', 'Only in the stowed position', '—', 'Push-around mast, trailer-mounted boom'],
          ['2', 'While elevated', 'The chassis', 'Truck-mounted unit driven from the cab'],
          ['3', 'While elevated', 'The platform', 'Self-propelled scissor or boom']
        ],
        note: `Most self-propelled scissors on our sites are 3A. Most self-propelled booms are 3B. The decal on the machine tells you for sure.`,
        narration: `Type is how it travels. Type one moves only stowed. Type two drives while elevated, controlled from the chassis. Type three drives while elevated, controlled from the platform. Most self-propelled scissors on our sites are three A. Most self-propelled booms are three B. The decal tells you for sure.`,
        sb: { visual: 'Three-row table with small icons for each type.', search: 'n/a', build: 'Rise: Table block.' } },

      { type: 'sort', id: 'm2-sort-classify', title: 'Classify the fleet',
        prompt: `Owen's yard has one of everything. Put each machine in its ANSI group and type.`,
        buckets: [
          { id: '1A', label: '1A', hint: 'Inside tipping lines · travels stowed only' },
          { id: '3A', label: '3A', hint: 'Inside tipping lines · drives elevated from the platform' },
          { id: '1B', label: '1B', hint: 'Reaches out · travels stowed only' },
          { id: '2B', label: '2B', hint: 'Reaches out · drives elevated from the chassis' },
          { id: '3B', label: '3B', hint: 'Reaches out · drives elevated from the platform' }
        ],
        items: [
          { text: 'Electric slab scissor, 26 ft, drives elevated from the platform', art: 'assets/art/mewp-scissor-slab.svg', bucket: '3A',
            fb: `3A. Platform stays over the wheels; you drive it from the deck. <cite>ANSI/SAIA A92.20</cite>` },
          { text: 'Rough-terrain scissor with outriggers, drives elevated from the platform', art: 'assets/art/mewp-scissor-rt.svg', bucket: '3A',
            fb: `3A. Bigger tires and outriggers don't change the group: the platform still never leaves the tipping lines. <cite>ANSI/SAIA A92.20</cite>` },
          { text: 'Push-around vertical mast, one person', art: 'assets/art/mewp-mast-push.svg', bucket: '1A',
            fb: `1A. You push it stowed; it never drives elevated. <cite>ANSI/SAIA A92.20</cite>` },
          { text: 'Self-propelled vertical mast, drives elevated from the platform', art: 'assets/art/mewp-mast-sp.svg', bucket: '3A',
            fb: `3A. Same group as a scissor, same type as one too. <cite>ANSI/SAIA A92.20</cite>` },
          { text: '60-ft telescopic boom, drives from the platform', art: 'assets/art/mewp-boom-tele.svg', bucket: '3B',
            fb: `3B. The platform reaches past the wheels, and you drive from the basket. <cite>ANSI/SAIA A92.20</cite>` },
          { text: '45-ft articulating boom, drives from the platform', art: 'assets/art/mewp-boom-artic.svg', bucket: '3B',
            fb: `3B. Up-and-over reach, platform controls for travel. <cite>ANSI/SAIA A92.20</cite>` },
          { text: 'Trailer-mounted boom set on outriggers', art: 'assets/art/mewp-boom-trailer.svg', bucket: '1B',
            fb: `1B. Reaches out, but it only moves stowed, towed behind a truck. <cite>ANSI/SAIA A92.20</cite>` },
          { text: 'Truck-mounted boom that travels only with the boom cradled', art: 'assets/art/mewp-boom-truck.svg', bucket: '1B',
            fb: `1B. Boom stowed for travel, outriggers down to work. <cite>ANSI/SAIA A92.20</cite>; <cite>1926.453(b)(2)(xii)</cite>` },
          { text: 'Truck-mounted unit built to creep along while raised, driven from the cab', art: 'assets/art/mewp-boom-truck.svg', bucket: '2B',
            fb: `2B. Rare on our sites: elevated travel, but controlled from the chassis. Only when the manufacturer designed it for that. <cite>ANSI/SAIA A92.20</cite>; <cite>1926.453(b)(2)(viii)</cite>` }
        ],
        narration: `Owen's yard has one of everything. Put each machine in its ANSI group and type. Think two questions: can the platform reach past the wheels, and how does it travel?`,
        sb: { visual: 'Nine machine cards with flat illustrations (assets/art/mewp-*.svg), five buckets labeled 1A, 3A, 1B, 2B, 3B.', search: 'scissor lift; vertical mast lift; telescopic boom; articulating boom; trailer boom lift; bucket truck',
              build: 'Storyline: drag-and-drop, 9 drag items, 5 drop targets; feedback layer per item; submit when all placed. Variable M2_SortScore (number). Rise alternative: Sorting activity block.' } },

      { type: 'cards', title: 'Myth or field truth?', mode: 'myth',
        cards: [
          { front: `"Scissor lifts can't tip. The platform's right over the wheels."`, verdict: 'myth',
            back: `Group A keeps the platform over the wheels, but scissors still tip: driving elevated into a pothole or off a slab edge, on a slope, in wind, or overloaded.`, cite: 'OSHA Hazard Alert 3842' },
          { front: `"The new A92 standards pulled all the old lifts off the road."`, verdict: 'myth',
            back: `A92.20 applies to machines built after it took effect. Older machines built to earlier standards stay in service if they're maintained and inspected.`, cite: 'ANSI/SAIA A92.20' },
          { front: `"An indoor-only scissor is fine outside on a calm day."`, verdict: 'myth',
            back: `An "indoor only" label means a rated wind speed of zero. Outdoors, any breeze is over its rating. Use an outdoor-rated unit.`, cite: 'ANSI/SAIA A92.20; manufacturer rating' },
          { front: `"Most new MEWPs sense platform load and stop lifting when overloaded."`, verdict: 'truth',
            back: `Load sensing is required on most new MEWPs: overload sounds an alarm and stops normal lifting. It's a backstop, not a scale. Still add it up.`, cite: 'ANSI/SAIA A92.20' }
        ],
        narration: `Myth or field truth? Flip each card after you decide.`,
        sb: { visual: 'Four flip cards with MYTH or TRUTH stamp on the back.', search: 'n/a', build: 'Rise: Flashcard grid (4). Storyline: 4 click-to-flip cards with states.' } },

      { type: 'callout', variant: 'note', title: 'What newer machines add',
        body: `On MEWPs built to A92.20: load sensing on most, a tilt alarm that stops travel in the unsafe direction, an outdoor wind rating (usually 28 mph) or "indoor only," and taller guardrails. Learn what yours has before you need it.`,
        cite: 'ANSI/SAIA A92.20',
        narration: `On machines built to the newer design standard, you'll find load sensing on most of them, a tilt alarm that stops travel in the unsafe direction, an outdoor wind rating, usually twenty-eight miles an hour, or an indoor-only label, and taller guardrails. Learn what yours has before you need it.` }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm2-l3', title: 'Which OSHA rule applies', minutes: 10, blocks: [
      { type: 'match', id: 'm2-match-scissor', title: 'Name the parts: scissor lift',
        src: 'assets/art/m2-scissor-diagram.svg',
        alt: 'Electric scissor lift: chassis with solid tires, deployed pothole protection bars, a ground control box with a red knob, a tilt alarm beacon, a yellow scissor stack, a deck with guardrails, an orange entry gate, a platform control box on the rail and an extension deck slid out to the right.',
        targets: [
          { id: 's-rails', x: 35, y: 12.9 }, { id: 's-gate', x: 25, y: 21.4 }, { id: 's-pcontrols', x: 60.8, y: 14.6 },
          { id: 's-ext', x: 81.25, y: 31.4 }, { id: 's-stack', x: 39.2, y: 57.1 }, { id: 's-pothole', x: 58.3, y: 80 },
          { id: 's-ground', x: 48.3, y: 73.6 }, { id: 's-tilt', x: 67.75, y: 65 }
        ],
        tags: [
          { text: 'Guardrails', target: 's-rails', fb: `The guardrails are the scissor's fall protection. Pinned, complete, and you stay inside them. <cite>1926.451(g)(1)</cite>` },
          { text: 'Entry gate', target: 's-gate', fb: `Entry gate: it must close and latch. A gate tied open is a missing rail.` },
          { text: 'Platform controls', target: 's-pcontrols', fb: `Platform controls with the emergency stop. Secure the box on the rail: a dangling box gets bumped.` },
          { text: 'Extension deck', target: 's-ext', fb: `Extension deck: it has its own, smaller load limit on the decal. Lock pin in before anyone steps out on it.` },
          { text: 'Scissor stack', target: 's-stack', fb: `The scissor stack. Never reach into it, and keep people clear on the ground when it comes down.` },
          { text: 'Pothole protection', target: 's-pothole', fb: `Pothole bars drop when you raise. If they don't deploy, the lift won't drive elevated. Bent bars mean out of service.` },
          { text: 'Ground controls & emergency lowering', target: 's-ground', fb: `Ground controls and emergency lowering. Somebody on the ground needs to know where these are before anyone goes up.` },
          { text: 'Tilt alarm', target: 's-tilt', fb: `The tilt alarm sounds when the chassis is past its slope limit. Lower down. Don't silence it and keep working.` }
        ],
        narration: `Now the scissor. Vic's crew will be living on this deck for three weeks. Name the parts.`,
        sb: { visual: 'Diagram assets/art/m2-scissor-diagram.svg (1200×700) with 8 numbered drop targets.', search: 'scissor lift diagram parts', build: 'Storyline: drag-and-drop, 8 items / 8 targets, feedback layer per drop. Rise alternative: Labeled graphic, 8 markers.' } },

      { type: 'table', title: 'The rule map',
        headers: ['Machine or topic', 'Federal rule', 'ANSI/SAIA detail'],
        rows: [
          ['Boom lifts (extensible, articulating), vertical towers on vehicles', '<cite>1926.453</cite> aerial lifts', 'A92.20 design · A92.22 safe use'],
          ['Scissor lifts', 'Mobile scaffold: <cite>1926.451(g)</cite> guardrails, <cite>1926.452(w)</cite> moving, <cite>1926.454</cite> training', 'A92.20 · A92.22'],
          ['Training for everyone', '<cite>1926.21(b)(2)</cite> recognize and avoid hazards', 'A92.24: operators, occupants, supervisors, familiarization'],
          ['Modified machines', '<cite>1926.453(a)(2)</cite> written certification by the manufacturer or equivalent entity', '—']
        ],
        note: `When OSHA is short on detail, the ANSI standards fill it in. On our jobs we follow both.`,
        narration: `Here's the rule map. Booms fall under the aerial lift rule. Scissors fall under the scaffold rules: guardrails, moving the scaffold, and scaffold training. Everybody falls under the general training rule. And nobody modifies a lift without written certification. When OSHA is short on detail, the ANSI standards fill it in. On our jobs we follow both.`,
        sb: { visual: 'Three-column table, citations as chips.', search: 'n/a', build: 'Rise: Table block.' } },

      { type: 'dialogue', title: 'Ray has an idea',
        lines: [
          { speaker: 'ray', text: `Nina needs another two feet of reach. Weld a bracket on that basket and hang the glass off it.` },
          { speaker: 'owen', text: `Not on my machine. Any change the manufacturer didn't design for needs their written OK, or an equivalent like a testing lab.` },
          { speaker: 'tasha', text: `So we reposition the boom, or Owen brings a machine with the reach. What else do we need for that?` },
          { speaker: 'owen', text: `Ten minutes and a new familiarization. That's cheaper than a basket that folds.` }
        ],
        narration: `Nina needs another two feet of reach. Weld a bracket on that basket and hang the glass off it. Not on my machine. Any change the manufacturer didn't design for needs their written OK, or an equivalent like a testing lab. So we reposition the boom, or Owen brings a machine with the reach. What else do we need for that? Ten minutes and a new familiarization. That's cheaper than a basket that folds.`,
        sb: { visual: 'Dialogue: Ray, Owen, Tasha at the boom lift.', search: 'construction foreman rental technician', build: 'Storyline dialogue slide, click-to-advance.' } },

      { type: 'callout', variant: 'receipt', title: 'The receipt', cite: '1926.453(a)(2)',
        body: `A lift can be field-modified for uses the manufacturer didn't intend only with written certification from the manufacturer or an equivalent entity, such as a nationally recognized testing lab.`,
        narration: `A lift can be field-modified for uses the manufacturer didn't intend only with written certification from the manufacturer or an equivalent entity, such as a nationally recognized testing lab.` },

      { type: 'mcq', id: 'm2-mcq-training',
        question: `Dee has run a slab scissor at her last job. Today she's assigned the 60-ft boom she's never touched. What does she need first?`,
        options: [
          { text: `Nothing. A lift is a lift.`, correct: false, fb: `Different group, different controls, different hazards. That's exactly when training and familiarization matter.` },
          { text: `Training on boom lifts (Group B) if she doesn't have it, then familiarization on this make and model before she runs it.`, correct: true,
            fb: `Right. Training covers the group and type. Familiarization covers this machine: manuals, controls, safety devices, emergency lowering. <cite>ANSI/SAIA A92.24</cite>; <cite>1926.453(b)(2)(ii)</cite>` },
          { text: `Just read the operator's manual on her break.`, correct: false, fb: `The manual is part of familiarization, not all of it. She also needs boom training and a practical evaluation.` }
        ],
        explain: `Authorized operators only: trained for the type, evaluated, and familiarized with the specific model.`,
        cite: '1926.453(b)(2)(ii); 1926.21(b)(2); ANSI/SAIA A92.24',
        narration: `Dee has run a slab scissor at her last job. Today she's assigned the sixty-foot boom she's never touched. What does she need first?`,
        sb: { visual: 'Dee avatar next to the boom lift.', search: 'apprentice construction boom lift', build: 'Storyline pick-one with feedback layers.' } },

      { type: 'video', media: 'vid_m2', caption: 'MEWP groups and types',
        watchFor: `Watch for how the group and type show up on the machine's decals, and what changed for operators under the A92 standards.`,
        narration: `Short one. Watch for how the group and type show up on the machine's decals, and what changed for operators under the newer standards.`,
        sb: { visual: 'Embedded YouTube video (see media.js vid_m2).', search: 'MEWP groups types ANSI A92', build: 'Rise: Multimedia › Embed. Storyline: Web object or video link.' } },

      { type: 'checklist', id: 'm2-check-quickid', title: 'Monday: MEWP quick ID',
        items: [
          'Read the decal: group (A or B) and type (1, 2 or 3)',
          'Find the rated load, and the extension-deck load if it has one',
          'Find the rated wind speed, or "indoor only"',
          'Find the ground controls and the emergency lowering',
          'Find the lanyard anchor (booms) or confirm the gate latches (scissors)',
          'Confirm the manuals are in the box on the platform'
        ],
        narration: `Monday, before you climb on anything: read the group and type off the decal, the rated load, the wind rating. Find the ground controls, the emergency lowering, the anchor or the gate, and make sure the manuals are in the box.`,
        sb: { visual: 'Tick-list card styled like a decal.', search: 'n/a', build: 'Rise: Checklist (Text block with checkboxes) or Storyline checkbox list.' } },

      { type: 'callout', variant: 'monday', title: 'Usable Monday',
        body: `Walk up to the lift you'll run this week and do the quick ID out loud with your crew. Two minutes. If you can't find one item, ask before you go up.`,
        narration: `Walk up to the lift you'll run this week and do the quick ID out loud with your crew. Two minutes. If you can't find one item, ask before you go up.` }
    ] }
  ],

  kc: { title: 'Knowledge check', questions: [
    { id: 'm2-kc1', question: 'Under federal OSHA, scissor lifts are treated as…', options: [
      { text: 'Aerial lifts under 1926.453', correct: false, fb: 'OSHA says 1926.453 does not cover scissor lifts.' },
      { text: 'Mobile scaffolds under 1926.451 and 1926.452(w)', correct: true, fb: 'Right. Guardrails are the fall protection.' },
      { text: 'Powered industrial trucks', correct: false, fb: 'That\'s forklifts.' }],
      explain: 'OSHA interprets scissor lifts as mobile scaffolds.', cite: 'OSHA letters, Feb 23 and Aug 1, 2000; 1926.452(w)' },
    { id: 'm2-kc2', question: 'A telescopic boom that you drive from the basket is classified as…', options: [
      { text: '3A', correct: false, fb: 'The platform reaches past the tipping lines, so it\'s Group B.' },
      { text: '1B', correct: false, fb: 'It drives elevated from the platform, so Type 3.' },
      { text: '3B', correct: true, fb: 'Right.' }],
      explain: 'Group B reaches out; Type 3 travels elevated, controlled from the platform.', cite: 'ANSI/SAIA A92.20' },
    { id: 'm2-kc3', question: 'Ray wants to weld a bracket on the boom basket to hang glass. What\'s required?', options: [
      { text: 'Nothing, if a welder does it', correct: false, fb: 'A field modification needs written certification.' },
      { text: 'Written certification from the manufacturer or an equivalent entity', correct: true, fb: 'Right.' },
      { text: 'The superintendent\'s approval', correct: false, fb: 'Marco can\'t certify a lift modification.' }],
      explain: 'Field modifications need written certification from the manufacturer or an equivalent entity (e.g. an NRTL).', cite: '1926.453(a)(2)' },
    { id: 'm2-kc4', question: 'A scissor lift is labeled "INDOOR ONLY." What wind can it be used in?', options: [
      { text: 'Up to 28 mph', correct: false, fb: '28 mph is a typical outdoor rating, not indoor-only.' },
      { text: 'Up to 12 mph', correct: false, fb: 'Indoor-only means a rated wind speed of zero.' },
      { text: 'None: it\'s rated for zero wind', correct: true, fb: 'Right. Keep it inside.' }],
      explain: 'Indoor-only MEWPs carry a 0 m/s wind rating.', cite: 'ANSI/SAIA A92.20' }
  ] }
});
