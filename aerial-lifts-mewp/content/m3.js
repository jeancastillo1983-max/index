/* ==========================================================================
   Module 3 — Pre-start inspection and familiarization (35 min · Storyline)
   Voice: Tasha (lead hand, the site's MEWP supervisor), first person, peer to peer.
   Scenes: boom-inspect, scissor-inspect (content/scenes.js ← dev/scenes/*.js).
   ========================================================================== */
COURSE.addModule({
  id: 'm3', num: 3, title: 'Pre-start inspection and familiarization', minutes: 35,
  build: 'Storyline',
  tagline: 'The walkaround is the cheapest five minutes of the day.',
  hero: 'img_m3_hero',
  objectives: [
    'Perform a pre-start inspection and function test on a boom lift and a scissor lift, ground controls first.',
    'Recognize defects that take a MEWP out of service, and tag it out correctly.',
    'Explain frequent and annual inspections and who does them.',
    'Explain familiarization: what it covers and why it comes before you run any new make or model.'
  ],
  citations: ['1926.453(b)(2)(i)', '1926.453(b)(2)(ix)', '1926.451(f)(3)', '1926.451(g)', 'ANSI/SAIA A92.22 (inspections)', 'ANSI/SAIA A92.24 (familiarization)', 'Manufacturer operator\'s manual'],
  jobAids: [{ title: 'MEWP pre-start inspection checklist', file: 'jobaids/pre-start-inspection-checklist.html', pdf: 'jobaids/pdf/pre-start-inspection-checklist.pdf',
              desc: 'Front: boom lift. Back: scissor lift. Paperwork, walkaround, platform, function test, workplace, and a tag-out record.' }],

  lessons: [
    /* ------------------------------------------------------------------ */
    { id: 'm3-l1', title: 'Decide first: "It ran fine yesterday"', minutes: 7, blocks: [
      { type: 'hero', kicker: 'Module 3 · Pre-start inspection', title: 'Walk it before you ride it',
        text: 'Six fifty, north lot. The glass truck is early and Ray already has his harness on.',
        media: 'img_m3_hero',
        narration: 'Module three. Six fifty in the morning on the north lot. The glass truck is early, and Ray already has his harness on.',
        sb: { visual: 'Banner photo: boom lift parked on a jobsite, no people or workers in full PPE.', search: 'boom lift jobsite morning', build: 'Rise: Banner block with image.' } },

      { type: 'quote', speaker: 'ray', mood: 'pushback',
        text: 'It ran fine yesterday. Owen just dropped it off Monday. Glass is on the truck, let\'s go.',
        narration: 'It ran fine yesterday. Owen just dropped it off Monday. Glass is on the truck. Let\'s go.' },

      { type: 'scenario', id: 'm3-decide-walk', title: 'Your call: the walkaround',
        intro: 'You\'re running the lifts today. Ray wants to skip the walkaround. What do you do?',
        start: 's1',
        nodes: {
          s1: { speaker: 'ray', text: 'Nina\'s crew is waiting on us for the first unit. Ten minutes on a walkaround is ten minutes they\'re standing around. Machine\'s practically new.',
            choices: [
              { text: 'Full walkaround and function test, ground controls first. I\'ll do it with you, it\'s faster with two.', next: 'good', tone: 'good',
                fb: 'Right call. Two people, one pass around the machine, then the function test. It takes minutes, not an hour.', cite: '1926.453(b)(2)(i)' },
              { text: 'Skip the walkaround, but run every function from the platform before you go up.', next: 'ok', tone: 'ok',
                fb: 'Better than nothing, but you never look at the machine and you never touch the ground controls, the ones you\'ll need if he gets stuck.', cite: '1926.453(b)(2)(ix)' },
              { text: 'He\'s got 28 years on these. If it ran yesterday, it\'s fine.', next: 'bad', tone: 'bad',
                fb: 'Yesterday isn\'t today. Machines get bumped, leak and get borrowed overnight. The rule is every day, before use.', cite: '1926.453(b)(2)(i)' }
            ] },
          good: { end: true, outcome: 'good', title: 'You find it on the ground',
            text: 'Halfway around, Ray stops. The retainer bolt on the lower boom pivot is gone and the pin has walked out a couple of inches. Machine tagged out, Owen swaps it by 8:00. Nobody rode it.',
            cite: 'ANSI/SAIA A92.22 pre-start inspection' },
          ok: { end: true, outcome: 'ok', title: 'Every function works. The pin is still walking out.',
            text: 'The boom goes up and down fine, for now. Nobody looks at the riser pivot, where the pin is half out of its bore. Owen finds it at lunch when he swaps a battery. That was luck.',
            cite: '1926.453(b)(2)(i)' },
          bad: { end: true, outcome: 'bad', title: 'Up at 40 feet on a pin with no retainer',
            text: 'Ray works the curtain wall all morning on a boom pivot that\'s coming apart. Owen spots it from the ground at noon and calls everybody down. Nobody got hurt. Nobody earned that.',
            cite: '1926.453(b)(2)(i); ANSI/SAIA A92.22' }
        },
        narration: 'You\'re running the lifts today. Ray wants to skip the walkaround. What do you do?',
        sb: { visual: 'Ray avatar beside the boom lift on the north lot; three choice buttons.', search: 'boom lift operator inspection', build: 'Storyline: one decision slide, three choices → three outcome layers (good/ok/bad). Variable M3_WalkChoice (text).' } },

      { type: 'callout', variant: 'receipt', title: 'The receipt', cite: '1926.453(b)(2)(i)',
        body: 'Lift controls must be tested each day before use. ANSI/SAIA A92.22 adds a full pre-start inspection before each shift: walk it, then test it.',
        narration: 'Lift controls have to be tested each day before use. The A92 safe-use standard adds a full pre-start inspection before every shift. Walk it, then test it.' },

      { type: 'callout', variant: 'field-check', title: 'Field check', input: true,
        body: 'Last time you saw a walkaround skipped, what was the reason? Write it down. That reason is what you\'ll hear again Monday.',
        narration: 'Last time you saw a walkaround skipped, what was the reason? Write it down. That reason is exactly what you\'ll hear again on Monday.' },

      { type: 'testout', id: 'm3-testout-insp', title: 'You probably already know this',
        text: 'Lesson 4 covers frequent and annual inspections and familiarization. Get all three right and you can skip it.',
        skips: ['m3-l4'],
        questions: [
          { question: 'A frequent inspection is due after…', options: [
            { text: '3 months or 150 hours of use, whichever comes first', correct: true, fb: 'Right. Done by a qualified mechanic.' },
            { text: '12 months, same as the annual', correct: false, fb: 'That\'s the annual. Frequent is 3 months or 150 hours.' },
            { text: 'Only after a breakdown', correct: false, fb: 'No, it\'s on a schedule: 3 months or 150 hours, whichever first.' }] },
          { question: 'The annual inspection must be done no later than…', options: [
            { text: '13 months after the last annual', correct: true, fb: 'Right. Check the decal at every pre-start.' },
            { text: '18 months after the last annual', correct: false, fb: 'No. 13 months.' },
            { text: 'Whenever the rental company gets to it', correct: false, fb: 'If it\'s overdue, it doesn\'t get used.' }] },
          { question: 'You\'re a trained operator. A different make of scissor shows up. Before you run it you need…', options: [
            { text: 'Familiarization on that make and model', correct: true, fb: 'Right. Manual, controls, emergency lowering, safety devices, limits.' },
            { text: 'Nothing: a scissor is a scissor', correct: false, fb: 'Controls, emergency lowering and limits differ by model.' },
            { text: 'A whole new operator course', correct: false, fb: 'No. Familiarization on the new model is what\'s required.' }] }
        ],
        narration: 'Lesson four covers frequent and annual inspections and familiarization. Get all three right and you can skip it.' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm3-l2', title: 'Inspection walk: the boom lift', minutes: 10, blocks: [
      { type: 'quote', speaker: 'owen', mood: 'calm',
        text: 'Same machine I\'d hand my own kid. But I don\'t get to see what happened to it overnight. That\'s your walk.',
        narration: 'Same machine I\'d hand my own kid. But I don\'t get to see what happened to it overnight. That\'s your walk.' },

      { type: 'hotspot', id: 'm3-hs-boom', scene: 'boom-inspect', title: 'Inspection walk: 45-ft articulating boom',
        intro: 'Walk the boom with Owen. Tap every defect that would keep you on the ground. Two things look off and aren\'t. Find six, then rank the three worst.',
        timeLimit: 120, minFind: 6, rank: true,
        hazards: ['boom-pin-retainer', 'boom-hyd-leak', 'boom-tire-damage', 'boom-gate-tied', 'boom-anchor-damaged', 'boom-estop-broken', 'boom-decal-missing', 'boom-manual-missing'],
        narration: 'Walk the boom with Owen. Tap every defect that would keep you on the ground. Two things look off and aren\'t. Find six, then rank the three worst.',
        sb: { visual: 'Illustrated scene assets/art/scene-boom-inspect.svg (1600×900); regions from content/scenes.js \'boom-inspect\'.', search: 'n/a (custom illustration)',
              build: 'Storyline: one slide, 8 hotspots (opacity 0) + 2 decoys. Variable M3_BoomFound (number). 120 s timer text. Each hotspot: Found state + layer with why/fix/cite. When M3_BoomFound ≥ 6 or timer ends: Rank layer (drag top 3). Feedback compares to severity.' } },

      { type: 'callout', variant: 'note', title: 'What the walk is really testing',
        body: 'Nobody misses a flat tire. People miss the pin that walked out, the gate somebody bungeed last week, and the anchor that got bent loading the truck. Look at the things you\'d bet your life on.',
        narration: 'Nobody misses a flat tire. People miss the pin that walked out, the gate somebody bungeed last week, the anchor that got bent loading the truck. Look hardest at the things you\'re betting your life on.' },

      { type: 'accordion', items: [
          { title: 'Structure: pins, retainers, welds', body: 'Every pivot pin has a retainer. Look for gaps, shiny wear marks, cracked paint lines at welds. Any of it: tag it out.' },
          { title: 'Hydraulics: hoses, fittings, the ground under it', body: 'Look under the machine before you look at it. Fresh drips, wet fittings, chafed hoses. Don\'t top off and go.' },
          { title: 'Tires and wheels', body: 'Chunks, cuts, exposed fill, missing lug nuts. Tires are part of the stability math.' },
          { title: 'Platform: rails, gate, floor, anchors', body: 'Gate swings shut and latches on its own. Anchors are the manufacturer\'s, labeled and straight. Floor solid.' },
          { title: 'Controls, decals and the manual', body: 'Control box secure, e-stops intact, capacity and wind decals readable, manual for this model in the box.' }
        ],
        narration: 'Five places defects hide on a boom: the structure, the hydraulics, the tires, the platform, and the controls, decals and manual. Open each one.',
        sb: { visual: 'Accordion with small icons per zone.', search: 'boom lift inspection points', build: 'Rise: Accordion block (5 items).' } },

      { type: 'video', media: 'vid_m3', caption: 'Pre-start inspection walkthrough',
        watchFor: 'Watch the order: walk it first, then function-test from the ground controls, then from the platform.',
        narration: 'Watch the order here. Walk it first, then function test from the ground controls, then from the platform.' },

      { type: 'callout', variant: 'warning', title: 'Found something? Tag it out, don\'t work around it',
        body: 'Lower and stow it. Key out. Hang a DO NOT OPERATE tag with the date, defect and your name. Tell your supervisor and the rental company. Only a qualified mechanic puts it back in service.',
        narration: 'Found something? Lower it and stow it. Take the key. Hang a do-not-operate tag with the date, the defect and your name. Tell your supervisor and the rental company. Only a qualified mechanic puts it back in service.' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm3-l3', title: 'Inspection walk: the scissor lift', minutes: 8, blocks: [
      { type: 'quote', speaker: 'vic', mood: 'serious',
        text: 'Scissors don\'t get a pass because they\'re indoors and slow. My guys ride them eight hours a day under that duct.',
        narration: 'Scissors don\'t get a pass because they\'re indoors and slow. My guys ride them eight hours a day under that duct.' },

      { type: 'hotspot', id: 'm3-hs-scissor', scene: 'scissor-inspect', title: 'Inspection walk: 26-ft electric scissor',
        intro: 'Dee\'s about to take this scissor up to the sprinkler main. Tap every defect. Two things are exactly right. Find five, then rank the three worst.',
        timeLimit: 90, minFind: 5, rank: true,
        hazards: ['sc-arm-crack', 'sc-gate-broken', 'sc-rail-pin-missing', 'sc-pothole-guard', 'sc-controls-loose', 'sc-deck-pin', 'sc-charger-cord'],
        narration: 'Dee\'s about to take this scissor up to the sprinkler main. Tap every defect. Two things are exactly right. Find five, then rank the three worst.',
        sb: { visual: 'Illustrated scene assets/art/scene-scissor-inspect.svg (1600×900); regions from content/scenes.js \'scissor-inspect\'.', search: 'n/a (custom illustration)',
              build: 'Storyline: one slide, 7 hotspots + 2 decoys. Variable M3_ScissorFound. 90 s timer. Found state + why/fix/cite layer per hotspot. Rank layer when ≥ 5 found or time ends.' } },

      { type: 'cards', title: 'Myth or field truth: scissor lifts', mode: 'myth',
        cards: [
          { front: 'Scissors are scaffolds, so the rules are softer.', back: 'Scaffold rules still mean inspection before each shift and complete guardrails. Different rule book, same standard of care.', verdict: 'myth', cite: '1926.451(f)(3); 1926.451(g)' },
          { front: 'On a scissor, the guardrails are your fall protection.', back: 'Right. That\'s why a missing pin or a gate that won\'t latch takes the machine out of service.', verdict: 'truth', cite: '1926.451(g)(1)' },
          { front: 'A bolt from the gang box will do for a missing rail pin.', back: 'Only the manufacturer\'s pin. A bolt can back out or shear, and nobody checks it again.', verdict: 'myth', cite: 'Manufacturer manual' },
          { front: 'If the pothole bars don\'t drop, it just won\'t drive elevated. No big deal.', back: 'Those bars are what keep a wheel out of a dip at height. Get it repaired before use.', verdict: 'myth', cite: 'ANSI/SAIA A92.22' }
        ],
        narration: 'Four things you\'ll hear about scissor lifts. Flip each card and decide: myth or field truth.',
        sb: { visual: 'Four flip cards, myth/truth stamp on the back.', search: 'scissor lift guardrail', build: 'Rise: Flashcard grid (4). Storyline alt: flip states.' } },

      { type: 'sequence', id: 'm3-seq-prestart', title: 'Put the pre-start in order',
        prompt: 'Same order for a boom or a scissor. Drag the steps into the order you\'d do them.',
        items: [
          'Manual on board and right model; decals readable; inspections current',
          'Walk around the machine: structure, pins, welds',
          'Fluids, leaks, tires and wheels',
          'Guardrails, gate and platform floor',
          'Fall protection anchors (boom lifts)',
          'Function test from the ground controls, including e-stop and emergency lowering',
          'Function test from the platform controls',
          'Check the workplace: ground, overhead, power lines, wind, traffic'
        ],
        fb: 'Paperwork first, eyes on the machine next, then the ground controls (the ones you\'ll use in a rescue), then the platform, then the place you\'ll work.',
        narration: 'Same order for a boom or a scissor. Put the pre-start steps in the order you\'d do them.',
        sb: { visual: 'Eight draggable step tiles with small icons.', search: 'checklist icons', build: 'Storyline: drag-and-drop sequence (8 items) or Rise Sorting activity. Submit → correct/incorrect layer with the fb text.' } },

      { type: 'callout', variant: 'tip', title: 'Charging is part of the inspection',
        body: 'Check the charger cord and plug the same way you\'d check an extension cord. Frayed or taped: unplug, tag it, get a replacement. Never drive over the cord.',
        narration: 'Charging is part of the inspection. Check the charger cord and plug like you\'d check an extension cord. Frayed or taped, unplug it, tag it, get a new one. And never drive over it.' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm3-l4', title: 'Function test, scheduled inspections and familiarization', minutes: 10, blocks: [
      { type: 'text', heading: 'Ground controls first',
        body: ['Test from the ground before anyone goes up: e-stop, each function, emergency lowering. The lower controls can override the upper ones. That\'s how you get someone down who can\'t do it themselves.',
               'Then test again from the platform: enable switch, every function, e-stop, horn, brakes.'],
        narration: 'Test from the ground before anyone goes up. E-stop, each function, emergency lowering. The lower controls can override the upper controls. That\'s how you get somebody down who can\'t do it themselves. Then test again from the platform. Enable switch, every function, e-stop, horn, brakes.' },

      { type: 'callout', variant: 'receipt', cite: '1926.453(b)(2)(ix)',
        body: 'Boom lifts have platform and lower controls; the lower controls must be able to override the upper ones. Don\'t run lower controls without the platform\'s permission, except in an emergency.',
        narration: 'The receipt. Boom lifts have platform and lower controls, and the lower controls must be able to override the upper ones. Don\'t run them without the platform\'s permission, except in an emergency.' },

      { type: 'table', title: 'Three inspections, three owners',
        headers: ['Inspection', 'Who', 'When'],
        rows: [
          ['Pre-start', 'Operator', 'Before each shift, before use'],
          ['Frequent', 'Qualified mechanic', 'Every 3 months or 150 hours, whichever comes first; and before returning a machine out of service over 3 months'],
          ['Annual', 'Qualified mechanic', 'No later than 13 months after the last annual']
        ],
        note: 'You do the first one. You check the decals for the other two. Overdue means it doesn\'t run. Source: ANSI/SAIA A92.22 and manufacturer manuals.',
        narration: 'Three inspections, three owners. You do the pre-start, every shift. A qualified mechanic does the frequent inspection every three months or a hundred fifty hours, whichever comes first, and the annual, no later than thirteen months after the last one. You check the decals. Overdue means it doesn\'t run.',
        sb: { visual: 'Three-row table, icons for operator / mechanic.', search: 'maintenance inspection icon', build: 'Rise: Table block. Note row as caption.' } },

      { type: 'dialogue', title: 'Owen walks Dee through familiarization',
        lines: [
          { speaker: 'owen', text: 'Before you run this one: manual lives in this tube. Load chart\'s on the deck decal: two people indoors, one outdoors.' },
          { speaker: 'dee', text: 'I had a two-minute walk-through on a different scissor last week.' },
          { speaker: 'owen', text: 'Different model, different controls. Here\'s the enable switch, here\'s the e-stop, here\'s the emergency lowering valve at the base.' },
          { speaker: 'dee', text: 'And the tilt alarm?' },
          { speaker: 'owen', text: 'Sounds and cuts lift and drive if you\'re off level. Don\'t fight it. Now show me, start to finish.' }
        ],
        narration: 'Before you run this one, the manual lives in this tube. Load chart is on the deck decal: two people indoors, one outdoors. I had a two-minute walk-through on a different scissor last week. Different model, different controls. Here\'s the enable switch, here\'s the e-stop, here\'s the emergency lowering valve at the base. And the tilt alarm? It sounds and cuts lift and drive if you\'re off level. Don\'t fight it. Now show me, start to finish.',
        sb: { visual: 'Owen and Dee avatars beside the scissor; chat bubbles.', search: 'rental technician explaining scissor lift controls', build: 'Storyline: click-to-advance dialogue slide.' } },

      { type: 'checklist', id: 'm3-familiar', title: 'Familiarization: before you run a make or model for the first time',
        items: [
          'I know where the manuals are stored, and they\'re on the machine',
          'I know what each control and indicator does, at the platform and at the ground',
          'I can find and use the emergency stop and emergency lowering',
          'I know the rated load, people limit and wind rating (indoor vs. outdoor)',
          'I know this model\'s safety devices: tilt alarm, load sensing, pothole bars, enable switch',
          'I\'ve run it under supervision long enough to be comfortable'
        ],
        narration: 'Familiarization, before you run a make or model for the first time. Tick off what you could do on your machine right now.',
        sb: { visual: 'Interactive tick list.', build: 'Rise: Checklist (interactive). Storyline: checkboxes, local only.' } },

      { type: 'callout', variant: 'note', title: 'Familiarization is not the practical evaluation',
        body: 'This course is the theory. You still need hands-on training and a signed practical evaluation to be authorized, then familiarization on each make and model you run.',
        cite: 'ANSI/SAIA A92.24; 1926.453(b)(2)(ii)',
        narration: 'Familiarization isn\'t the practical evaluation. This course is the theory. You still need hands-on training and a signed practical evaluation to be authorized, then familiarization on each make and model you run.' },

      { type: 'checkreview', id: 'm3-sheet-review', title: 'Find what\'s wrong with this pre-start sheet',
        intro: 'Here\'s the pre-start sheet from the atrium scissor yesterday, November 28. Four entries shouldn\'t have been signed off. Tap each one.',
        columns: ['Item', 'Result', 'Operator\'s note'],
        rows: [
          { cells: ['Manual on board, right model', '✓', 'In the tube, matches the serial plate'] },
          { cells: ['Capacity decal', '✓', 'Faded, can read most of it'],
            error: { text: 'If you can only read "most" of the capacity decal, nobody can check the load against it. Get a replacement decal before use.', cite: '1926.453(b)(2)(vi); manufacturer manual' } },
          { cells: ['Annual inspection decal', '✓', 'Last annual 08/2025'],
            error: { text: 'August 2025 to November 2026 is 15 months. The annual is due within 13. Overdue: it doesn\'t run.', cite: 'ANSI/SAIA A92.22' } },
          { cells: ['Tires, wheels, leaks', '✓', 'Dry underneath'] },
          { cells: ['Entry gate', '✓', 'Sticks, wired it shut'],
            error: { text: 'A gate that has to be wired shut is a broken guardrail. Tag it out until it closes and latches on its own.', cite: '1926.451(g)(4)' } },
          { cells: ['Ground controls function test', '—', 'Skipped, ground key missing; platform controls fine'],
            error: { text: 'No ground test, no ground key: nobody can bring the platform down from below in an emergency. Find the key and test before use.', cite: '1926.451(f)(3); manufacturer manual' } },
          { cells: ['Platform controls and e-stop', '✓', 'All functions, e-stop stops everything'] },
          { cells: ['Tilt alarm', '✓', 'Sounds at power-up self-test'] }
        ],
        findCount: 4,
        narration: 'Here\'s yesterday\'s pre-start sheet from the atrium scissor. Four entries shouldn\'t have been signed off. Tap each one.',
        sb: { visual: 'Clipboard-style pre-start sheet; flagged rows get a red margin mark.', search: 'inspection checklist clipboard', build: 'Storyline: each row a button with Selected state; Submit compares to 4 error rows (Row2, Row3, Row5, Row6). Feedback layer lists misses with reasons.' } },

      { type: 'download', title: 'MEWP pre-start inspection checklist', file: 'jobaids/pre-start-inspection-checklist.html', pdf: 'jobaids/pdf/pre-start-inspection-checklist.pdf',
        desc: 'Front: boom lift. Back: scissor lift. Paperwork, walkaround, platform, function test, workplace, tag-out record. Clipboard-ready.',
        sb: { build: 'Rise: Attachment block or Button linking to the PDF in the LMS package.' } },

      { type: 'callout', variant: 'monday', title: 'Monday',
        body: 'Before your first lift Monday, open the manual box on the machine you\'ll run. Manual there? Right model? Annual decal under 13 months? If any answer is no, it\'s a conversation before it\'s a lift.',
        narration: 'Monday. Before your first lift, open the manual box on the machine you\'ll run. Is the manual there? Is it the right model? Is the annual decal under thirteen months? If any answer is no, that\'s a conversation before it\'s a lift.' }
    ] }
  ],

  kc: { title: 'Knowledge check: pre-start inspection and familiarization', questions: [
    { id: 'm3-kc1', question: 'During the walkaround you see a drip at a hydraulic fitting and a small puddle under the turntable. What do you do?', options: [
      { text: 'Tag the machine out of service and report it for repair', correct: true, fb: 'Right. A leak at the walkaround can let go under load.' },
      { text: 'Top off the hydraulic tank and keep an eye on it', correct: false, fb: 'Topping off hides the problem. The fitting still fails.' },
      { text: 'Use it today, report it at the end of the shift', correct: false, fb: 'Defects found at pre-start keep the machine on the ground.' }],
      explain: 'Defects found during the pre-start take the MEWP out of service until a qualified mechanic repairs it.', cite: 'ANSI/SAIA A92.22; 1926.453(b)(2)(i)' },
    { id: 'm3-kc2', question: 'Why do you function-test the ground controls before the platform controls?', options: [
      { text: 'They can override the platform controls, which is how you lower someone who can\'t do it themselves', correct: true, fb: 'Right. They\'re your rescue controls.' },
      { text: 'The platform controls won\'t work until the ground test is done', correct: false, fb: 'Not the reason. They\'re the controls you\'ll need in an emergency.' },
      { text: 'It doesn\'t matter which you test first', correct: false, fb: 'It matters: ground controls are your rescue path, so you prove them before anyone goes up.' }],
      explain: 'Lower controls must be able to override the upper controls; testing them first proves your rescue path.', cite: '1926.453(b)(2)(ix)' },
    { id: 'm3-kc3', question: 'The annual inspection decal on a boom says 09/2025. Today is November 2026. Can you use it?', options: [
      { text: 'No. 14 months is past the 13-month limit', correct: true, fb: 'Right. Overdue means it stays down until it\'s inspected.' },
      { text: 'Yes. Annual means once a calendar year', correct: false, fb: 'The limit is 13 months after the last annual.' },
      { text: 'Yes, if the pre-start passes', correct: false, fb: 'A pre-start doesn\'t replace the annual by a qualified mechanic.' }],
      explain: 'Annual inspections are due no later than 13 months after the previous annual.', cite: 'ANSI/SAIA A92.22' },
    { id: 'm3-kc4', question: 'On a scissor lift, a fold-down rail pin is missing. What\'s the fix?', options: [
      { text: 'Tag it out until the manufacturer\'s pin is replaced', correct: true, fb: 'Right. The guardrail is the fall protection on a scissor.' },
      { text: 'Put a bolt in it for today', correct: false, fb: 'Only the manufacturer\'s part. Bolts back out.' },
      { text: 'Have the occupant tie off to the rail instead', correct: false, fb: 'Tying to a broken rail doesn\'t fix the rail.' }],
      explain: 'On scissor lifts (treated as mobile scaffolds), complete guardrails are the required fall protection; damaged parts are repaired before use.', cite: '1926.451(g)(4); 1926.451(f)(3)' }
  ] }
});
