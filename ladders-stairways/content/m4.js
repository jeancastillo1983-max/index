/* ==========================================================================
   Module 4 — Inspect, tag out, train and stop work (15 min · Storyline + Rise)
   v2 (competent person level): the learner is the CP who inspects, removes, trains and stops work.
   Voice: Tasha (newly designated competent person), first person, peer to peer.
   Facts: docs/ladders-stairways/BUILD-SPEC.md §7 (1926.1053(a)(18)–(24), (b)(15)–(18), 1926.1060, 1926.501(b)(4)).
   ========================================================================== */
COURSE.addModule({
  id: 'm4', num: 4, title: 'Inspect, tag out, train and stop work', minutes: 15,
  build: 'Storyline + Rise',
  tagline: 'Your inspection, your tag, your training record, your call to stop.',
  hero: 'img_m4_hero',
  objectives: [
    'As the competent person, inspect portable ladders periodically and after any occurrence that could affect safe use, and decide: in service, or tagged "Do Not Use" and withdrawn until repaired to original design.',
    'Check a fixed ladder against the 24-ft climb rule and guard an open roof hatch.',
    'Deliver the crew\'s ladder and stairway training as a competent person on the five 1926.1060 topics, keep the record, and retrain when needed.',
    'Use your authority to stop or correct unsafe access, including a subcontractor\'s crew, when the schedule is pushing.'
  ],
  citations: ['29 CFR 1926.32(f)', '29 CFR 1926.1053(b)(15)', '29 CFR 1926.1053(b)(16)–(18)', '29 CFR 1926.1053(a)(8)', '29 CFR 1926.1053(a)(12)', '29 CFR 1926.1053(a)(18)–(19)', '29 CFR 1926.1053(a)(24)',
              '29 CFR 1926.501(b)(4)', '29 CFR 1926.1060(a)–(b)', 'ANSI A14 duty ratings'],
  jobAids: [
    { title: 'CP ladder inspection checklist + tag-out log', file: 'jobaids/ladder-pre-use-inspection.html', pdf: 'jobaids/pdf/ladder-pre-use-inspection.pdf',
      desc: 'Your periodic and after-occurrence inspection: remove-if criteria for step and extension ladders, the four tag-out steps, a Do Not Use tag, and the inspection and tag-out log.' },
    { title: 'Crew training record + 10-minute talk', file: 'jobaids/ladder-talk-training-record.html', pdf: 'jobaids/pdf/ladder-talk-training-record.pdf',
      desc: 'The talk you give as the competent person, covering all five 1926.1060 topics, plus the training record and the retraining triggers.' },
    { title: 'Field verification sign-off', file: 'jobaids/field-verification-signoff.html', pdf: 'jobaids/pdf/field-verification-signoff.pdf',
      desc: 'The seven competent person tasks your safety manager observes on site before you are designated.' }
  ],

  lessons: [
    /* ------------------------------------------------------------------ */
    { id: 'm4-l1', title: 'Decide first: your periodic inspection', minutes: 6, blocks: [
      { type: 'hero', kicker: 'Module 4 · Inspect, tag out, train, stop work', title: 'Your inspection, your call',
        text: 'Friday, 6:50 a.m. Ten ladders on the Level 1 rack, and I\'m the competent person who signs the log. You sort them.',
        media: 'img_m4_hero',
        narration: 'Module four. Friday, ten to seven. My periodic inspection of the ladder rack in the Level 1 lobby. Ten ladders, and the crews pick them up at seven. I\'m the competent person, so whatever I sign, they climb. You sort them first.',
        sb: { visual: 'Banner photo: ladders on a jobsite rack, or worker inspecting a ladder (PPE on).', search: 'construction ladder inspection worker', build: 'Rise banner block.' } },

      { type: 'sort', id: 'm4-sort-rack', title: 'Your periodic inspection: in service or tag it out?',
        prompt: 'You\'re the competent person. Tap each ladder, then tap your call. Two minutes, same as I had.',
        buckets: [
          { id: 'in', label: 'In service', hint: 'Safe to climb today' },
          { id: 'out', label: 'Tag it out', hint: '"Do Not Use", off the rack' }
        ],
        items: [
          { text: '8 ft fiberglass stepladder: Type IA label legible, spreaders lock, feet on', art: 'assets/art/equip-ladder-good.svg', bucket: 'in',
            fb: 'Good to go. Label readable, rated for the work, spreaders lock. That\'s what in service looks like.' },
          { text: '24 ft extension ladder: one rung cracked through near the rail', art: 'assets/art/equip-ladder-broken-rung.svg', bucket: 'out',
            fb: 'Broken rung is a structural defect. Tag it "Do Not Use" and pull it now. 1926.1053(b)(16).' },
          { text: '6 ft stepladder: front side rail split along the grain', art: 'assets/art/equip-ladder-split-rail.svg', bucket: 'out',
            fb: 'A split rail is named in the rule. Tag it, pull it. Tape doesn\'t restore the design. 1926.1053(b)(16).' },
          { text: '20 ft extension ladder: one swivel foot missing, rail end bare', art: 'assets/art/equip-ladder-missing-foot.svg', bucket: 'out',
            fb: 'A missing foot is a faulty component: the ladder skates on slab. Tag it out until the maker\'s part is on.' },
          { text: '16 ft extension ladder: side rail bent where it was run over', art: 'assets/art/equip-ladder-bent-rail.svg', bucket: 'out',
            fb: 'Bent rails don\'t carry rated load. Don\'t bend it back. Tag it and remove it.' },
          { text: '6 ft stepladder: spreader bar rivet loose, won\'t lock open', art: 'assets/art/equip-step-loose-spreader.svg', bucket: 'out',
            fb: 'A stepladder needs a working spreader or locking device. If it won\'t lock, it folds. 1926.1053(a)(8).' },
          { text: '10 ft stepladder: duty label worn off, nobody knows the rating', art: 'assets/art/equip-ladder-no-label.svg', bucket: 'out',
            fb: 'No label, no rating. You can\'t prove it holds the worker plus tools. Tag it out; ask the maker for a replacement label.' },
          { text: 'Wood ladder painted solid blue, both rails', art: 'assets/art/equip-ladder-paint.svg', bucket: 'out',
            fb: 'Opaque paint hides cracks and rot. Wood ladders get labels on one face only. Tag it out. 1926.1053(a)(12).' },
          { text: '8 ft stepladder: drywall mud caked on three steps, otherwise sound', art: 'assets/art/equip-ladder-mud.svg', bucket: 'in',
            fb: 'Trick one. Mud is a slipping hazard, not a defect. Scrape it clean, then it goes back in service. 1926.1053(b)(2).' },
          { text: 'Aluminum extension ladder: rung joints white and pitted with corrosion', art: 'assets/art/equip-ladder-corroded.svg', bucket: 'out',
            fb: 'Corroded components are on the defect list. Pitted joints fail under load. Tag it out. 1926.1053(b)(16).' }
        ],
        narration: 'You\'re the competent person doing the periodic inspection. Tap each ladder, then tap your call. In service, or tag it out. Two minutes, same as I had.',
        sb: { visual: 'Ten ladder illustrations (assets/art/equip-*.svg, 400×300) as cards; two buckets styled as the rack and a red tag bin.', search: 'ladder inspection damaged rung', build: 'Storyline drag-and-drop: 10 drag items, 2 drop targets (In service / Tag it out); per-item feedback layer with cite. Rise alternative: Sorting activity.' } },

      { type: 'callout', variant: 'note', title: 'The one that fooled most people',
        body: 'Mud on the steps. It looks the worst and it\'s the only ugly one that goes back on the rack, after you scrape it. The paint job looks the best and it\'s the one hiding cracks.',
        narration: 'The one that fooled most people: the mud. It looks the worst and it\'s the only ugly one that goes back on the rack, after you scrape it. The painted wood ladder looks the best, and it\'s the one hiding the cracks.' },

      { type: 'dialogue', title: 'Ray and the split rail',
        lines: [
          { speaker: 'ray', text: 'Don\'t tag that. Wrap the rail in duct tape and it\'s good for the rest of the job.' },
          { speaker: 'tasha', text: 'Tape doesn\'t put the strength back. It just hides the crack from the next guy.' },
          { speaker: 'ray', text: 'That stepladder\'s older than Dee. Never let me down.' },
          { speaker: 'tasha', text: 'Then it\'s had a good run. Tag goes on, it goes in the truck, and you get the new one off the trailer.' }
        ],
        narration: 'Don\'t tag that. Wrap the rail in duct tape and it\'s good for the rest of the job. Tape doesn\'t put the strength back. It just hides the crack from the next guy. That stepladder\'s older than Dee. Never let me down. Then it\'s had a good run. Tag goes on, it goes in the truck, and you get the new one off the trailer.',
        sb: { visual: 'Ray and Tasha avatars at the ladder rack; chat bubbles.', search: 'older construction foreman; female construction worker', build: 'Storyline dialogue slide, click to advance.' } },

      { type: 'process', title: 'Tag-out: four steps, right now',
        steps: [
          { title: '1. Mark it', body: 'Tag it "Do Not Use" or mark it so anyone can see it\'s defective. Do it the minute you find it, not at break.' },
          { title: '2. Pull it', body: 'Off the rack, off the floor, out of reach. A tagged ladder leaning by the door gets borrowed.' },
          { title: '3. Tell the CP', body: 'The competent person logs it and decides: repair or destroy. Crews need a replacement before 7:00.' },
          { title: '4. Repair right, or destroy', body: 'A repair must restore the ladder to its original design. If the maker\'s parts can\'t do that, cut it up so it never comes back.' }
        ],
        narration: 'Tag-out is four steps, and they happen right now. Mark it. Pull it out of reach. Tell the competent person. Then repair it back to original design with the maker\'s parts, or destroy it so it never sneaks back onto the rack.',
        sb: { visual: 'Four step cards; red "DO NOT USE" tag graphic on step 1.', search: 'do not use tag ladder', build: 'Rise Process block, 4 steps.' } },

      { type: 'callout', variant: 'receipt', title: 'The receipt', cite: '1926.1053(b)(16); (b)(18)',
        body: 'Portable ladders with structural defects (broken or missing rungs or steps, broken or split rails, corroded or faulty parts) are immediately marked or tagged "Do Not Use" and withdrawn until repaired. Repairs restore original design.',
        narration: 'Portable ladders with structural defects are immediately tagged or marked and withdrawn until repaired. And a repair has to restore the original design.' },

      { type: 'mcq', id: 'm4-mcq-occurrence',
        question: '10:20 a.m. Nate radios: a scissor lift backed into the 24 ft extension ladder at the mezzanine. "Looks fine. My guy\'s going back up." Your call?',
        options: [
          { text: 'Stop the climb. You inspect it now, before anyone uses it, and log what you find', correct: true, fb: 'Right. A strike is exactly the kind of occurrence that triggers your inspection. "Looks fine" from across the floor isn\'t one.' },
          { text: 'Fine if Nate\'s guy checks it himself first', correct: false, fb: 'A user check is good, but after an occurrence the competent person inspects it.' },
          { text: 'Let them finish today; it\'s on the Friday inspection list', correct: false, fb: 'The rule is periodic and after any occurrence. Friday is too late for a ladder a lift just hit.' }
        ],
        explain: 'A competent person inspects ladders for visible defects periodically and after any occurrence that could affect their safe use. A vehicle strike is that occurrence.',
        cite: '1926.1053(b)(15)',
        narration: 'Ten twenty. Nate radios. A scissor lift backed into the extension ladder at the mezzanine. He says it looks fine and his guy is going back up. What\'s your call?',
        sb: { visual: 'Radio call graphic with Nate avatar; ladder at mezzanine with lift in background.', build: 'Storyline pick-one, feedback layers per option with cite.' } },

      { type: 'checkreview', id: 'm4-log-review', title: 'Find what last month\'s log missed',
        intro: 'This is the Riverside ladder log from the last periodic inspection. Three entries have a problem. Tap each row you wouldn\'t sign.',
        columns: ['Date', 'Ladder / ID', 'Inspected by', 'Result', 'Notes'],
        rows: [
          { cells: ['10/30/2026', 'Step S-04, 8 ft, Type IA', 'Tasha (CP)', 'Pass', 'Spreaders lock, feet good'] },
          { cells: ['10/30/2026', 'Ext E-02, 24 ft', 'Tasha (CP)', 'Pass', 'Small crack in 6th rung, monitor'],
            error: { text: 'A cracked rung is a structural defect. "Monitor" means somebody climbs it tomorrow. Tag it and pull it.', cite: '1926.1053(b)(16)' } },
          { cells: ['10/30/2026', 'Step S-09, 6 ft', 'Tasha (CP)', 'Removed', 'Split rail; tagged, destroyed'] },
          { cells: ['10/30/2026', 'Ext E-05, 20 ft, aluminum', 'Tasha (CP)', 'Pass', 'Assigned to electrical, Level 4 panels'],
            error: { text: 'Sound ladder, wrong job. Near exposed energized parts the side rails must be nonconductive. Swap it for fiberglass.', cite: '1926.1053(b)(12)' } },
          { cells: ['10/30/2026', 'Step S-11, 10 ft', 'Tasha (CP)', 'Pass', 'Back in service after it was run over by the scissor lift'],
            error: { text: 'After an occurrence like that, the CP inspects before it goes back. "Pass" with no findings noted doesn\'t show the check happened.', cite: '1926.1053(b)(15)' } },
          { cells: ['10/30/2026', 'Step S-12, 6 ft', 'Tasha (CP)', 'Pass', 'Mud cleaned off steps'] }
        ],
        findCount: 3,
        narration: 'Here\'s the Riverside ladder log from the last periodic inspection. Three entries have a problem. Tap each row you wouldn\'t sign.',
        sb: { visual: 'Clipboard-style table; flagged rows get a red margin mark.', build: 'Storyline: each row a button with Selected state; Submit compares to 3 error rows; feedback layer lists each miss with reason and cite.' } },

      { type: 'callout', variant: 'tip', title: 'Your inspection, on paper',
        body: 'Workers check their ladder before they climb. You inspect periodically and after anything that could affect it: a fall, a vehicle strike, a drop off the truck. Log every ladder, every finding, every tag. If it isn\'t written down, you can\'t show it happened.',
        cite: '1926.1053(b)(15)',
        narration: 'This one is yours. Workers check their ladder before they climb. On top of that, you inspect periodically, and after anything that could hurt the ladder: a fall, a lift running into it, a drop off the truck. Log every ladder, every finding, every tag. If it isn\'t written down, you can\'t show it happened.' },

      { type: 'video', media: 'vid_m4', caption: 'From CPWR, the Center for Construction Research and Training.',
        watchFor: 'Listen for which ladder problems show up most in construction falls. Most of them are things a 60-second check catches.',
        narration: `This one is from CPWR, the construction research center. Listen for which ladder problems keep showing up in construction falls. Most of them, a sixty-second check catches.`,
        sb: { visual: 'Embedded YouTube video with branded title-card poster.', search: 'n/a (web video)', build: 'Rise: Multimedia > Embed (YouTube). Storyline: Web Object.' } },
      { type: 'continue', label: 'Up to the roof hatch' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm4-l2', title: 'The fixed ladder to the roof hatch', minutes: 2, blocks: [
      { type: 'quote', speaker: 'marco', mood: 'calm',
        text: 'Roof inspector\'s coming at ten. The only way up is the fixed ladder to the hatch. You\'re the competent person: do I need a cage, or are we good?',
        narration: 'Roof inspector\'s coming at ten. The only way up is the fixed ladder to the hatch. You\'re the competent person. Do I need a cage, or are we good?' },

      { type: 'labeled', src: 'assets/art/m4-roof-hatch.svg',
        alt: 'Section view: a fixed steel ladder from the Level 4 floor up about 12 feet to an open roof hatch, with a hatch railing on the roof and side rails extending above the roof level.',
        markers: [
          { x: 50, y: 70, title: 'The climb: about 12 ft', body: 'Under 24 ft of climb, and the top isn\'t more than 24 ft above a lower level. No cage, well, ladder safety device or SRL required here.' },
          { x: 50, y: 18, title: 'Rails 42 in above the roof', body: 'Side rails extend 42 inches above the access level so you have something to hold stepping on and off. <cite>1926.1053(a)(24)</cite>' },
          { x: 75, y: 22, title: 'The open hatch is a hole', body: 'Open, it\'s a hole in the roof. Rail it with a hatch guardrail and self-closing gate, or close it once you\'re through. <cite>1926.501(b)(4)</cite>' },
          { x: 30, y: 88, title: 'Clear at the bottom', body: 'Keep the area at the foot clear. Nobody stores conduit under the roof ladder. <cite>1926.1053(b)(9)</cite>' }
        ],
        caption: 'Tap each marker.',
        narration: 'Tap through the roof ladder. About twelve feet of climb. Rails that run up past the roof. And the hatch itself, which is the part people forget.',
        sb: { visual: 'assets/art/m4-roof-hatch.svg with 4 markers.', search: 'fixed ladder roof hatch', build: 'Rise Labeled Graphic, 4 markers.' } },

      { type: 'callout', variant: 'receipt', title: 'The 24-foot rule', cite: '1926.1053(a)(18)–(19)',
        body: 'When the total climb on a fixed ladder is 24 feet or more, it needs a ladder safety device, or an SRL with rest platforms at least every 150 feet, or a cage or well with sections no longer than 50 feet. Shorter climbs with a top more than 24 feet above a lower level need protection too.',
        narration: 'Here\'s the rule. When the climb on a fixed ladder is twenty-four feet or more, it gets a ladder safety device, or a self-retracting lifeline with rest platforms, or a cage or well with sections no longer than fifty feet. And watch the second half: a short climb whose top sits more than twenty-four feet above a lower level needs protection too.' },

      { type: 'mcq', id: 'm4-mcq-hatch',
        question: 'The roof ladder climb is about 12 ft. Marco and the inspector go up at 10:00. What do you tell Marco, and what do you check before they climb?',
        options: [
          { text: 'Install a cage on the ladder before anyone uses it', correct: false, fb: 'A 12-foot climb doesn\'t trigger the 24-foot rule. The bigger exposure is up top.' },
          { text: 'The open hatch is guarded with a railing and gate, or closed behind them', correct: true, fb: 'Right. An open hatch is a hole in the roof. Guard it or close it. 1926.501(b)(4).' },
          { text: 'Nothing: fixed ladders are inspected by the building owner', correct: false, fb: 'During construction it\'s our ladder and our hatch. Check both.' }
        ],
        explain: 'The 24-foot fixed-ladder rule isn\'t triggered at 12 ft. The open roof hatch is still a hole that needs a guardrail or cover.',
        cite: '1926.1053(a)(19); 1926.501(b)(4)',
        narration: 'Twelve-foot climb. The inspector and Marco go up at ten. What\'s the one thing you check first?' },

      { type: 'continue', label: 'Train the crew' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm4-l3', title: 'Train the crew and keep the record', minutes: 4, blocks: [
      { type: 'text', heading: 'The trainer has to be a competent person. That\'s you.',
        body: ['Everyone who uses ladders and stairways gets trained, and Subpart X says the trainer is a competent person. Not the safety video, not the sub\'s office.',
               'You deliver it, you watch them do it, and you keep the record: name, date, topics covered, what you observed, your signature.'],
        cite: '1926.1060(a)(1)',
        narration: 'Here\'s the part you own. Everyone who uses ladders and stairways on this job gets trained, and the rule says the trainer is a competent person. Not a video, not the sub\'s office. You deliver it, you watch them do it, and you keep the record. Name, date, the topics, what you saw them do, and your signature.' },

      { type: 'accordion', title: 'The five topics, in plain words',
        items: [
          { title: '1. The fall hazards here', body: 'Our stairs, our ladders, our openings: Stair 2 pans, the mezzanine, the roof hatch. Not generic.' },
          { title: '2. The fall protection we use', body: 'How the stair rails, landing guardrails and hatch rail go up, get maintained and come down, and who does it.' },
          { title: '3. Build, use, place, carry', body: 'Picking the ladder, 1:4, 3 ft above, secured, level footing, face it, one hand always, nothing that throws your balance.' },
          { title: '4. Load ratings', body: 'Duty rating covers the worker, PPE, tools and material. Upchurch policy: Type I or better on our jobs; Type IA for anyone carrying material.' },
          { title: '5. The rules themselves', body: 'Subpart X: what the standard says, and that it\'s the minimum, not the goal.' }
        ],
        cite: '1926.1060(a)(1)(i)–(v)',
        narration: 'Five topics. The fall hazards on this site. The fall protection we use and how it goes up and comes down. How to pick, place, use and carry a ladder. Load ratings. And the standard itself.',
        sb: { build: 'Rise accordion, 5 rows.' } },

      { type: 'scenario', id: 'm4-crewtalk', title: 'The crew talk: 6:40 a.m., Level 1 lobby', scored: true,
        intro: 'You\'re the competent person training Dee and Jules, Nate\'s new hire. Ray is standing by the coffee. Make the calls.',
        start: 'c1',
        narration: 'Six forty a.m. You\'re the competent person, training Dee and Jules, Nate\'s new hire, on ladders and stairways. Ray\'s by the coffee, listening. Make the calls.',
        sb: { visual: 'Background: assets/art/m4-talk.svg (Tasha and crew at the ladder rack). Avatars per node speaker.', search: 'toolbox talk construction crew ladder', build: 'Storyline: 4 decision slides + 3 end slides. Number variable TalkScore (+choice score). Debrief slide lists each decision with score, area and cite.' },
        nodes: {
          c1: { speaker: 'ray', art: 'assets/art/m4-talk.svg',
            text: '"Tasha, they know how to climb a ladder. Sign the sheet and let\'s get to work."',
            choices: [
              { text: 'Keep it short but real: "Ten minutes. I want to see each of them set one up. Then they\'re yours."', next: 'c2', tone: 'good', score: 10, area: 'Training', cite: '1926.1060(a)',
                fb: 'You kept Ray on side and kept the training real. Ten minutes beats a signature.' },
              { text: 'Sign the sheet for both of them; you\'ll catch them on the floor later.', next: 'c2x', tone: 'bad', score: 0, area: 'Training', cite: '1926.1060(a)(1)',
                fb: 'A signed sheet with no training is a record of nothing. And Jules started today.' },
              { text: 'Hand them the access-plan card to read on break.', next: 'c2', tone: 'ok', score: 4, area: 'Training', cite: '1926.1060(a)(1)',
                fb: 'The card helps. It isn\'t training by a competent person.' }
            ] },
          c2x: { speaker: 'tasha',
            text: '8:15. Jules is on the top cap of a 6-foot stepladder on Level 2, reaching for a hanger wire. Nobody told Jules the top step is off-limits. What now?',
            choices: [
              { text: 'Get Jules down, swap to an 8-footer, and do the ten minutes now, right there.', next: 'c3', tone: 'ok', score: 5, area: 'Training', cite: '1926.1053(b)(13)',
                fb: 'Good recovery. The training happened, an hour and a near miss late.' },
              { text: 'Yell up to be careful and keep walking.', next: 'c3', tone: 'bad', score: 0, area: 'Training', cite: '1926.1053(b)(13)',
                fb: '"Be careful" isn\'t a fix. Get them down and get the right ladder.' }
            ] },
          c2: { speaker: 'tasha',
            text: 'You hand Jules a 20-foot extension ladder for the mezzanine. What do you have Jules show you?',
            choices: [
              { text: 'Set it at 1:4, rails 3 ft above the landing, tie the top, check the feet, then climb facing it with a hand always on.', next: 'c3', tone: 'good', score: 10, area: 'Use and placement', cite: '1926.1053(b)(1); (b)(5)(i)',
                fb: 'Watching them do it is how you know. Placement, securing and climbing in one demo.' },
              { text: 'Ask Jules if they\'ve used an extension ladder before.', next: 'c3', tone: 'ok', score: 4, area: 'Use and placement', cite: '1926.1060(a)(1)(iii)',
                fb: '"Yes" tells you nothing. Have them show you.' },
              { text: 'Explain the 1:4 rule, skip the demo; they\'ll figure out the rest.', next: 'c3', tone: 'ok', score: 3, area: 'Use and placement', cite: '1926.1060(a)(1)(iii)',
                fb: 'Half a lesson. Placement and climbing are learned by doing.' }
            ] },
          c3: { speaker: 'dee',
            text: '"I carry the box of fittings up in one hand. Is that a problem?"',
            choices: [
              { text: '"Yes. Hand line or a tool bag on your belt. Both hands free to climb, one hand on always."', next: 'c4', tone: 'good', score: 10, area: 'Climbing', cite: '1926.1053(b)(21)–(22)',
                fb: 'Clear answer, doable fix. No loads that throw your balance.' },
              { text: '"Only if it\'s heavy."', next: 'c4', tone: 'ok', score: 3, area: 'Climbing', cite: '1926.1053(b)(22)',
                fb: 'Weight isn\'t the only test. Anything that takes a hand or your balance is the problem.' },
              { text: '"Everybody does it. Just go slow."', next: 'c4', tone: 'bad', score: 0, area: 'Climbing', cite: '1926.1053(b)(21)–(22)',
                fb: 'That\'s how Dee learned it in the first place: watching the crew.' }
            ] },
          c4: { speaker: 'tasha',
            text: 'Two weeks later Nate\'s crew moves to Stair 2 work and starts using a rolling platform ladder. Jules is back on a stepladder top step. What do you do?',
            choices: [
              { text: 'Retrain: new equipment, new area, and Jules showed you the lesson didn\'t stick. Update the record.', next: 'endgood', tone: 'good', score: 10, area: 'Retraining', cite: '1926.1060(b)',
                fb: 'Right. Retrain as needed so the knowledge holds. New gear and a slip in practice are both triggers.' },
              { text: 'Write Jules up; they were already trained.', next: 'endok', tone: 'ok', score: 3, area: 'Retraining', cite: '1926.1060(b)',
                fb: 'Discipline doesn\'t teach. Retraining is required when they show they need it.' },
              { text: 'Nothing. Training is done once.', next: 'endbad', tone: 'bad', score: 0, area: 'Retraining', cite: '1926.1060(b)',
                fb: 'Retraining is part of the rule, not an extra.' }
            ] },
          endgood: { end: true, outcome: 'good', title: 'Trained, shown, recorded.',
            text: 'Ten minutes, a demo, a record, and a retrain when it slipped. Check your scorecard, then fill in the training record for real.', cite: '1926.1060' },
          endok: { end: true, outcome: 'ok', title: 'Trained, mostly.',
            text: 'The talk happened, but a gap stayed open. Check the scorecard for the calls that cost points.', cite: '1926.1060' },
          endbad: { end: true, outcome: 'bad', title: 'A signature, not training.',
            text: 'The crew learned ladders the way Dee did: by copying. Check the scorecard and replay the talk.', cite: '1926.1060' }
        } },

      { type: 'callout', variant: 'tip', title: 'Retrain when…',
        body: 'Someone shows you they don\'t have it (top step, one-handed carry, leaned stepladder). The site or the equipment changes (new stair, platform ladder, fixed ladder). A new sub crew shows up. Retraining is "as necessary": you decide, and you add it to the record.',
        cite: '1926.1060(b)',
        narration: 'Retrain when someone shows you they don\'t have it, when the site or the equipment changes, or when a new sub crew shows up. The rule says as necessary. That makes it your call, and your record.' },

      { type: 'toolbox', id: 'm4-toolbox', title: 'Ladder talk builder: ten minutes Monday',
        stories: [
          { id: 'topcap', label: 'Jules on the top cap', text: 'Jules\'s first morning, Nate\'s guy was on the top cap of a 6-foot stepladder reaching for a hanger wire. Nobody had told Jules the top two are off-limits. An 8-footer was on the rack the whole time.' },
          { id: 'pans', label: 'Dee on the empty pans', text: 'Dee carried studs up Stair 2 before the pans were filled. Toe caught the pan lip, studs went one way, Dee went the other, and the rail on that side was down for a delivery. She caught the stringer.' },
          { id: 'panel', label: 'Rosa and the aluminum ladder', text: 'An aluminum extension ladder got set beside an open panel on Level 4. Rosa stopped it before anyone climbed. Fiberglass is on the trailer for exactly this.' }
        ],
        hazards: [
          { id: 'setup', label: 'Extension ladder setup', text: 'One out for every four up, rails 3 feet past the landing, top tied, feet on solid level floor, nothing parked at the base or in front of a door.' },
          { id: 'step', label: 'Stepladder rules', text: 'Fully open, spreaders locked. Never on the top cap or top step, never folded and leaned. If you\'re reaching, get a taller ladder.' },
          { id: 'stairs', label: 'Stairs and pans', text: 'No foot traffic on unfilled pans unless wood is fitted to the top of each pan. Four risers or 30 inches gets a stair rail on every open side and a handrail.' },
          { id: 'inspect', label: 'Inspect and tag out', text: 'Check it before you climb. Cracked rung, split rail, missing foot, loose spreader: tag it Do Not Use, pull it, tell me.' }
        ],
        commitments: [
          { id: 'c1', label: 'Show me, don\'t tell me', text: 'Starting today: nobody new climbs until they\'ve set up a ladder in front of me.' },
          { id: 'c2', label: 'Both hands free', text: 'Starting today: material goes up on a hand line or in a belt bag. Hands are for the ladder.' },
          { id: 'c3', label: 'Tag it on the spot', text: 'Starting today: a bad ladder gets a Do Not Use tag the minute it\'s found, and goes in the truck.' },
          { id: 'c4', label: 'Right ladder, right height', text: 'Starting today: if you\'re reaching from the top step, stop and get the taller ladder. I\'ll make sure there is one.' }
        ],
        narration: 'Last tool. Ten minutes, three parts: a story, a hazard, a commitment. Pick one of each and the builder writes your talk. Read it out loud once before you give it.',
        sb: { visual: 'Three columns of choice chips; script appears on a clipboard with copy button.', search: 'toolbox talk construction crew', build: 'Storyline: three pick-one sets → text variables Story, Hazard, Commitment; script layer concatenates them. Rise alt: download the talk template.' } },

      { type: 'commitment', id: 'm4-commitment', title: 'Your commitment card',
        prompt: 'What\'s the one ladder or stair habit you\'ll change, or enforce, on Monday?',
        examples: [
          'Nobody new climbs until they\'ve set up a ladder in front of me.',
          'No stepladder leaned against a wall on my floor. Ever.',
          'Tag bad ladders on the spot, and keep spares on the trailer.',
          'Material goes up on a hand line, not in my hand.',
          'Walk the stairs every morning: rails, handrails, landings, pans.'
        ],
        narration: 'One thing. What\'s the ladder or stair habit you\'ll change, or enforce, on Monday? Write it in your words and save the card where you\'ll see it.',
        sb: { visual: 'Card preview in brand colors with learner text, name and date; download as PNG.', build: 'Storyline: text entry → variable Commitment; card layer shows it. Rise alt: text entry + template download.' } },

      { type: 'continue', label: 'When the schedule pushes' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm4-l4', title: 'Stop work when the schedule pushes', minutes: 3, blocks: [
      { type: 'text', heading: 'Authority you use, or authority you lose',
        body: ['A competent person spots existing and predictable hazards and has the authority to take prompt corrective measures. Prompt means while people are exposed, not at the next meeting.',
               'Stopping the work is the tool. Offering the fastest safe way to restart is the skill.'],
        cite: '1926.32(f)',
        narration: 'Here\'s the definition you were designated under. A competent person spots existing and predictable hazards, and has the authority to take prompt corrective measures. Prompt means while people are exposed, not at the next meeting. Stopping the work is the tool. Offering the fastest safe way to restart is the skill.' },

      { type: 'scenario', id: 'm4-stopwork', title: '2:30 p.m.: the board count',
        intro: 'Marco needs Level 3 hung by Monday for the owner walk. Nate\'s crew is behind. You walk up to Stair 2.',
        start: 's1',
        narration: 'Two thirty. Marco needs Level 3 hung by Monday for the owner walk, and Nate\'s crew is behind. You walk up to Stair 2.',
        sb: { visual: 'Stair 2 illustration (assets/art/scene-stair.svg) as background; Nate and Marco avatars per node.', search: 'construction foreman stop work', build: 'Storyline: 2 decision slides + 3 end slides; feedback layers with cite.' },
        nodes: {
          s1: { speaker: 'nate', art: 'assets/art/scene-stair.svg',
            text: 'Four of Nate\'s guys are carrying board up Stair 2. The pans are empty and the stair rail on the open side is down. Nate: "Two hours and we\'re done. Don\'t do this to me."',
            choices: [
              { text: 'Stop the carry now. Offer the fix: wood in the pans and the rail back up, about 40 minutes with my crew helping. Then they finish.', next: 's2', tone: 'good',
                fb: 'You stopped the exposure and handed Nate a restart time. That\'s prompt corrective action, not a lecture.', cite: '1926.32(f); 1926.1052(b)(1); 1926.1052(c)(1)' },
              { text: 'Let them finish the two hours but tell them to stay away from the open side.', next: 'endbad', tone: 'bad',
                fb: 'Two more hours of people carrying board on empty pans next to an open side. "Stay away" isn\'t a rail.', cite: '1926.1052(b)(1)' },
              { text: 'Tell Nate it\'s his crew and his call, and write it up for the safety manager.', next: 'endbad', tone: 'bad',
                fb: 'It\'s your site and your designation. A sub\'s crew on your stairway is your call.', cite: '1926.32(f)' }
            ] },
          s2: { speaker: 'marco',
            text: 'Marco calls: "Nate says you shut down Stair 2. We can\'t lose the afternoon."',
            choices: [
              { text: '"Forty minutes, not the afternoon. Wood in the pans, rail back up, then they carry. If someone goes down that stair, we lose the week."', next: 'endgood', tone: 'good',
                fb: 'Right argument for Marco: a short, planned stop versus an incident that stops the job.', cite: '1926.32(f)' },
              { text: 'Back down: "OK, they can finish, just this once."', next: 'endok', tone: 'ok',
                fb: 'Once is how the hundred times starts. Hold the stop and give Marco the time.', cite: '1926.1052(b)(1)' }
            ] },
          endgood: { end: true, outcome: 'good', title: 'Stopped, fixed, restarted.',
            text: 'Forty minutes later the pans have wood and the rail is up. Nate\'s crew finishes by six. You log the stop and the fix.', cite: '1926.32(f)' },
          endok: { end: true, outcome: 'ok', title: 'Stopped, then given back.',
            text: 'You found it and you said it, then gave it back under pressure. Next time, give Marco the restart time first.', cite: '1926.32(f)' },
          endbad: { end: true, outcome: 'bad', title: 'Seen, and left.',
            text: 'Nothing changed on that stair. The competent person saw it and the crew kept climbing. Replay and use your authority.', cite: '1926.32(f)' }
        } },

      { type: 'callout', variant: 'monday', title: 'Monday',
        body: 'Run your periodic inspection on the ladder rack and fill in the log. Give the ten-minute talk at the 6:30 huddle, watch each person set a ladder up, and complete the training records. Carry the field verification sheet so your safety manager can sign tasks as you do them.',
        narration: 'Monday: run your periodic inspection on the rack and fill in the log. Give the ten-minute talk at the huddle, watch each person set one up, and complete the training records. And carry the field verification sheet, so your safety manager can sign tasks as you do them.' },

      { type: 'download', title: 'CP ladder inspection checklist + tag-out log', desc: 'Periodic and after-occurrence inspection, remove-if criteria, the four tag-out steps, a Do Not Use tag, and the log.',
        file: 'jobaids/ladder-pre-use-inspection.html', pdf: 'jobaids/pdf/ladder-pre-use-inspection.pdf',
        narration: 'Download the inspection checklist and tag-out log.' },
      { type: 'download', title: 'Crew training record + 10-minute talk', desc: 'The talk covering all five 1926.1060 topics, the training record, and the retraining triggers.',
        file: 'jobaids/ladder-talk-training-record.html', pdf: 'jobaids/pdf/ladder-talk-training-record.pdf',
        narration: 'Download the talk script and training record.' },
      { type: 'download', title: 'Field verification sign-off', desc: 'The seven competent person tasks your safety manager observes on site before you are designated.',
        file: 'jobaids/field-verification-signoff.html', pdf: 'jobaids/pdf/field-verification-signoff.pdf',
        narration: 'Download the field verification sign-off.' },

      { type: 'text', heading: 'What\'s next: the exam, then designation',
        body: ['Fifteen questions, about ten minutes. 80% to pass, and the three critical questions must be right. Three tries.',
               'Then your safety manager watches you do the competent person tasks on a live site and signs the field verification. You\'re designated only after that, with your employer\'s authority to take prompt corrective measures.'],
        cite: '1926.32(f)',
        narration: 'That\'s the course. Next is the exam: fifteen questions, about ten minutes. You need eighty percent, and the three critical questions have to be right. Three tries. Then your safety manager watches you do the competent person tasks on a live site and signs the field verification. You\'re designated only after that, with your employer\'s authority to take prompt corrective measures.' }
    ] }
  ],

  kc: {
    title: 'Module 4 knowledge check',
    questions: [
      { id: 'm4-kc1', question: 'On your walk at 7:10 you find a 6 ft stepladder with a split side rail in use on Level 2. As the competent person, what do you do?',
        options: [
          { text: 'Get the worker down, tag it "Do Not Use", withdraw it, log it, and get them a sound ladder', correct: true, fb: 'Right. Mark or tag it immediately and withdraw it until it\'s repaired, and keep the crew working on a good one.' },
          { text: 'Tape the rail and put a note on it to use carefully', correct: false, fb: 'Tape doesn\'t restore the design, and "carefully" isn\'t a fix.' },
          { text: 'Leave it for the end-of-day inspection', correct: false, fb: 'Defective ladders are tagged and withdrawn immediately, not at day\'s end.' }
        ],
        explain: 'Portable ladders with structural defects are immediately marked or tagged "Do Not Use" and withdrawn from service until repaired to original design.',
        cite: '1926.1053(b)(16); (b)(18)' },
      { id: 'm4-kc2', question: 'During your periodic inspection a stepladder has dried drywall mud on three steps and no other damage. Your call?',
        options: [
          { text: 'Tag it out: it\'s defective', correct: false, fb: 'Mud isn\'t a structural defect. It\'s a slipping hazard you can remove.' },
          { text: 'Clean the steps, then it stays in service', correct: true, fb: 'Right. Ladders are kept free of slipping hazards.' },
          { text: 'Use it as is; mud gives better grip', correct: false, fb: 'Dried mud flakes and gets slick. Clean it.' }
        ],
        explain: 'Ladders are maintained free of oil, grease and other slipping hazards. Clean it and keep it in service.',
        cite: '1926.1053(b)(2)' },
      { id: 'm4-kc3', question: 'Nate says his new hires watched a ladder video at the sub\'s office, so they\'re trained. What does Subpart X require?',
        options: [
          { text: 'The video is enough if the sub keeps the sign-in sheet', correct: false, fb: 'A video isn\'t training by a competent person on our site\'s hazards.' },
          { text: 'Training by a competent person on the five topics, including this site\'s hazards, with a record', correct: true, fb: 'Right. Training by a competent person, on the five topics, retrained as necessary. Keep the record.' },
          { text: 'Only the ladder manufacturer can train on ladders', correct: false, fb: 'Maker instructions help, but a competent person trains.' }
        ],
        explain: 'Each employee is trained by a competent person on fall hazards, the protection used, ladder and stair use, load capacities, and the Subpart X standards; retrained as necessary.',
        cite: '1926.1060(a)(1); (b)' },
      { id: 'm4-kc4', question: 'A 26 ft fixed ladder is going up on the exterior to the penthouse. Which of these lets you approve it?',
        options: [
          { text: 'A ladder safety device on the ladder', correct: true, fb: 'Right. One of the three options at 24 ft or more of climb.' },
          { text: 'Nothing: fixed ladders never need fall protection', correct: false, fb: 'At 24 ft of climb or more they do.' },
          { text: 'A sign telling climbers to keep three points of contact', correct: false, fb: 'A sign isn\'t a system. Ladder safety device, SRL with rest platforms, or cage/well.' }
        ],
        explain: 'Fixed ladders with a total climb of 24 ft or more need a ladder safety device, an SRL with rest platforms at ≤ 150 ft intervals, or a cage or well with sections ≤ 50 ft.',
        cite: '1926.1053(a)(19)' }
    ]
  }
});
