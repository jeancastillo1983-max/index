/* ==========================================================================
   Module 6 — Driving and positioning: tip-over, crush and entrapment (35 min)
   Voice: Tasha (lead hand, site MEWP supervisor), first person, peer to peer.
   Thread: Dee and the duct (near miss in the atrium; secondary guarding stops it).
   ========================================================================== */
COURSE.addModule({
  id: 'm6', num: 6, title: 'Driving and positioning: tip-over, crush and entrapment', minutes: 35,
  build: 'Storyline',
  tagline: 'Look up before you go up. Look down before you drive.',
  hero: 'img_m6_hero',
  objectives: [
    'Drive a MEWP safely: stowed travel, elevated travel only where the machine is designed for it and the floor allows it, and a cleared, guided path.',
    'Recognize tip-over triggers in the travel path: openings, slab edges, slopes, curbs, cords and debris.',
    'Approach an overhead structure without creating a crush hazard: plan, slow down, stop short, keep your body inside the platform.',
    'Explain what secondary guarding does and does not do, and how to reverse a function if someone is trapped.'
  ],
  citations: ['1926.452(w)(6)', '1926.453(b)(2)(viii)', '1926.453(b)(2)(xii)', '1926.451(g)(1)', '1926.454(a)', 'OSHA Hazard Alert 3842 (scissor lifts)', 'ANSI/SAIA A92.22', 'ANSI/SAIA A92.20 (Group A/B, Type 1/2/3)'],

  lessons: [
    /* ------------------------------------------------------------------ */
    { id: 'm6-l1', title: 'Decide first: Dee and the duct', minutes: 7, blocks: [
      { type: 'hero', kicker: 'Module 6 · Driving and positioning', title: 'Look up before you go up',
        text: 'Tip-overs start on the floor. Crushes start overhead. Both start with a move that felt routine.',
        media: 'img_m6_hero',
        narration: 'Module six. Tip-overs start on the floor. Crushes start overhead. And both of them start with a move that felt completely routine.',
        sb: { visual: 'Banner photo: scissor lifts working under ductwork indoors.', search: 'scissor lift indoor ductwork construction', build: 'Rise banner block.' } },

      { type: 'quote', speaker: 'dee', mood: 'worried',
        text: 'Vic needs hangers on the duct drop by the north wall. I\'m already up at twelve feet. Can I just drive over and raise on the way?',
        narration: 'Vic needs hangers on the duct drop by the north wall. I\'m already up at twelve feet. Can I just drive over and raise on the way?' },

      { type: 'mcq', id: 'm6-decide-drive',
        question: 'Dee\'s scissor is rated to drive elevated. The path is 40 feet of atrium floor with cords and a sump opening near the north wall. What do you tell her?',
        options: [
          { text: 'Go ahead. It\'s rated to drive elevated, and twelve feet is low.', correct: false,
            fb: 'Rated to drive elevated means on firm, level floor free of holes and obstructions, at slow speed. This path has cords and an open sump. Elevated, a small dip becomes a big lean.' },
          { text: 'Lower it, walk the path, get the cords and the sump handled, drive stowed, then raise under the work.', correct: true,
            fb: 'Right. Walk it, clear it, drive stowed, then position. It costs two minutes and takes tip-over and crush off the table.' },
          { text: 'Drive elevated but go slow, and raise at the same time so she arrives ready.', correct: false,
            fb: 'Driving and raising together splits her attention between the floor and the duct. That combo is exactly how overhead crushes happen.' }
        ],
        cite: '1926.452(w)(6)(i); OSHA 3842',
        narration: 'Make the call before I tell you what happened. Dee\'s lift is rated to drive elevated. The path has cords and a sump opening. What do you tell her?',
        sb: { visual: 'Atrium floor plan sketch: Dee\'s lift, the route, cords, the sump opening, the duct drop.', search: 'scissor lift driving indoor construction', build: 'Storyline: pick-one with feedback layers; variable M6_Decide (1–3) shown again in the M6 scenario debrief.' } },

      { type: 'dialogue', title: 'Thirty seconds later',
        lines: [
          { speaker: 'vic', text: 'She\'s fine, Tasha. These little scissors don\'t tip.' },
          { speaker: 'tasha', text: 'They tip when a wheel finds a hole. That sump is still open.' },
          { speaker: 'vic', text: 'Fair. I\'ll get a cover on it.' },
          { speaker: 'tasha', text: 'Dee, bring it down and walk the route with me first.' },
          { speaker: 'dee', text: 'Copy. Coming down.' }
        ],
        narration: 'She\'s fine, Tasha, these little scissors don\'t tip. They tip when a wheel finds a hole, and that sump is still open. Fair, I\'ll get a cover on it. Dee, bring it down and walk the route with me first. Copy, coming down.',
        sb: { visual: 'Dialogue: Vic, Tasha, Dee avatars.', search: 'electrician foreman hard hat; apprentice scissor lift', build: 'Storyline dialogue slide, click to advance.' } },

      { type: 'callout', variant: 'receipt', title: 'The receipt', cite: '1926.452(w)(6)',
        body: 'Scissor lifts are mobile scaffolds. Riding one while it moves needs a floor within 3 degrees of level and free of pits, holes and obstructions, and powered travel no faster than 1 foot per second unless the machine is built and tested for more.',
        narration: 'Scissor lifts are treated as mobile scaffolds. Riding one while it moves needs a floor within three degrees of level, free of pits, holes and obstructions, and powered travel no faster than one foot per second, unless the machine is designed and tested to recognized stability standards.' },

      { type: 'callout', variant: 'field-check', title: 'Field check', input: true,
        body: 'Think of the last lift you drove more than 20 feet. Did you walk the path first, or did you find out what was on it from the platform?',
        narration: 'Think of the last lift you drove more than twenty feet. Did you walk the path first, or did you find out what was on it from the platform? Jot it down. Nobody sees it but you.' },

      { type: 'testout', id: 'm6-testout-travel', title: 'You probably already know this',
        text: 'Lesson 3 covers travel rules. Get all three right and you can skip it.',
        skips: ['m6-l3'],
        questions: [
          { question: 'Before a boom lift travels between work areas, the boom should be…', options: [
            { text: 'Properly cradled, with outriggers stowed', correct: true, fb: 'Right. 1926.453(b)(2)(xii).' },
            { text: 'Raised just high enough to clear the workers below', correct: false, fb: 'No. Boom cradled, outriggers stowed, unless the machine is designed to move elevated.' },
            { text: 'Wherever the operator prefers', correct: false, fb: 'No. Cradled and stowed before travel.' }] },
          { question: 'Can a boom lift be moved with the boom up and a worker in the basket?', options: [
            { text: 'Never', correct: false, fb: 'Close, but OSHA allows it for equipment specifically designed for it.' },
            { text: 'Only if the equipment is specifically designed for that operation', correct: true, fb: 'Right. 1926.453(b)(2)(viii), and only within the manufacturer\'s limits.' },
            { text: 'Yes, at walking speed', correct: false, fb: 'Speed isn\'t the test. The machine has to be designed for it.' }] },
          { question: 'A scissor lift can be ridden while it moves only on a surface within…', options: [
            { text: '3 degrees of level, free of pits, holes and obstructions', correct: true, fb: 'Right. 1926.452(w)(6)(i). And the manufacturer\'s limits still apply.' },
            { text: '10 degrees of level', correct: false, fb: 'Far too steep. 3 degrees, and check the machine\'s own rating.' },
            { text: 'Any surface the tires can climb', correct: false, fb: 'No. The tires can climb a lot more than the lift can safely carry people over.' }] }
        ],
        narration: 'Lesson three covers travel rules. Get all three right and you can skip it.',
        sb: { visual: 'Test-out card with three questions.', search: 'n/a', build: 'Storyline quiz: 3 MCQ; if all correct, set M6_L3_Skip = true and mark lesson 3 complete in the menu.' } }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm6-l2', title: 'Spot the hazard: the atrium', minutes: 10, blocks: [
      { type: 'text', heading: 'Five lifts, one atrium',
        body: 'Vic has five scissors working the MEP rough-in under the ducts, the sprinkler main and the joists. Walk it with me before break. Some of what you see is exactly right.',
        narration: 'Vic has five scissor lifts working the MEP rough-in, under the ducts, the sprinkler main and the joists. Walk it with me before break. Some of what you see is exactly right.' },

      { type: 'hotspot', id: 'm6-hs-atrium', scene: 'atrium', title: 'Spot the hazard: Riverside atrium',
        intro: 'Tap every hazard you see. Two things look fine because they are. When you\'ve found six, or time runs out, rank the three you\'d stop first.',
        timeLimit: 120, minFind: 6, rank: true,
        hazards: ['at-overhead-duct', 'at-climb-rails', 'at-ladder-on-platform', 'at-floor-opening', 'at-drive-debris', 'at-gate-open', 'at-ground-pinch', 'at-overhang-load'],
        narration: 'Tap every hazard you see. Two things look fine because they are. When you\'ve found six, or time runs out, rank the three you would stop first.',
        sb: { visual: 'Illustrated scene assets/art/scene-atrium.svg (1600×900). Regions from content/scenes.js \'atrium\'.', search: 'n/a (custom illustration)',
              build: 'Storyline: one slide, 8 hazard hotspots (opacity 0) + 2 decoys. Variable M6_HazFound (number). 120 s timer (soft). Each hotspot: Found state + layer with why/fix/cite. Decoy: "looks right" layer. When M6_HazFound ≥ 6 or timer ends: Rank layer, drag top 3; compare to severity.' } },

      { type: 'callout', variant: 'note', title: 'What the ranking tells you',
        body: 'Most crews rank the ladder and the midrail first because they look wrong. The quiet ones kill too: a hand in the scissor stack, a wheel headed for an open sump, a head an inch from the duct.',
        narration: 'Most crews rank the ladder and the midrail first, because they look wrong. The quiet ones kill too. A hand in the scissor stack. A wheel headed for an open sump. A head an inch from the duct.' },

      { type: 'poll', id: 'm6-poll-path',
        question: 'Be honest. How often do you walk the travel path before you drive a lift more than a bay?',
        options: [
          { label: 'Every time', pct: 18 },
          { label: 'When it looks messy', pct: 41 },
          { label: 'Rarely, I look from the platform', pct: 33 },
          { label: 'Never thought about it', pct: 8 }
        ],
        note: 'Scripted peer results for this course. Looking from the platform is how wheels find holes. The walk takes a minute.',
        narration: 'Pick the one that\'s true. Nobody sees your answer.',
        sb: { visual: 'Four tap targets; bars animate after choice.', search: 'construction worker scissor lift floor', build: 'Storyline freeform pick-one, unscored. Static results 18/41/33/8.' } },

      { type: 'callout', variant: 'warning', title: 'Group A still tips',
        body: 'A scissor is Group A: the platform stays inside the tipping lines. That protects you from reach, not from a wheel in a hole, a curb, a slope or a gust. Stability is the floor\'s job too.',
        narration: 'A scissor is Group A. The platform stays inside the tipping lines. That protects you from reach. It doesn\'t protect you from a wheel in a hole, a curb, a slope or a gust. Stability is the floor\'s job too.' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm6-l3', title: 'Travel rules: stowed, elevated, and the path', minutes: 8, blocks: [
      { type: 'text', heading: 'Drive it low. Drive it clear.',
        body: ['Most tip-overs happen while the machine is moving. The fix is boring and it works: travel stowed, clear the path, use a spotter where you can\'t see.',
               'Elevated travel is a feature for short repositioning on a good floor, not a way to cross the building.'],
        narration: 'Most tip-overs happen while the machine is moving. The fix is boring, and it works. Travel stowed. Clear the path. Use a spotter where you can\'t see. Elevated travel is a feature for short repositioning on a good floor. It isn\'t a way to cross the building.' },

      { type: 'tabs', items: [
        { title: 'Scissor lifts', body: 'Treated as mobile scaffolds. Ride while moving only on floor within 3° of level, free of pits, holes and obstructions; powered travel ≤ 1 ft/s unless built and tested for more; nobody on parts beyond the wheels. Tell everyone on the deck before it moves. <cite>1926.452(w)(6), (w)(10)</cite>' },
        { title: 'Boom lifts', body: 'Boom cradled and outriggers stowed before travel. No moving with the boom up and people in the basket unless the machine is specifically designed for it. Brakes set; chocks on an incline when they can be set safely. <cite>1926.453(b)(2)(vii), (viii), (xii)</cite>' },
        { title: 'Your machine\'s type', body: 'Type 1 travels only stowed. Type 2 travels elevated, controlled from the chassis. Type 3 travels elevated, controlled from the platform. The decal and the manual set the slope, speed and height limits. <cite>ANSI/SAIA A92.20</cite>' }
      ],
        narration: 'Three tabs. Scissor rules come from the mobile scaffold standard. Boom rules come from the aerial lift standard. And your machine\'s type, plus its decals and manual, set the real limits.',
        sb: { visual: 'Three tabs with small icons: scissor, boom, decal.', search: 'scissor lift; boom lift; machine decal', build: 'Rise Tabs block.' } },

      { type: 'process', title: 'Before you drive more than a bay', steps: [
        { title: 'Walk it', body: 'Walk the route on foot. Look for openings, slab edges, ramps, curbs, soft spots, cords, debris and anything overhead.' },
        { title: 'Fix it', body: 'Cover or barricade openings. Hang or bridge cords. Sweep debris. If you can\'t fix the floor, change the route.' },
        { title: 'Lower it', body: 'Platform stowed (boom cradled) for any real distance. Gate latched, everyone told before it moves.' },
        { title: 'Guide it', body: 'A spotter where you can\'t see the wheels or the overhead. Look in the direction of travel; know which way forward is on the controls.' },
        { title: 'Set it', body: 'Firm, level floor at the work. Brakes set. Then raise.' }
      ],
        narration: 'Before you drive more than a bay. Walk it. Fix it. Lower it. Guide it. Set it. Then raise.',
        sb: { visual: 'Five-step process with icons: boots, broom, down arrow, spotter, level.', search: 'construction spotter cones', build: 'Rise Process block.' } },

      { type: 'cards', title: 'Myth or field truth: travel', mode: 'myth', cards: [
        { front: '"The pothole guards will catch it if I hit an opening."', back: 'Myth. Pothole protection is for small dips. It won\'t save a wheel dropping into a sump or off a slab edge. Cover the opening.', verdict: 'myth', cite: 'Manufacturer manual' },
        { front: '"If the machine lets me drive elevated, it\'s fine anywhere."', back: 'Myth. Only on firm, level floor free of holes and obstructions, at the machine\'s limits.', verdict: 'myth', cite: '1926.452(w)(6)(i)' },
        { front: '"Check which way is forward before you push the joystick."', back: 'Field truth. On a turned boom or a scissor parked backward, forward on the stick may be backward for you. Check the chassis arrows.', verdict: 'truth' },
        { front: '"A Group A scissor can\'t tip over."', back: 'Myth. Holes, curbs, slopes, wind and overload tip scissors every year.', verdict: 'myth', cite: 'OSHA 3842' }
      ],
        narration: 'Four quick ones. Flip each card and decide: myth or field truth.',
        sb: { visual: 'Four flip cards, myth / field truth stamp.', search: 'n/a', build: 'Rise Flashcards (front/back) or Storyline flip states.' } },

      { type: 'mcq', id: 'm6-l3-cords',
        question: 'Dee has to cross a bundle of temporary power cords to reach the duct drop. Best move?',
        options: [
          { text: 'Lower the lift, bridge or hang the cords, then drive across stowed', correct: true, fb: 'Right. Fix the floor, then drive low. Cords under a wheel tilt the chassis and get crushed.' },
          { text: 'Drive across elevated at slow speed', correct: false, fb: 'A cord bundle is an obstruction. Elevated, the bump is multiplied at the platform.' },
          { text: 'Have Vic hold the cords up while she drives under them', correct: false, fb: 'Now Vic is beside a moving machine in the crush zone. Hang or bridge the cords first.' }
        ],
        cite: '1926.452(w)(6)(i)',
        narration: 'One more call. Dee has to cross a bundle of temporary power cords. What\'s the best move?' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm6-l4', title: 'Crush, entrapment and secondary guarding', minutes: 10, blocks: [
      { type: 'text', heading: 'The crush that doesn\'t look dangerous',
        body: 'You\'re raising toward a duct. You lean on the rail to watch the gap. Your chest is now on the controls. The lift keeps doing what your body is telling it to do. That\'s entrapment, and it takes seconds.',
        narration: 'You\'re raising toward a duct. You lean on the rail to watch the gap. Your chest is now on the controls, and the lift keeps doing what your body is telling it to do. That\'s entrapment. It takes seconds.' },

      { type: 'labeled', src: 'assets/art/m6-crush-zones.svg', alt: 'Scissor lift under a steel beam and duct, operator leaning over the control box with a pressure-sensing bar; crush zones shaded overhead and around the scissor stack.',
        markers: [
          { x: 72, y: 18, title: 'Overhead structure', body: 'Beams, ducts, joists, door headers, sprinkler mains. Plan the approach in the risk assessment before you raise.' },
          { x: 38, y: 32, title: 'Overhead crush zone', body: 'The gap between the top rail and the structure. Your head and hands live here when you lean out to look.' },
          { x: 64, y: 22, title: 'Controls + secondary guarding', body: 'A pressure bar or sensor over the controls can cut the function if your body is pushed onto them. Not every machine has it.' },
          { x: 50, y: 64, title: 'Scissor stack', body: 'The arms close like shears when the platform lowers. Nobody reaches in.' },
          { x: 22, y: 84, title: 'Ground zone', body: 'Cone off the base. People on foot stay clear of the chassis while it drives or lowers.' }
        ],
        narration: 'Tap each marker. Overhead structure, the crush zone, the controls and secondary guarding, the scissor stack, and the ground zone.',
        sb: { visual: 'assets/art/m6-crush-zones.svg (800×500) with five markers.', search: 'n/a (custom illustration)', build: 'Rise Labeled Graphic, 5 markers.' } },

      { type: 'callout', variant: 'tip', title: 'What secondary guarding is, and isn\'t',
        body: 'Some MEWPs carry a pressure-sensing bar, a proximity sensor or a physical barrier around the controls. It can stop the function and sound an alarm. ANSI doesn\'t require it on every machine. Your risk assessment decides if the job needs it. It\'s a backup, not a plan.',
        cite: 'ANSI/SAIA A92.22',
        narration: 'Some MEWPs carry a pressure-sensing bar, a proximity sensor, or a physical barrier around the controls. It can stop the function and sound an alarm. ANSI doesn\'t require it on every machine. Your risk assessment decides whether the job needs it. It\'s a backup, not a plan.' },

      { type: 'scenario', id: 'm6-duct', title: 'Scenario: you\'re Dee, under the duct',
        intro: 'Atrium, 9:10 a.m. You\'re Dee. Vic needs four hangers on the duct drop by the north wall. Your lift has the pressure bar over the controls. Make the calls.',
        start: 'n0',
        nodes: {
          n0: { speaker: 'dee', text: 'I\'m at twelve feet, forty feet from the duct drop. Tasha and Vic just got a cover on the sump. How do I get over there?',
            choices: [
              { text: 'Lower to stowed, check the route is clear, drive over, then raise.', next: 'n1', tone: 'good', fb: 'Right. Low and clear for the move.', cite: '1926.452(w)(6)' },
              { text: 'Stay at twelve feet and drive over slow. It\'s rated for it and the floor is clear now.', next: 'n1', tone: 'ok', fb: 'Allowed if the floor really is level and clear and you stay in the machine\'s limits. Stowed is still safer for 40 feet.', cite: '1926.452(w)(6)(i)' },
              { text: 'Drive and raise at the same time so you arrive ready to work.', next: 'nRush', tone: 'bad', fb: 'Two motions, two places to look. Your eyes can\'t be on the floor and the duct at once.' }
            ] },
          nRush: { speaker: 'dee', text: 'You\'re rolling and rising. You glance down at a cord, then back up. The duct is two feet above your hat and closing.',
            choices: [
              { text: 'Let go of the controls. Everything stops.', next: 'n2', tone: 'ok', fb: 'Good save. Release first, think second. Now do it properly from here.', cite: 'Manufacturer manual' },
              { text: 'Keep the stick pushed a second longer. You\'re almost there.', next: 'endBad', tone: 'bad', fb: '"Almost there" is how the gap closes on you.' }
            ] },
          n1: { speaker: 'dee', text: 'You\'re parked under the drop, brakes set, gate latched. The duct is about eight feet above the top rail. How do you raise?',
            choices: [
              { text: 'Normal speed while it\'s far away, eyes up. Switch to slow as you close in. Stop with clearance to spare.', next: 'n2', tone: 'good', fb: 'Right. Fast far away, slow up close, stop short.', cite: 'OSHA 3842 (positioning)' },
              { text: 'Full speed and stop when the rail is close.', next: 'nClose', tone: 'bad', fb: 'At full speed, "close" arrives before your hand does.' },
              { text: 'Raise while leaning over the rail to watch the gap.', next: 'nClose', tone: 'bad', fb: 'Leaning over puts your head in the crush zone and your chest on the controls.' }
            ] },
          nClose: { speaker: 'dee', text: 'The duct is a foot and a half over your hat and you\'re still going up.',
            choices: [
              { text: 'Release the controls, then bring it down a few inches.', next: 'n2', tone: 'ok', fb: 'Right reflex. Release, then reverse. Now slow down for the rest of it.' },
              { text: 'Push a little more to get the hanger in reach.', next: 'endBad', tone: 'bad', fb: 'There\'s no "a little more" between a rail and a duct.' }
            ] },
          n2: { speaker: 'dee', text: 'You\'re a foot under the duct. The last hanger is about two feet outside the rail. What now?',
            choices: [
              { text: 'Lower, reposition the lift under the hanger, raise again slowly.', next: 'endGood', tone: 'good', fb: 'Right. Move the machine, not your body.', cite: 'OSHA 3842 (fall protection)' },
              { text: 'Step up on the midrail for the extra reach.', next: 'endOk', tone: 'bad', fb: 'Now the top rail is at your knees.', cite: '1926.451(g)(1)' },
              { text: 'Lean out over the top rail and stretch.', next: 'endOk', tone: 'bad', fb: 'Your head goes into the crush gap and your feet get light.' }
            ] },
          endGood: { end: true, outcome: 'good', title: 'Four hangers, no drama',
            text: 'Lowered, moved, raised slow, stopped short. Two extra minutes. Vic gets his hangers and nobody gets to tell a story at lunch.', cite: 'OSHA 3842; ANSI/SAIA A92.22' },
          endOk: { end: true, outcome: 'ok', title: 'Work done, risk taken',
            text: 'You got the hanger in, and Tasha saw it from the floor. Climbing or leaning for reach is a fall and a crush at the same time. Next time: down, move, up.', cite: '1926.451(g)(1); OSHA 3842' },
          endBad: { end: true, outcome: 'bad', title: 'The bar saved you',
            text: 'The top rail met the duct. Your chest pushed onto the control box, the pressure bar tripped, the function cut and the alarm went. You released, lowered, and came down shaking. Nobody hurt. Without that bar, or on a machine without one, this is how people die.', cite: 'ANSI/SAIA A92.22; OSHA 3842' }
        },
        narration: 'You\'re Dee in this one. Vic needs four hangers on the duct drop by the north wall. Your lift has the pressure bar over the controls. Make the calls.',
        sb: { visual: 'Storyline: atrium background (scene-atrium crop), Dee avatar on the platform, duct gap indicator (feet) top right.', search: 'scissor lift duct ceiling construction',
              build: 'Storyline branching: variable M6_Gap (ft) shown as a meter; good choices keep Gap ≥ 1, bad choices drop it; endBad layer plays alarm sound + flash on control box. Ends on separate layers with Replay. Debrief references M6_Decide from lesson 1.' } },

      { type: 'quote', speaker: 'tasha', mood: 'serious',
        text: 'That pressure bar is real. Dee\'s lift had one, and it tripped. We talked about it at lunch. She was fine. She was also lucky.',
        narration: 'That pressure bar is real. Dee\'s lift had one, and it tripped. We talked about it at lunch. She was fine. She was also lucky.' },

      { type: 'process', title: 'If someone is trapped against a structure', steps: [
        { title: 'Release', body: 'Hands off the controls. Most functions stop when you let go.' },
        { title: 'Reverse', body: 'Reverse the last function: lower, or swing back away. Small, slow movements.' },
        { title: 'Ground controls', body: 'If the operator can\'t, the person on the ground uses the ground controls to reverse. Know where they are and how to select them before anyone goes up.' },
        { title: 'Call it', body: 'Call for help and start the rescue plan. Don\'t climb up the machine.' }
      ],
        narration: 'If someone is trapped against a structure. Release. Reverse the last function, small and slow. If the operator can\'t, the person on the ground uses the ground controls. Then call it and start the rescue plan.',
        sb: { visual: 'Four-step process: hand off, reverse arrow, ground control panel, radio.', search: 'boom lift ground controls', build: 'Rise Process block. Links forward to Module 8 (rescue).' } },

      { type: 'sequence', id: 'm6-seq-approach', title: 'Put it in order: approach to an overhead structure',
        prompt: 'Vic needs work done right under the sprinkler main. Put the approach in the order it has to happen.',
        items: [
          'Plan it: what\'s overhead, how close you need to get, and who spots',
          'Walk and clear the route on foot',
          'Drive into position with the platform stowed',
          'Set up on firm, level floor with the brakes set and the gate latched',
          'Raise at normal speed while the structure is far away, eyes up',
          'Switch to slow and feather the control as you close in',
          'Stop short, with head and hands inside the rails'
        ],
        fb: 'Plan, clear, drive low, set up, raise, slow down, stop short. If you skipped straight to raising, you skipped the part that keeps the wheels out of holes.',
        narration: 'Vic needs work done right under the sprinkler main. Put the approach in the order it has to happen.',
        sb: { visual: 'Seven draggable strips.', search: 'n/a', build: 'Storyline sequence drag-drop (7 items), 2 attempts; Rise: Sorting not available, use Storyline embed or Process block review.' } },

      { type: 'video', media: 'vid_m6', caption: 'Crush and entrapment on MEWPs',
        watchFor: 'Watch where the operator\'s body is when the platform meets the structure, and what stops it.',
        narration: 'Watch where the operator\'s body is when the platform meets the structure, and what stops it.' },

      { type: 'checklist', id: 'm6-monday-approach', title: 'Overhead approach, every time',
        items: [
          'Walk the route; covers on openings, cords bridged, debris gone',
          'Drive stowed; spotter where I can\'t see',
          'Brakes set, gate latched, everyone told before it moves',
          'Find the stop and the reverse before I raise',
          'Fast far away, slow up close, stop short',
          'Head and hands inside the rails; never climb or lean for reach',
          'Nobody on foot near the stack or chassis while it moves'
        ],
        narration: 'Here\'s the overhead approach checklist. Seven lines. Tick the ones you already do.',
        sb: { visual: 'Checklist card with tick boxes.', search: 'n/a', build: 'Rise checklist (Interactive list) or Storyline checkboxes; local only.' } },

      { type: 'callout', variant: 'monday', title: 'Monday',
        body: 'Before your first raise Monday, find the stop and the reverse on your machine with your eyes closed. Then look up and name what\'s overhead out loud to your partner.',
        narration: 'Monday. Before your first raise, find the stop and the reverse on your machine with your eyes closed. Then look up and name what\'s overhead, out loud, to your partner.' },

      { type: 'reflect', id: 'm6-reflect',
        prompt: 'Where on your job is the overhead crush point everyone has gotten used to?',
        placeholder: 'The spot, and what you\'ll change about it…',
        narration: 'Last one. Where on your job is the overhead crush point everyone has gotten used to? Nobody sees this but you.' }
    ] }
  ],

  kc: {
    title: 'Module 6 knowledge check',
    questions: [
      { id: 'm6-kc1', question: 'Your scissor lift is rated to drive elevated. When may you ride it while it moves?',
        options: [
          { text: 'Only on floor within 3° of level, free of pits, holes and obstructions, within the machine\'s limits', correct: true, fb: 'Right. 1926.452(w)(6)(i) plus the manual.' },
          { text: 'Any time it\'s under 20 feet', correct: false, fb: 'Height isn\'t the test. The floor and the machine\'s limits are.' },
          { text: 'Only with a body belt on', correct: false, fb: 'Scissors use guardrails. The floor and the limits decide riding.' }
        ],
        explain: 'Scissors are mobile scaffolds: riding is allowed only on a level, clear floor and within the machine\'s design.', cite: '1926.452(w)(6)' },
      { id: 'm6-kc2', question: 'You\'re raising toward a beam. What\'s the safest approach?',
        options: [
          { text: 'Full speed, then stop when the rail is close', correct: false, fb: 'Too fast to stop on time.' },
          { text: 'Normal speed far away, slow speed up close, stop short with head and hands inside', correct: true, fb: 'Right.' },
          { text: 'Lean over the rail to judge the gap', correct: false, fb: 'That puts your head in the crush zone and your chest on the controls.' }
        ],
        explain: 'Fast far away, slow up close, stop short, body inside the platform.', cite: 'OSHA 3842 (positioning)' },
      { id: 'm6-kc3', question: 'What does secondary guarding do?',
        options: [
          { text: 'It can stop the function and sound an alarm if the operator is pushed onto the controls', correct: true, fb: 'Right. It\'s a backup, and not every machine has it.' },
          { text: 'It makes overhead crush impossible', correct: false, fb: 'No. It reduces the risk; planning and slow approach prevent it.' },
          { text: 'It replaces the need for a spotter', correct: false, fb: 'No. Spotters still watch the gap and the floor.' }
        ],
        explain: 'Secondary guarding is a backup that the risk assessment may call for. It doesn\'t replace planning.', cite: 'ANSI/SAIA A92.22' },
      { id: 'm6-kc4', question: 'Someone is pinned between the platform rail and a duct. The operator can\'t move. First action from the ground?',
        options: [
          { text: 'Climb the scissor stack to reach them', correct: false, fb: 'Never. The stack is a crush zone.' },
          { text: 'Use the ground controls to reverse the last function, slowly', correct: true, fb: 'Right. Lower controls override, so know where they are before anyone goes up.' },
          { text: 'Wait for the fire department', correct: false, fb: 'Start the rescue plan now; call 911 at the same time.' }
        ],
        explain: 'Release and reverse; from the ground, use the ground controls. That\'s why every crew member learns them.', cite: '1926.453(b)(2)(ix); ANSI/SAIA A92.22' }
    ]
  }
});
