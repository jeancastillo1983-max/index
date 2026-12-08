/* ==========================================================================
   Module 3 — Approve the setup, or send it back (20 min · Storyline)
   v2 (competent person level): the learner is the CP who walks the floor and
   approves, sends back or stops each ladder setup.
   Voice: Tasha (newly designated competent person), first person, peer to peer.
   Facts: docs/ladders-stairways/BUILD-SPEC.md §7 (1926.1053).
   ========================================================================== */
COURSE.addModule({
  id: 'm3', num: 3, title: 'Approve the setup, or send it back', minutes: 20,
  build: 'Storyline',
  tagline: 'Every ladder on the floor is either approved, sent back, or stopped. You decide which.',
  hero: 'img_m3_hero',
  objectives: [
    'Verify a non-self-supporting ladder setup before approving it: 1:4 angle, rails 3 ft above the landing or top secured with a grab device, level and stable footing, secured, clear top and bottom.',
    'Decide whether a setup is approved, sent back for correction, or stopped now, including stepladder misuse, ladders in doorways and conductive ladders near exposed energized parts.',
    'Confirm that a fixed ladder with a climb of 24 ft or more has a ladder safety device, SRLs with rest platforms, or a cage or well with sections no longer than 50 ft.',
    'Correct unsafe climbing and setups on the spot, including a subcontractor\'s crew, and follow through with their foreman.'
  ],
  citations: ['1926.32(f)', '1926.1053(a)(8)', '1926.1053(a)(18)', '1926.1053(a)(19)', '1926.1053(a)(24)', '1926.1053(b)(1)', '1926.1053(b)(3)',
              '1926.1053(b)(4)', '1926.1053(b)(5)(i)', '1926.1053(b)(6)', '1926.1053(b)(8)', '1926.1053(b)(9)', '1926.1053(b)(11)',
              '1926.1053(b)(12)', '1926.1053(b)(13)', '1926.1053(b)(16)', '1926.1053(b)(20)–(22)'],
  jobAids: [{ title: 'Access-plan card', file: 'jobaids/access-plan-card.html', pdf: 'jobaids/pdf/access-plan-card.pdf',
              desc: 'Front: plan access for a work area. Back: the setup checks you make before you approve a ladder, with approve, send back or stop.' }],

  lessons: [
    /* ------------------------------------------------------------------ */
    { id: 'm3-l1', title: 'Decide first: your walk on Level 2', minutes: 6, blocks: [
      { type: 'hero', kicker: 'Module 3 · Approve the setup, or send it back', title: 'Your floor, your call',
        text: 'Every ladder on Level 2 went up without asking me. Now I walk it. Ninety seconds: tap every setup you would not approve.',
        media: 'img_m3_hero',
        narration: 'Module three. Every ladder on Level 2 went up without asking me. Now I walk it. You get ninety seconds. Tap every setup you would not approve.',
        sb: { visual: 'Full-bleed photo: stepladders and an extension ladder with labels showing.', search: 'construction stepladder extension ladder labels', build: 'Rise banner block.' } },

      { type: 'quote', speaker: 'tasha', mood: 'calm',
        text: '9:15. Nate\'s crew is hanging board, Rosa\'s pulling wire. Eight ladders in use. I\'m the competent person, so every one of them is my call.',
        narration: 'Nine fifteen. Nate\'s crew is hanging board, Rosa\'s pulling wire. Eight ladders in use. I\'m the competent person, so every one of them is my call.' },

      { type: 'hotspot', id: 'm3-hs-ladders', scene: 'ladders', title: 'Your walk: Level 2, 9:15 a.m.',
        intro: 'Tap every setup you would not approve. Two are done right: leave them alone. When you\'ve found six, or time runs out, rank the three you would deal with first.',
        timeLimit: 90, minFind: 6, rank: true,
        hazards: ['step-top-cap', 'step-folded-leaning', 'ext-short-landing', 'ladder-doorway', 'metal-near-panel', 'carry-load', 'base-unstable', 'broken-rung'],
        narration: 'Tap every setup you would not approve. Two are done right, so leave them alone. When you have found six, or time runs out, rank the three you would deal with first.',
        sb: { visual: 'Illustrated scene assets/art/scene-ladders.svg (1600×900). Regions from content/scenes.js \'ladders\'.', search: 'n/a (custom illustration)',
              build: 'Storyline: one slide, 8 hotspot shapes (opacity 0) + 2 decoys (ext-good, step-good). Variable HazFound. 90 s soft timer. Found state + why/fix/cite layer per hotspot. At HazFound ≥ 6 or timer end: Rank layer (drag top 3 into slots); compare to severity. Rank prompt: "Which three do you deal with first?"' } },

      { type: 'callout', variant: 'note', title: 'How I ranked them',
        body: 'Someone exposed right now comes first: the top cap, the aluminum ladder at the live panel, the broken rung. Then setups about to be climbed. A ladder nobody is on yet can wait two minutes. A person on a bad one can\'t.',
        narration: 'How I ranked them. Someone exposed right now comes first. The top cap, the aluminum ladder at the live panel, the broken rung. Then the setups that are about to be climbed. A ladder nobody is on yet can wait two minutes. A person on a bad one can\'t.' },

      { type: 'poll', id: 'm3-poll-verify',
        question: 'When you walk past a crew\'s extension ladder, how do you check the angle before you let it go?',
        options: [
          { label: 'I eyeball it', pct: 46 },
          { label: 'Arm or elbow test', pct: 31 },
          { label: 'Count rungs, check the base distance', pct: 12 },
          { label: 'I don\'t usually check', pct: 11 }
        ],
        note: 'Scripted peer results for this course. Eyeballing works until the floor gets tight and the base creeps in. Next lesson: the number you check against.',
        narration: 'Pick the one that\'s true. Nobody sees your answer but you.',
        sb: { visual: 'Four tap targets; bars animate in after choice.', build: 'Storyline freeform pick-one, no score; results layer with static bars 46/31/12/11.' } },

      { type: 'callout', variant: 'field-check', title: 'Field check', input: true,
        body: 'Which ladder setup on your job have you been letting go because it\'s "always been fine"? Write it down. You\'re the one who approves it now.',
        narration: 'Which ladder setup on your job have you been letting go because it has always been fine? Write it down. You are the one who approves it now.' },

      { type: 'continue', label: 'What you verify before you approve' }
    ]},

    /* ------------------------------------------------------------------ */
    { id: 'm3-l2', title: 'What you verify before you approve', minutes: 5, blocks: [
      { type: 'text', heading: 'The number you check against: 1:4',
        body: ['A leaning ladder goes at about 1:4. For every 4 ft of <b>working length</b>, the foot sits 1 ft out from the top support. About 75 degrees. <cite>1926.1053(b)(5)(i)</cite>',
               'Working length runs along the rails, from the foot to where the top rests. Divide it by 4 and look at the base.'],
        narration: 'The number you check against is one to four. For every four feet of working length, the foot sits one foot out from the top support. About seventy-five degrees. Working length runs along the rails, from the foot to where the top rests. Divide by four, and look at the base.' },

      { type: 'match', id: 'm3-match-setup', title: 'Before you approve the mezzanine ladder',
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
          { text: '1 ft out for every 4 ft up', target: 't-ratio', fb: 'Check the base: about one quarter of the working length out. 1926.1053(b)(5)(i).' },
          { text: 'Working length: foot to top support', target: 't-length', fb: 'Measured along the rails to where the top rests. That\'s the number you divide by 4.' },
          { text: '≥ 3 ft above the landing', target: 't-ext', fb: 'Rails at least 3 ft past the landing, so the climber has a handhold stepping on and off. 1926.1053(b)(1).' },
          { text: 'Tied at the top / grab device', target: 't-tie', fb: 'Secured so it can\'t slide. If the rails can\'t reach 3 ft above, the top is secured to a rigid support and a grab device is added. 1926.1053(b)(1).' },
          { text: 'Level, firm, slip-resistant feet', target: 't-foot', fb: 'Stable, level footing, or secured against displacement. 1926.1053(b)(6)–(7).' },
          { text: 'Clear area top and bottom', target: 't-clear', fb: 'No cords, offcuts or buckets at the base or the top. 1926.1053(b)(9).' }
        ],
        narration: 'Six things you verify before you approve this ladder. Drag each one onto the part of the setup it belongs to.',
        sb: { visual: 'assets/art/m3-ladder-setup.svg, flat style; six invisible drop targets.', search: 'extension ladder setup angle diagram', build: 'Storyline drag-and-drop: 6 drag tags, 6 drop targets at listed % positions, snap to center, one item per target, Submit; per-tag feedback layer with citation. Title: "Before you approve".' } },

      { type: 'mcq', id: 'm3-base-16',
        question: 'Nate\'s guy set the mezzanine ladder. Working length to the top support is 16 ft. The foot is 4 ft out. Your call?',
        options: [
          { text: 'Send it back: too steep', correct: false, fb: '16 ÷ 4 = 4. The base is right where it should be.' },
          { text: 'Approve the angle: 16 ÷ 4 = 4 ft', correct: true, fb: 'Right. The angle checks out. Now check the top, the tie and the footing.' },
          { text: 'Send it back: too flat', correct: false, fb: '4 ft out on 16 ft of working length is the 1:4 the rule asks for.' }],
        explain: 'Base distance = working length ÷ 4.', cite: '1926.1053(b)(5)(i)',
        narration: 'Sixteen feet of working length, foot four feet out. Your call?' },

      { type: 'mcq', id: 'm3-base-20',
        question: 'Rosa\'s ladder to a beam clamp has 20 ft of working length. The foot is 8 ft out. What do you tell her?',
        options: [
          { text: 'Approve it: flatter is more stable', correct: false, fb: 'Too flat lets the base kick out. 20 ÷ 4 = 5.' },
          { text: 'Reset it: the foot goes about 5 ft out', correct: true, fb: 'Right. 20 ÷ 4 = 5 ft. Move it before she climbs.' },
          { text: 'Approve it if someone foots it', correct: false, fb: 'Footing doesn\'t fix the angle. Reset it to 5 ft.' }],
        explain: 'Base distance = working length ÷ 4.', cite: '1926.1053(b)(5)(i)',
        narration: 'Twenty feet of working length. The foot is eight feet out. What do you tell her?' },

      { type: 'mcq', id: 'm3-ext-length',
        question: 'The mezzanine is 12 ft up. Dee set an extension ladder whose rails stop right at the landing edge, angle correct. Approve?',
        options: [
          { text: 'Approve: it reaches the landing', correct: false, fb: 'Reaching isn\'t enough. Stepping off a ladder that ends at the edge is how people fall.' },
          { text: 'Send it back: rails 3 ft above the landing, or the top secured to a rigid support with a grab device', correct: true, fb: 'Right. A longer ladder, or a secured top and a grabrail.' },
          { text: 'Approve if she only uses it once', correct: false, fb: 'Once is all it takes. The rule has no once.' }],
        explain: 'Portable ladders used to reach an upper landing: rails at least 3 ft above the landing, or the top secured to a rigid support with a grasping device.', cite: '1926.1053(b)(1)',
        narration: 'The rails stop right at the landing edge. Approve?' },

      { type: 'process', title: 'Five checks before you approve',
        steps: [
          { title: '1 · The ladder', body: 'Right type, tall enough, duty rating covers the climber plus tools and material. Fiberglass if anything energized is near. No visible defects. <cite>1926.1053(b)(3), (b)(12)</cite>' },
          { title: '2 · The base', body: 'Level, firm footing, slip-resistant feet or secured. Nothing piled under it. <cite>1926.1053(b)(6)</cite>' },
          { title: '3 · The angle', body: 'Foot out ¼ of the working length. The arm test is a quick habit for checking it, not the rule. <cite>1926.1053(b)(5)(i)</cite>' },
          { title: '4 · The top', body: 'Rails 3 ft above the landing or a secured top with a grab device. Both rails bearing, locks engaged, tied. <cite>1926.1053(b)(1), (b)(10)</cite>' },
          { title: '5 · The traffic', body: 'Doorway, passageway or driveway: door locked or blocked, area barricaded, or the ladder secured. Area clear top and bottom. <cite>1926.1053(b)(8)–(9)</cite>' }
        ],
        narration: 'Five checks before you approve. The ladder: type, height, duty rating, material, condition. The base. The angle. The top: three feet above, or secured with a grab device. And the traffic around it.',
        sb: { visual: 'Five-step process with a small icon each (ladder, feet, angle, top tie, barricade).', build: 'Rise Process block, 5 steps.' } },

      { type: 'callout', variant: 'tip', title: 'Foreman: read the label before you approve',
        body: 'The duty rating counts the climber plus clothing, PPE, tools and material. A 220 lb electrician with a 35 lb bag is over a Type II (225 lb). On our jobs it\'s Type I or better. <cite>1926.1053(b)(3)</cite>',
        narration: 'Read the label before you approve. The duty rating counts the climber plus clothing, PPE, tools and material. A two-hundred-twenty-pound electrician with a thirty-five-pound bag is over a Type Two. On our jobs it\'s Type One or better.' },

      { type: 'video', media: 'vid_m3', caption: 'From the American Ladder Institute.',
        watchFor: 'Watch the setup as if you were approving it: the angle, how far the rails run past the landing, and the footing.',
        narration: 'Short one from the American Ladder Institute. Watch it as if you were approving the setup. The angle, how far the rails run past the landing, and the footing.',
        sb: { visual: 'Embedded YouTube video with poster and caption.', search: 'n/a (web video)', build: 'Rise: Multimedia > Embed (YouTube). Storyline: Web Object.' } },
      { type: 'continue' }
    ]},

    /* ------------------------------------------------------------------ */
    { id: 'm3-l3', title: 'Approve, send back, or stop', minutes: 5, blocks: [
      { type: 'sort', id: 'm3-sort-calls', title: 'Approve, send back, or stop the work?',
        prompt: 'Eight setups on Level 2. Stop the work if someone is exposed right now. Send it back if it\'s wrong but nobody is on it yet.',
        buckets: [
          { id: 'approve', label: 'Approve', hint: 'Meets the rule, leave it' },
          { id: 'back', label: 'Send it back', hint: 'Wrong, not in use yet: fix before anyone climbs' },
          { id: 'stop', label: 'Stop the work', hint: 'Someone exposed right now' }
        ],
        items: [
          { text: 'Fiberglass extension ladder: 1:4, rails 3 ft above the mezzanine, tied, base clear', bucket: 'approve', fb: 'Done right. Say so: crews notice when you approve good work too.' },
          { text: '6 ft fiberglass stepladder, fully open and locked, worker two steps below the top', bucket: 'approve', fb: 'Used as designed, below the top step. Approve.' },
          { text: 'Extension ladder to the mezzanine, rails end at the landing edge. Nobody on it yet', bucket: 'back', fb: 'Longer ladder, or top secured with a grab device, before anyone climbs. 1926.1053(b)(1).' },
          { text: 'Stepladder set in front of the corridor door, no barricade. Worker getting his tools', bucket: 'back', fb: 'Block or lock the door, or barricade, before he climbs. 1926.1053(b)(8).' },
          { text: 'Ladder feet set on a stack of drywall offcuts. Nobody on it yet', bucket: 'back', fb: 'Level, stable footing first. 1926.1053(b)(6).' },
          { text: 'Nate\'s guy standing on the top cap of a 6 ft stepladder', bucket: 'stop', fb: 'Get him down now, then a taller ladder. 1926.1053(b)(13).' },
          { text: 'Sprinkler fitter on an aluminum extension ladder beside an open, energized panel', bucket: 'stop', fb: 'Down now. Nonconductive rails near exposed energized parts. 1926.1053(b)(12).' },
          { text: 'Worker climbing a stepladder with a snapped step', bucket: 'stop', fb: 'Down now, tag it "Do Not Use" and pull it. 1926.1053(b)(16).' }
        ],
        narration: 'Eight setups. Stop the work if someone is exposed right now. Send it back if it is wrong but nobody is on it yet. Approve what meets the rule.',
        sb: { visual: 'Eight text cards with small ladder icons; three buckets (green approve, amber send back, red stop).', build: 'Storyline drag-and-drop, 8 items, 3 drop targets, per-item feedback layer with citation. Rise alternative: Sorting activity.' } },

      { type: 'dialogue', title: 'Ray and the folded stepladder',
        lines: [
          { speaker: 'tasha', text: 'Ray, that stepladder\'s folded and leaned on the wall. I can\'t approve that.' },
          { speaker: 'ray', text: 'I\'ve used a stepladder folded my whole life. It\'s a ladder.' },
          { speaker: 'tasha', text: 'It\'s built to stand open. Folded, the feet sit at the wrong angle and the back rails slide.' },
          { speaker: 'ray', text: 'You\'re going to make me walk to the trailer for the extension ladder?' },
          { speaker: 'tasha', text: 'Or open this one and stand it under the work. Two minutes either way. Your crew does what you do, Ray.' }
        ],
        narration: 'Ray, that stepladder\'s folded and leaned on the wall. I can\'t approve that. I\'ve used a stepladder folded my whole life. It\'s built to stand open. Folded, the feet sit at the wrong angle and the back rails slide. You\'re going to make me walk to the trailer? Or open this one and stand it under the work. Two minutes either way. Your crew does what you do, Ray.',
        sb: { visual: 'Dialogue: Tasha and Ray avatars, chat bubbles; Level 2 corridor.', build: 'Storyline dialogue slide, click to advance.' } },

      { type: 'labeled', src: 'assets/art/m3-stepladder.svg',
        alt: 'Open stepladder with the top cap and top step marked, spreader bars locked, rear cross-bracing, and slip-resistant feet.',
        markers: [
          { x: 50, y: 10, title: 'Top cap', body: 'Nobody stands here. If they are, stop the work. <cite>1926.1053(b)(13)</cite>' },
          { x: 50, y: 24, title: 'Top step', body: 'Not a step either. If the work needs it, send them for a taller ladder.' },
          { x: 50, y: 52, title: 'Spreaders', body: 'Fully open and locked before anyone climbs. A loose spreader means tag it out. <cite>1926.1053(a)(8)</cite>' },
          { x: 76, y: 50, title: 'Rear cross-bracing', body: 'Not for climbing unless it\'s built as a twin-step ladder. <cite>1926.1053(b)(14)</cite>' },
          { x: 30, y: 92, title: 'Feet', body: 'All four on a level, stable surface. No buckets, no offcuts. <cite>1926.1053(b)(6)</cite>' }
        ],
        caption: 'Five places you look on every stepladder you approve. Tap each marker.',
        narration: 'Five places you look on every stepladder you approve. Top cap and top step: never steps. Spreaders open and locked. Back bracing is not for climbing. All four feet on level, stable ground.',
        sb: { visual: 'assets/art/m3-stepladder.svg with 5 markers.', build: 'Rise Labeled Graphic, 5 markers.' } },

      { type: 'cards', title: 'Myth or field truth: what you can approve', mode: 'myth',
        cards: [
          { front: 'A folded stepladder leaned on a wall is OK for a quick reach.', back: 'Ladders are used only for their designed purpose. Send it back: open it, or get a leaning ladder.', verdict: 'myth', cite: '1926.1053(b)(4)' },
          { front: 'The top cap is fine if someone holds the ladder.', back: 'The top and top step are never steps, held or not. Stop it and get a taller ladder.', verdict: 'myth', cite: '1926.1053(b)(13)' },
          { front: 'You can tell a crew to move or extend a ladder only after the climber is off it.', back: 'Right. Ladders are not moved, shifted or extended while occupied.', verdict: 'truth', cite: '1926.1053(b)(11)' }
        ],
        narration: 'Myth or field truth. Flip each card.',
        sb: { build: 'Rise flashcard grid, 3 cards; front = claim, back = verdict, why, cite.' } },

      { type: 'scenario', id: 'm3-rosa-panel', title: 'Clock scenario: your call at the open panel',
        intro: 'Level 4 electrical room. Rosa needs to pull a feeder into a panel that\'s still energized. You\'re the competent person on the floor. Every call costs time. Watch the clock.',
        clock: { label: 'Minutes lost', unit: 'min', limit: 20, warnAt: 10 },
        start: 'n0',
        narration: 'Level 4 electrical room. Rosa needs to pull a feeder into a panel that is still energized. You are the competent person on the floor. Every call costs time.',
        sb: { visual: 'Storyline scene: electrical room, open panel with cover off, aluminum extension ladder leaning beside it, Rosa and Dee avatars. Clock top right.', search: 'electrician panel construction ladder illustration', build: 'Storyline: number variable Clock (+time per choice); amber at 10, red at 20. Three end layers with Replay.' },
        nodes: {
          n0: { speaker: 'dee',
            text: 'Dee drags in the only ladder on the floor: a 20 ft aluminum extension ladder. "Tasha, OK if I set it right next to the panel?"',
            choices: [
              { text: 'No. Aluminum doesn\'t go near an open, energized panel. Get the fiberglass ladder.', next: 'n1', tone: 'good', time: 5,
                fb: 'Five minutes to the gang box on Level 3. Cheap.', cite: '1926.1053(b)(12)' },
              { text: 'OK, as long as Rosa keeps the ladder a couple of feet from the bus.', next: 'bad', tone: 'bad', time: 0,
                fb: 'One slip of the rail and the ladder is the path to ground. The rule is nonconductive side rails, not a guess at distance.' },
              { text: 'OK if they tape the rails where they\'re closest to the panel.', next: 'bad', tone: 'bad', time: 2,
                fb: 'Tape is not insulation for a ladder rail. Nonconductive side rails, or no ladder near exposed energized parts.' }
            ] },
          n1: { speaker: 'rosa',
            text: 'Rosa comes back with a fiberglass stepladder. "Tall enough? The pull box is about 9 ft up." It\'s a 6 ft stepladder.',
            choices: [
              { text: 'Send it back for the 8 ft fiberglass. On the 6 ft she\'d be on the top cap.', next: 'n2', tone: 'good', time: 4,
                fb: 'Right ladder, right height. Top cap and top step are never steps.', cite: '1926.1053(b)(13)' },
              { text: 'Approve it. She can use the top step for one pull.', next: 'ok', tone: 'bad', time: 0,
                fb: 'One pull is how it happens. You just approved a top-step climb.' }
            ] },
          n2: { speaker: 'marco',
            text: 'Marco on the radio: "Inspector walks Level 4 at ten. Can she knock that out before then?" The room\'s door opens onto the corridor where carts run.',
            choices: [
              { text: 'Have Dee block the door open, cone and sign it, and tell Marco ten-fifteen.', next: 'good', tone: 'good', time: 3,
                fb: 'Door controlled, schedule told. Fifteen minutes late beats a ladder knocked over in an electrical room.', cite: '1926.1053(b)(8)' },
              { text: 'Tell her to hurry. Nobody comes in here.', next: 'ok', tone: 'ok', time: 0,
                fb: 'Somebody always comes in. Doorways get locked, blocked or barricaded.' }
            ] },
          good: { end: true, outcome: 'good', title: 'Approved, and it held up',
            text: 'Fiberglass ladder, right height, door controlled. Rosa makes the pull, and the inspector sees a setup with nothing to write up. That\'s what your approval is worth.', cite: '1926.1053(b)(8), (b)(12), (b)(13)' },
          ok: { end: true, outcome: 'ok', title: 'You got away with it',
            text: 'Nothing happened. But you approved a setup with an open door to a bad day. Next time: nonconductive, tall enough, and the doorway controlled before anyone climbs.' },
          bad: { end: true, outcome: 'bad', title: 'Stop',
            text: 'You approved a conductive ladder beside an open, energized panel. That\'s the setup that ends a career. Nonconductive side rails anywhere the ladder or the climber could contact exposed energized parts.', cite: '1926.1053(b)(12)' }
        } },

      { type: 'quote', speaker: 'rosa', mood: 'serious',
        text: 'Thanks for not making me argue it. If the cover\'s off, the aluminum stays in the hall. Every time.',
        narration: 'Thanks for not making me argue it. If the cover is off, the aluminum stays in the hall. Every time.' },

      { type: 'text', heading: 'Fixed ladders: check the climb before you approve it',
        body: ['A climb of <b>24 ft or more</b> needs one of three: a ladder safety device; SRLs with rest platforms at most 150 ft apart; or a cage or well with sections no longer than 50 ft. <cite>1926.1053(a)(19)</cite>',
               'Climb under 24 ft but the top more than 24 ft above a lower level: cage, well, ladder safety device or SRL. Side rails run 42 in above the landing. <cite>1926.1053(a)(18), (a)(24)</cite>'],
        narration: 'Fixed ladders. A climb of twenty-four feet or more needs one of three things: a ladder safety device, self-retracting lifelines with rest platforms no more than a hundred fifty feet apart, or a cage or well with sections no longer than fifty feet. If the climb is shorter but the top is more than twenty-four feet above a lower level, it still needs a cage, well, safety device or SRL. And the side rails run forty-two inches above the landing.',
        sb: { visual: 'Small inline diagram: fixed ladder with height bracket at 24 ft and three options as icons.', build: 'Rise Text block with icon list.' } },

      { type: 'mcq', id: 'm3-fixed-30',
        question: 'The mechanical sub installs a fixed ladder up the outside of the penthouse: a 30 ft climb, no cage, no device yet. They want to use it today. Your call?',
        options: [
          { text: 'Approve it. Fixed ladders don\'t need fall protection.', correct: false, fb: 'At a 24 ft climb or more, they do.' },
          { text: 'Not until it has a ladder safety device, SRLs with rest platforms, or a cage or well with sections of 50 ft or less', correct: true, fb: 'Right. One of those three, then you approve it.' },
          { text: 'Approve it if they climb with a lanyard looped around the rails', correct: false, fb: 'Not one of the three options, and a looped lanyard is not an anchor.' }],
        explain: 'Fixed ladders with a total climb of 24 ft or more: ladder safety device; or SRLs and rest platforms at intervals of 150 ft or less; or a cage or well with multiple sections each 50 ft or less.', cite: '1926.1053(a)(19)',
        narration: 'A thirty-foot climb on a fixed ladder, no cage, no device. They want to use it today. Your call?' },

      { type: 'video', media: 'vid_m3_step', caption: 'From the American Ladder Institute.',
        watchFor: 'Watch for the two places on a stepladder that are never steps. Those are the ones you stop on sight.',
        narration: 'Stepladders. Watch for the two places that are never steps. Those are the ones you stop on sight.',
        sb: { visual: 'Embedded YouTube video with branded title-card poster.', search: 'n/a (web video)', build: 'Rise: Multimedia > Embed (YouTube). Storyline: Web Object.' } },
      { type: 'continue' }
    ]},

    /* ------------------------------------------------------------------ */
    { id: 'm3-l4', title: 'Correcting the crew, including the sub\'s', minutes: 4, blocks: [
      { type: 'dialogue', title: 'Nate\'s guy on the top cap',
        lines: [
          { speaker: 'tasha', text: 'Hey, hold up. Come on down for me, nice and slow.' },
          { speaker: 'nate', text: 'Tasha, he\'s my guy. We\'re behind on Level 2 already.' },
          { speaker: 'tasha', text: 'I know. He was on the top cap, Nate. That\'s not a step. There\'s an 8 ft fiberglass in the gang box.' },
          { speaker: 'nate', text: 'Fine. Two minutes.' },
          { speaker: 'tasha', text: 'Thanks. Can we tell the whole crew at lunch? I\'ll check back after.' }
        ],
        narration: 'Hey, hold up. Come on down for me, nice and slow. Tasha, he\'s my guy, we\'re behind on Level 2 already. I know. He was on the top cap, Nate. That\'s not a step. There\'s an eight-foot fiberglass in the gang box. Fine. Two minutes. Thanks. Can we tell the whole crew at lunch? I\'ll check back after.',
        sb: { visual: 'Dialogue: Tasha and Nate avatars; drywall crew in the background.', build: 'Storyline dialogue slide, click to advance.' } },

      { type: 'callout', variant: 'receipt', title: 'The receipt: your authority', cite: '1926.32(f)',
        body: 'A competent person identifies existing and predictable hazards and is authorized to take prompt corrective measures. On your site, that includes the sub\'s crew. Fix it now, then work it out with their foreman.',
        narration: 'A competent person identifies existing and predictable hazards and is authorized to take prompt corrective measures. On your site, that includes the sub\'s crew. Fix it now, then work it out with their foreman.' },

      { type: 'sequence', id: 'm3-seq-correct', title: 'Correcting an unsafe climb: put it in order',
        prompt: 'Dee is halfway up the mezzanine ladder with a box of fittings in one hand. Put your moves in order.',
        items: [
          'Get her attention calmly and have her come down safely',
          'Say what you saw and why, without blame: one hand on the box, one on the ladder',
          'Fix it together: box in a pouch or on a hand line, climb facing the ladder',
          'Watch the next climb and approve it',
          'Tell her foreman and add it to the next crew talk'
        ],
        fb: 'Safe first, then the why, then the fix, then watch it work, then close the loop so the whole crew hears it.',
        narration: 'Dee is halfway up with a box of fittings in one hand. Put your moves in order.',
        sb: { build: 'Storyline sequence drag-drop, 5 items; Rise alternative: Sorting.' } },

      { type: 'text', heading: 'What you correct when you watch a climb',
        body: 'Three things the rule names: facing the ladder going up and down, at least one hand on it while moving, and nothing carried that could throw the climber\'s balance. "Three points of contact" is the habit you coach; tools go on a belt or a hand line. <cite>1926.1053(b)(20)–(22)</cite>',
        narration: 'What you correct when you watch a climb. Three things the rule names. Facing the ladder going up and down. At least one hand on it while moving. And nothing carried that could throw the climber\'s balance. Three points of contact is the habit you coach. Tools go on a belt or up a hand line.' },

      { type: 'callout', variant: 'field-check', title: 'Field check', input: true,
        body: 'Which sub on your job would you find hardest to correct? Write the first sentence you\'d say to their foreman.',
        narration: 'Which sub on your job would you find hardest to correct? Write the first sentence you would say to their foreman.' },

      { type: 'download', title: 'Access-plan card', file: 'jobaids/access-plan-card.html', pdf: 'jobaids/pdf/access-plan-card.pdf',
        desc: 'Back side: the setup checks you make before you approve a ladder, with approve, send back or stop. Vest pocket size.',
        sb: { build: 'Rise attachment/button linking to the PDF in the LMS package.' } },

      { type: 'callout', variant: 'monday', title: 'Monday',
        body: 'Walk one floor before 9 a.m. with the access-plan card. Approve, send back or stop every ladder you see. Tell one crew what they did right.',
        narration: 'Monday. Walk one floor before nine with the access-plan card. Approve, send back or stop every ladder you see. And tell one crew what they did right.' }
    ]}
  ],

  kc: { title: 'Knowledge check: approving setups', questions: [
    { id: 'm3-kc1', question: 'Walking past, you see an extension ladder with 24 ft of working length and its foot 3 ft out. Nobody is on it yet. Your call?', options: [
      { text: 'Approve it: steeper is safer', correct: false, fb: 'Too steep can tip back when the climber leans out. 24 ÷ 4 = 6.' },
      { text: 'Send it back: reset the foot about 6 ft out', correct: true, fb: 'Right. One quarter of the working length.' },
      { text: 'Stop the work and tag the ladder', correct: false, fb: 'The ladder is fine and nobody is on it. Reset the setup.' }],
      explain: 'Non-self-supporting ladders: horizontal distance from top support to foot about one quarter of the working length.', cite: '1926.1053(b)(5)(i)' },
    { id: 'm3-kc2', question: 'The only ladder that fits the mezzanine can\'t reach 3 ft above the landing. What do you require before you approve it?', options: [
      { text: 'A second worker footing the base', correct: false, fb: 'Footing helps the base. It gives no handhold at the top.' },
      { text: 'The top secured to a rigid support, plus a grab device such as a grabrail', correct: true, fb: 'Right. That\'s the alternative the rule gives.' },
      { text: 'Setting it a little steeper', correct: false, fb: 'Steeper doesn\'t solve stepping off at the top.' }],
      explain: 'Rails at least 3 ft above the landing, or the top secured to a rigid support that won\'t deflect, with a grasping device.', cite: '1926.1053(b)(1)' },
    { id: 'm3-kc3', question: 'Which of these do you stop immediately, not just send back? Select all that apply.', multi: true, options: [
      { text: 'A worker standing on the top cap of a stepladder', correct: true, fb: 'Exposed now. Get him down. (b)(13).' },
      { text: 'A fitter on an aluminum ladder beside an open, energized panel', correct: true, fb: 'Exposed now. Down, and fiberglass only. (b)(12).' },
      { text: 'An empty stepladder set in front of a corridor door', correct: false, fb: 'Wrong, but nobody is on it. Send it back: block the door or barricade. (b)(8).' },
      { text: 'A fiberglass stepladder fully open and locked, worker below the top step', correct: false, fb: 'That one you approve.' }],
      explain: 'Stop the work when someone is exposed right now; send back setups that are wrong but not yet in use.', cite: '1926.1053(b)(8), (b)(12), (b)(13)' },
    { id: 'm3-kc4', question: 'A fixed ladder has a 30 ft climb. Which setup lets you approve it?', options: [
      { text: 'A ladder safety device on the ladder', correct: true, fb: 'Right. One of the three options for a climb of 24 ft or more.' },
      { text: 'Rest platforms every 200 ft with SRLs', correct: false, fb: 'SRL rest platforms must be at intervals of 150 ft or less.' },
      { text: 'Nothing extra, as long as climbers are trained', correct: false, fb: 'Training doesn\'t replace the device, SRL or cage at 24 ft or more.' }],
      explain: 'Climb of 24 ft or more: ladder safety device; or SRLs with rest platforms ≤ 150 ft apart; or a cage or well with sections ≤ 50 ft.', cite: '1926.1053(a)(19)' }
  ] }
});
