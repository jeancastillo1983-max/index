/* ==========================================================================
   Module 4 — Inspect, tag out and train the crew (15 min · Storyline + Rise)
   Voice: Tasha (lead hand, competent person), first person, peer to peer.
   Facts: docs/ladders-stairways/BUILD-SPEC.md §7 (1926.1053(a)(18)–(24), (b)(15)–(18), 1926.1060, 1926.501(b)(4)).
   ========================================================================== */
COURSE.addModule({
  id: 'm4', num: 4, title: 'Inspect, tag out and train the crew', minutes: 15,
  build: 'Storyline + Rise',
  tagline: 'A bad ladder you leave on the rack is a ladder somebody climbs.',
  hero: 'img_m4_hero',
  objectives: [
    'Inspect a portable ladder and decide: keep it in service, or tag it "Do Not Use" and withdraw it until it is repaired to original design.',
    'Recognize when a fixed ladder needs a ladder safety device, SRL, or cage and well (24 ft climb), and guard an open roof hatch.',
    'Foremen: train each worker as a competent person on the five topics in 1926.1060, and know when to retrain.'
  ],
  citations: ['29 CFR 1926.1053(b)(15)', '29 CFR 1926.1053(b)(16)–(18)', '29 CFR 1926.1053(a)(12)', '29 CFR 1926.1053(a)(18)–(19)', '29 CFR 1926.1053(a)(24)',
              '29 CFR 1926.501(b)(4)', '29 CFR 1926.1060(a)–(b)', '29 CFR 1926.32(f)', 'ANSI A14 duty ratings'],
  jobAids: [
    { title: 'Pre-use ladder inspection + tag-out', file: 'jobaids/ladder-pre-use-inspection.html', pdf: 'jobaids/pdf/ladder-pre-use-inspection.pdf',
      desc: 'Every worker, every ladder, every use. Remove-if criteria for step and extension ladders, the tag-out steps, and the competent person\'s periodic log.' },
    { title: 'Ladder & stairway talk + training record', file: 'jobaids/ladder-talk-training-record.html', pdf: 'jobaids/pdf/ladder-talk-training-record.pdf',
      desc: 'For foremen: a 10-minute talk that covers all five 1926.1060 topics, the training record, and when to retrain.' }
  ],

  lessons: [
    /* ------------------------------------------------------------------ */
    { id: 'm4-l1', title: 'Decide first: in service or tag it out', minutes: 5, blocks: [
      { type: 'hero', kicker: 'Module 4 · Inspect, tag out and train', title: 'In service or tag it out',
        text: 'Friday, 6:50 a.m. Ten ladders on the Level 1 rack. Before I tell you what I look for, you sort them.',
        media: 'img_m4_hero',
        narration: 'Module four. Friday, ten to seven. Ten ladders on the rack in the Level 1 lobby, and the crews pick them up at seven. Before I tell you what I look for, you sort them.',
        sb: { visual: 'Banner photo: ladders on a jobsite rack, or worker inspecting a ladder (PPE on).', search: 'construction ladder inspection worker', build: 'Rise banner block.' } },

      { type: 'sort', id: 'm4-sort-rack', title: 'The Friday rack: in service or tag it out?',
        prompt: 'Tap each ladder, then tap where it goes. Two minutes, same as I had.',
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
          { text: 'Wood ladder painted solid orange, both rails', art: 'assets/art/equip-ladder-paint.svg', bucket: 'out',
            fb: 'Opaque paint hides cracks and rot. Wood ladders get labels on one face only. Tag it out. 1926.1053(a)(12).' },
          { text: '8 ft stepladder: drywall mud caked on three steps, otherwise sound', art: 'assets/art/equip-ladder-mud.svg', bucket: 'in',
            fb: 'Trick one. Mud is a slipping hazard, not a defect. Scrape it clean, then it goes back in service. 1926.1053(b)(2).' },
          { text: 'Aluminum extension ladder: rung joints white and pitted with corrosion', art: 'assets/art/equip-ladder-corroded.svg', bucket: 'out',
            fb: 'Corroded components are on the defect list. Pitted joints fail under load. Tag it out. 1926.1053(b)(16).' }
        ],
        narration: 'Tap each ladder, then tap where it goes. In service, or tag it out. Two minutes, same as I had.',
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

      { type: 'callout', variant: 'tip', title: 'Foreman: who inspects, and when',
        body: 'Every worker checks the ladder before they climb. A competent person also inspects periodically and after anything that could affect it: a fall, a vehicle strike, a drop off the truck. Write it down so you can show it.',
        cite: '1926.1053(b)(15)',
        narration: 'Foremen, this one\'s yours. Every worker checks their ladder before they climb. On top of that, a competent person inspects periodically, and after anything that could hurt the ladder: a fall, a lift running into it, a drop off the truck. Write it down so you can prove it.' },

      { type: 'video', media: 'vid_m4', caption: 'From CPWR, the Center for Construction Research and Training.',
        watchFor: 'Listen for which ladder problems show up most in construction falls. Most of them are things a 60-second check catches.',
        narration: `This one is from CPWR, the construction research center. Listen for which ladder problems keep showing up in construction falls. Most of them, a sixty-second check catches.`,
        sb: { visual: 'Embedded YouTube video with branded title-card poster.', search: 'n/a (web video)', build: 'Rise: Multimedia > Embed (YouTube). Storyline: Web Object.' } },
      { type: 'continue', label: 'Up to the roof hatch' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm4-l2', title: 'The fixed ladder to the roof hatch', minutes: 3, blocks: [
      { type: 'quote', speaker: 'marco', mood: 'calm',
        text: 'Roof inspector\'s coming at ten. The only way up is the fixed ladder to the hatch. Is that thing legal, or do I need a cage?',
        narration: 'Roof inspector\'s coming at ten. The only way up is the fixed ladder to the hatch. Is that thing legal, or do I need a cage?' },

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
        question: 'The roof ladder climb is about 12 ft. The inspector goes up at 10:00 with Marco. What\'s the one thing you make sure of before they climb?',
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
    { id: 'm4-l3', title: 'The crew talk', minutes: 7, blocks: [
      { type: 'text', heading: 'Training is a competent person\'s job',
        body: ['Everyone who uses ladders and stairways gets trained, and the trainer has to be a competent person: someone who can spot the hazards and has the authority to fix them.',
               'Five topics. Not a video and a signature: a conversation, a demo, and you watching them do it.'],
        cite: '1926.1060(a)(1)',
        narration: 'Here\'s the part the foremen own. Everyone who uses ladders and stairways gets trained, and the trainer has to be a competent person. Someone who can spot the hazards and has the authority to fix them. Five topics. Not a video and a signature. A conversation, a demo, and you watching them do it.' },

      { type: 'accordion', title: 'The five topics, in plain words',
        items: [
          { title: '1. The fall hazards here', body: 'Our stairs, our ladders, our openings: Stair 2 pans, the mezzanine, the roof hatch. Not generic.' },
          { title: '2. The fall protection we use', body: 'How the stair rails, landing guardrails and hatch rail go up, get maintained and come down, and who does it.' },
          { title: '3. Build, use, place, carry', body: 'Picking the ladder, 1:4, 3 ft above, secured, level footing, face it, one hand always, nothing that throws your balance.' },
          { title: '4. Load ratings', body: 'Duty rating covers you, your PPE, your tools and your material. Type I or better on our jobs; Type IA if you carry material.' },
          { title: '5. The rules themselves', body: 'Subpart X: what the standard says, and that it\'s the minimum, not the goal.' }
        ],
        cite: '1926.1060(a)(1)(i)–(v)',
        narration: 'Five topics. The fall hazards on this site. The fall protection we use and how it goes up and comes down. How to pick, place, use and carry a ladder. Load ratings. And the standard itself.',
        sb: { build: 'Rise accordion, 5 rows.' } },

      { type: 'scenario', id: 'm4-crewtalk', title: 'The crew talk: 6:40 a.m., Level 1 lobby', scored: true,
        intro: 'You\'re training Dee and Jules, Nate\'s new hire. Ray is standing by the coffee. Make the calls.',
        start: 'c1',
        narration: 'Six forty a.m. You\'re training Dee and Jules, Nate\'s new hire, on ladders and stairways. Ray\'s by the coffee, listening. Make the calls.',
        sb: { visual: 'Background: assets/art/m4-talk.svg (Tasha and crew at the ladder rack). Avatars per node speaker.', search: 'toolbox talk construction crew ladder', build: 'Storyline: 4 decision slides + 3 end slides. Number variable TalkScore (+choice score). Debrief slide lists each decision with score, area and cite.' },
        nodes: {
          c1: { speaker: 'ray', art: 'assets/art/m4-talk.svg',
            text: '"Tasha, they know how to climb a ladder. Sign the sheet and let\'s get to work."',
            choices: [
              { text: 'Keep it short but real: "Ten minutes. I want to see each of them set one up. Then they\'re yours."', next: 'c2', tone: 'good', score: 10, area: 'Training', cite: '1926.1060(a)',
                fb: 'You kept Ray on side and kept the training real. Ten minutes beats a signature.' },
              { text: 'Sign the sheet for both of them; you\'ll catch them on the floor later.', next: 'c2x', tone: 'bad', score: 0, area: 'Training', cite: '1926.1060(a)(1)',
                fb: 'A signed sheet with no training is a record of nothing. And Jules started today.' },
              { text: 'Hand them the pocket card to read on break.', next: 'c2', tone: 'ok', score: 4, area: 'Training', cite: '1926.1060(a)(1)',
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
            text: 'Ten minutes on Monday, a demo, and a retrain when it slipped. Check your scorecard, then fill in the training record for real.', cite: '1926.1060' },
          endok: { end: true, outcome: 'ok', title: 'Trained, mostly.',
            text: 'The talk happened, but a gap stayed open. Check the scorecard for the calls that cost points.', cite: '1926.1060' },
          endbad: { end: true, outcome: 'bad', title: 'A signature, not training.',
            text: 'The crew learned ladders the way Dee did: by copying. Check the scorecard and replay the talk.', cite: '1926.1060' }
        } },

      { type: 'callout', variant: 'tip', title: 'Foreman: retrain when…',
        body: 'Someone shows you they don\'t have it (top step, one-handed carry, leaned stepladder). The site or the equipment changes (new stair, platform ladder, fixed ladder). Retraining is "as necessary": you decide, and you write it down.',
        cite: '1926.1060(b)',
        narration: 'Foremen, retrain when someone shows you they don\'t have it, or when the site or the equipment changes. The rule says as necessary. That makes it your call, and your record.' },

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

      { type: 'callout', variant: 'monday', title: 'Monday',
        body: 'Print the pre-use inspection and hang it on the ladder rack. Foremen: give the ten-minute talk at the 6:30 huddle, watch each person set a ladder up, and fill in the training record.',
        narration: 'Monday: print the pre-use inspection and hang it on the ladder rack. Foremen: give the ten-minute talk at the huddle, watch each person set one up, and fill in the record.' },

      { type: 'download', title: 'Pre-use ladder inspection + tag-out', desc: 'Remove-if criteria for step and extension ladders, the four tag-out steps, and the competent person\'s periodic log.',
        file: 'jobaids/ladder-pre-use-inspection.html', pdf: 'jobaids/pdf/ladder-pre-use-inspection.pdf',
        narration: 'Download the pre-use ladder inspection.' },
      { type: 'download', title: 'Ladder & stairway talk + training record', desc: 'Foremen: a 10-minute talk covering all five 1926.1060 topics, the training record, and the retraining triggers.',
        file: 'jobaids/ladder-talk-training-record.html', pdf: 'jobaids/pdf/ladder-talk-training-record.pdf',
        narration: 'Foremen, download the talk script and training record.' },

      { type: 'text', heading: 'What\'s next: the exam and your field check',
        body: ['Fifteen questions, about ten minutes. 80% to pass, and the three critical questions must be right. You get three tries.',
               'Then a competent person watches you set up, inspect and climb a ladder on site and signs your field verification. That\'s when you\'re done.'],
        narration: 'That\'s the course. Next is the exam: fifteen questions, about ten minutes. You need eighty percent, and the three critical questions have to be right. You get three tries. After that, a competent person watches you set up, inspect and climb a ladder on site and signs your field verification. That\'s when you\'re done.' }
    ] }
  ],

  kc: {
    title: 'Module 4 knowledge check',
    questions: [
      { id: 'm4-kc1', question: 'You find a 6 ft stepladder with a split side rail on the Level 2 floor at 7:10. What do you do?',
        options: [
          { text: 'Tag it "Do Not Use", take it out of service, and tell the competent person', correct: true, fb: 'Right. Mark or tag it immediately and withdraw it until it\'s repaired.' },
          { text: 'Tape the rail and put a note on it to use carefully', correct: false, fb: 'Tape doesn\'t restore the design, and "carefully" isn\'t a fix.' },
          { text: 'Leave it for the end-of-day inspection', correct: false, fb: 'Defective ladders are tagged and withdrawn immediately, not at day\'s end.' }
        ],
        explain: 'Portable ladders with structural defects are immediately marked or tagged "Do Not Use" and withdrawn from service until repaired to original design.',
        cite: '1926.1053(b)(16); (b)(18)' },
      { id: 'm4-kc2', question: 'A stepladder has dried drywall mud on three steps and no other damage. What\'s the call?',
        options: [
          { text: 'Tag it out: it\'s defective', correct: false, fb: 'Mud isn\'t a structural defect. It\'s a slipping hazard you can remove.' },
          { text: 'Clean the steps, then it stays in service', correct: true, fb: 'Right. Ladders are kept free of slipping hazards.' },
          { text: 'Use it as is; mud gives better grip', correct: false, fb: 'Dried mud flakes and gets slick. Clean it.' }
        ],
        explain: 'Ladders are maintained free of oil, grease and other slipping hazards. Clean it and keep it in service.',
        cite: '1926.1053(b)(2)' },
      { id: 'm4-kc3', question: 'Under Subpart X, who must train workers who use ladders and stairways?',
        options: [
          { text: 'Anyone with an OSHA 10 card', correct: false, fb: 'An OSHA 10 card doesn\'t make someone the competent person trainer.' },
          { text: 'A competent person', correct: true, fb: 'Right. Training by a competent person, on the five topics, with retraining as necessary.' },
          { text: 'The ladder manufacturer', correct: false, fb: 'Maker instructions help, but the employer\'s competent person trains.' }
        ],
        explain: 'Each employee is trained by a competent person on fall hazards, the protection used, ladder and stair use, load capacities, and the Subpart X standards; retrained as necessary.',
        cite: '1926.1060(a)(1); (b)' },
      { id: 'm4-kc4', question: 'A fixed ladder has a total climb of 26 ft. Which of these meets the rule?',
        options: [
          { text: 'A ladder safety device on the ladder', correct: true, fb: 'Right. One of the three options at 24 ft or more of climb.' },
          { text: 'Nothing: fixed ladders never need fall protection', correct: false, fb: 'At 24 ft of climb or more they do.' },
          { text: 'A sign telling climbers to use three points of contact', correct: false, fb: 'A sign isn\'t a system. Ladder safety device, SRL with rest platforms, or cage/well.' }
        ],
        explain: 'Fixed ladders with a total climb of 24 ft or more need a ladder safety device, an SRL with rest platforms at ≤ 150 ft intervals, or a cage or well with sections ≤ 50 ft.',
        cite: '1926.1053(a)(19)' }
    ]
  }
});
