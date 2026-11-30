/* ==========================================================================
   Module 5 — On the platform: fall protection and capacity (30 min)
   Voice: Tasha (lead hand, site MEWP supervisor), first person, peer to peer.
   Thread: Ray's beam tie-off (seen in M1, explained here, resolved in M9).
   Capacity machines are this course's fictional examples: always read your own decal.
   ========================================================================== */
COURSE.addModule({
  id: 'm5', num: 5, title: 'On the platform: fall protection and capacity', minutes: 30,
  build: 'Storyline',
  tagline: 'Tie to the platform, never the building. Capacity is people + tools + materials.',
  hero: 'img_m5_hero',
  objectives: [
    'Use the right fall protection for the machine: guardrails on scissor lifts; a full-body harness and short lanyard attached to the platform anchor on boom lifts.',
    'Explain why tying off to an adjacent structure is prohibited, and how the catapult effect throws an unsecured worker.',
    'Stand on the platform floor: no climbing rails, planks or ladders.',
    'Check a planned load (people, tools and materials) against the rated capacity, occupant limit, extension-deck limit and wind rating before loading.'
  ],
  citations: ['1926.453(b)(2)(iii)', '1926.453(b)(2)(iv)', '1926.453(b)(2)(v)', '1926.453(b)(2)(vi)', '1926.502(d)', '1926.502(d)(16)(iii)',
              '1926.451(g)(1)', '1926.451(g)(4)', 'OSHA Hazard Alert 3842 (scissor lifts)', 'OSHA memo, Aug 22 2011 (aerial lift tie-off)', 'ANSI/SAIA A92.20', 'ANSI/SAIA A92.22'],
  lessons: [

    /* ------------------------------------------------------------------ */
    { id: 'm5-l1', title: 'Decide first: Ray ties to the beam', minutes: 7, blocks: [
      { type: 'hero', kicker: 'Module 5 · On the platform', title: 'Fall protection and capacity',
        text: 'The basket has a guardrail and a tie-off point for a reason. Let\'s talk about using the right one.',
        media: 'img_m5_hero',
        narration: 'Module five. Up on the platform, two things keep you there: what you\'re tied to, and how much you loaded. Let\'s start with Ray.',
        sb: { visual: 'Banner photo: worker in a boom-lift basket, harness on, lanyard to the platform.', search: 'boom lift worker harness basket', build: 'Rise banner block.' } },

      { type: 'quote', speaker: 'ray', mood: 'proud',
        text: 'I clip to the steel because it\'s stronger than that little ring. That beam could hold a truck.',
        narration: 'I clip to the steel because it\'s stronger than that little ring. That beam could hold a truck.' },

      { type: 'mcq', id: 'm5-decide-beam',
        question: 'Ray is setting curtain-wall clips from the 60-ft boom. He\'s in a harness, lanyard clipped to the building\'s spandrel beam, not the platform anchor. Your call?',
        options: [
          { text: 'Fine. The beam is stronger than any anchor on the basket.', correct: false,
            fb: 'Strength isn\'t the question. The beam stays put; the basket doesn\'t. If the boom drifts, drops or drives, Ray is pulled out of the basket or left hanging off the building.' },
          { text: 'Fine for a quick task, as long as the boom doesn\'t move.', correct: false,
            fb: 'He\'s going to move it. That\'s what a boom is for. And the rule has no time limit.' },
          { text: 'Unclip from the beam and clip to the platform anchor before anything else moves.', correct: true,
            fb: 'Right. On a boom lift you tie to the anchor the manufacturer put on the platform. Belting off to an adjacent structure is prohibited. <cite>1926.453(b)(2)(iii)</cite>' }
        ],
        explain: 'Tie to the boom or basket, at the manufacturer\'s anchor. Never to an adjacent pole, structure or equipment.',
        cite: '1926.453(b)(2)(iii)',
        narration: 'Ray\'s in a harness, lanyard clipped to the spandrel beam instead of the platform anchor. What do you do?',
        sb: { visual: 'Art assets/art/m5-anchor-beam.svg behind the question.', search: 'boom lift basket worker lanyard beam', build: 'Storyline: pick-one, feedback layer per choice. Variable m5_decide stores the choice for the M9 debrief.' } },

      { type: 'art', src: 'assets/art/m5-anchor-beam.svg', alt: 'Worker in a boom-lift basket with his lanyard clipped to a building steel beam instead of the platform anchor.',
        caption: 'Strong anchor, wrong place. The basket moves; the beam doesn\'t.' },

      { type: 'dialogue', title: 'Crew talk: "stronger than that little ring"',
        lines: [
          { speaker: 'tasha', text: 'Ray, what happens to you if the boom creeps down six inches?' },
          { speaker: 'ray', text: 'Nothing. I\'m clipped to the beam.' },
          { speaker: 'tasha', text: 'Right. The basket goes down, you don\'t. Now the lanyard\'s pulling you up and over the rail.' },
          { speaker: 'ray', text: 'Boom doesn\'t creep.' },
          { speaker: 'tasha', text: 'And if Nina\'s crew backs the telehandler into the chassis? Clip to the ring. It\'s rated for you, and it goes where you go.' }
        ],
        narration: 'Ray, what happens to you if the boom creeps down six inches? Nothing, I\'m clipped to the beam. Right. The basket goes down, you don\'t. Now the lanyard is pulling you up and over the rail. Boom doesn\'t creep. And if Nina\'s crew backs the telehandler into the chassis? Clip to the ring. It\'s rated for you, and it goes where you go.',
        sb: { visual: 'Tasha and Ray avatars at the base of the boom lift.', search: 'construction workers talking boom lift', build: 'Storyline dialogue slide, click-to-advance.' } },

      { type: 'callout', variant: 'receipt', title: 'The receipt', cite: '1926.453(b)(2)(iii)',
        body: 'Belting off to an adjacent pole, structure or equipment while working from an aerial lift is not permitted. Your lanyard goes to the boom or basket, at the anchor the manufacturer provides.',
        narration: 'Belting off to an adjacent pole, structure or equipment while working from an aerial lift is not permitted. Your lanyard goes to the boom or basket, at the anchor the manufacturer provides.' },

      { type: 'callout', variant: 'field-check', title: 'Field check', input: true,
        body: 'Where is the anchor on the boom lift you run most? Floor plate, rail bracket, labeled ring? If you had to think about it, write down where you\'ll look tomorrow.',
        narration: 'Where is the anchor on the boom lift you run most? If you had to think about it, write down where you\'ll look tomorrow.' },

      { type: 'testout', id: 'm5-testout-fp', title: 'You probably already know this',
        text: 'This lesson covers fall protection on scissors and booms. Get all three right and you can skip to the capacity check.',
        skips: ['m5-l2'],
        questions: [
          { question: 'On a scissor lift with complete guardrails and a closed gate, federal OSHA requires…', options: [
            { text: 'Guardrails. A harness is needed only if the manufacturer or your employer requires one.', correct: true, fb: 'Right. Scissor lifts are treated as mobile scaffolds; the guardrail is the system.' },
            { text: 'A harness and lanyard tied to the top rail', correct: false, fb: 'No. And never tie to a rail unless it\'s the manufacturer\'s labeled anchor.' },
            { text: 'Nothing under 20 feet', correct: false, fb: 'Scaffold fall protection applies above 10 feet, and scissors come with guardrails anyway.' }] },
          { question: 'On a boom lift, where does your lanyard go?', options: [
            { text: 'The building steel, if it\'s within reach', correct: false, fb: 'Never. No belting off to adjacent structures.' },
            { text: 'The manufacturer\'s anchor on the platform', correct: true, fb: 'Right. It moves with you.' },
            { text: 'The top rail of the basket', correct: false, fb: 'The rail isn\'t an anchor unless the manufacturer labels it as one.' }] },
          { question: 'Your boom basket is a foot short of the work. What do you do?', options: [
            { text: 'Stand on the midrail for that last foot', correct: false, fb: 'Climbing the rails puts your center of gravity over the edge. Stand on the floor.' },
            { text: 'Put a bucket on the floor and stand on it', correct: false, fb: 'No planks, ladders or other devices as a work position.' },
            { text: 'Reposition the platform', correct: true, fb: 'Right. Move the machine, not your feet.' }] }
        ],
        narration: 'This lesson covers fall protection on scissors and booms. Get all three right and you can skip to the capacity check.',
        sb: { visual: 'Three quick questions on a clipboard graphic.', search: 'n/a', build: 'Storyline quiz (3 MC). All correct → jump to m5-l3 and mark m5-l2 complete.' } }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm5-l2', title: 'Guardrails, harness, lanyard, anchor', minutes: 10, blocks: [
      { type: 'tabs', items: [
        { title: 'Scissor lift', media: 'img_scissor_lift',
          body: 'OSHA treats a scissor as a mobile scaffold. The guardrail is your fall protection: top rail, midrail, gate closed. If the manufacturer provides anchors and your employer requires a harness, clip only to those. <cite>1926.451(g)(1)</cite>' },
        { title: 'Boom lift', media: 'img_boom_lift',
          body: 'Full-body harness, short lanyard, clipped to the platform anchor, every time you\'re up. The rule says "boom or basket"; the manufacturer\'s anchor is where. <cite>1926.453(b)(2)(v)</cite>' },
        { title: 'Body belt?',
          body: 'A belt can only be used in restraint, where the tether is short enough that you can\'t reach a fall. It\'s never allowed to arrest a fall. On our jobs: harness, every time. <cite>1926.502(d)</cite>' }
      ],
        narration: 'Scissor or boom, the answer is different. On a scissor, the guardrail is the system. On a boom, it\'s a full-body harness and a short lanyard to the platform anchor. A body belt can only restrain you; it can never be what catches a fall. On our jobs, it\'s a harness, every time.',
        sb: { visual: 'Three tabs with photos of a scissor lift and a boom lift; third tab an icon of a crossed-out body belt.', search: 'scissor lift guardrails; boom lift harness', build: 'Rise Tabs block.' } },

      { type: 'anchorjudge', id: 'm5-tieoff-sort', title: 'Good to go, or unclip and fix?',
        prompt: 'Seven setups from around Riverside. Sort each one.',
        buckets: [
          { id: 'ok', label: 'Good to go', hint: 'Right system, right attachment point' },
          { id: 'fix', label: 'Unclip and fix', hint: 'Wrong attachment point' }
        ],
        items: [
          { text: 'Boom basket: lanyard on the labeled platform anchor', art: 'assets/art/m5-anchor-platform.svg', bucket: 'ok',
            fb: 'Good to go. The manufacturer\'s anchor moves with the basket and is rated for the job. <cite>1926.453(b)(2)(v)</cite>' },
          { text: 'Boom basket: lanyard on the building beam', art: 'assets/art/m5-anchor-beam.svg', bucket: 'fix',
            fb: 'Fix it. If the boom moves, he\'s pulled out of the basket. No belting off to adjacent structures. <cite>1926.453(b)(2)(iii)</cite>' },
          { text: 'Boom basket: lanyard hooked over the top rail', art: 'assets/art/m5-anchor-toprail.svg', bucket: 'fix',
            fb: 'Fix it. The rail is built to keep you in, not to catch a fall. Clip to the anchor unless the manufacturer labels the rail as one.' },
          { text: 'Boom basket: lanyard to the light pole next to the lift', art: 'assets/art/m5-anchor-pole.svg', bucket: 'fix',
            fb: 'Fix it. A pole is an adjacent structure. Same problem as the beam. <cite>1926.453(b)(2)(iii)</cite>' },
          { text: 'Boom basket: one worker clipped to the other\'s back D-ring', art: 'assets/art/m5-anchor-coworker.svg', bucket: 'fix',
            fb: 'Fix it. A person is not an anchor. If one goes, both go. Each person gets their own anchor point.' },
          { text: 'Boom basket: lanyard choked around the boom tube below the platform', art: 'assets/art/m5-anchor-boom.svg', bucket: 'fix',
            fb: 'Fix it. Not a designated anchor, and it lets you fall past the floor. Use the anchor the manufacturer marked.' },
          { text: 'Scissor lift: complete guardrails, gate closed, both workers inside', art: 'assets/art/m5-anchor-scissor.svg', bucket: 'ok',
            fb: 'Good to go. On a scissor, the guardrail is the fall protection. Keep the gate closed and both feet on the deck. <cite>1926.451(g)(1)</cite>' }
        ],
        narration: 'Seven setups from around Riverside. For each one, is it good to go, or do you unclip and fix it?',
        sb: { visual: 'Card per setup using the illustrated m5-anchor-*.svg art; two drop zones.', search: 'boom lift harness lanyard anchor',
              build: 'Storyline drag-and-drop: drop targets Good to go / Unclip and fix; feedback layer per item. Variable m5_tieoffScore counts correct. Mobile: tap item, then tap target.' } },

      { type: 'text', heading: 'The catapult effect',
        body: 'A boom is a long lever. When a wheel drops into a pothole or the boom stops hard, the basket whips, much farther than the chassis moved. An unclipped worker gets thrown out. A short lanyard to the platform anchor keeps you in the basket.',
        narration: 'A boom is a long lever. When a wheel drops into a pothole, or the boom stops hard, the basket whips. It moves a lot farther than the chassis did. An unclipped worker gets thrown out. A short lanyard to the platform anchor keeps you in the basket.' },

      { type: 'art', src: 'assets/art/m5-catapult.svg', alt: 'Three panels: a boom lift drives toward a pothole; the wheel drops and the basket whips up; the worker stays in the basket on a short lanyard to the platform anchor.',
        caption: 'Wheel drops a few inches, basket whips a few feet. Clipped short to the platform, you stay in.',
        sb: { visual: 'Three-panel illustration assets/art/m5-catapult.svg.', search: 'n/a (custom illustration)', build: 'Storyline: three states on one image, Next button animates panels 1→3 (or motion path on the basket).' } },

      { type: 'callout', variant: 'tip', title: 'Short and adjustable',
        body: 'Adjust the lanyard so you can reach your work but can\'t go over the rail. Shorter is better: in restraint you never fall at all. If you use an SRL in the basket, it has to be one the manufacturer allows.',
        narration: 'Adjust the lanyard so you can reach your work but can\'t go over the rail. Shorter is better. In restraint, you never fall at all. If you use a self-retracting lifeline in the basket, it has to be one the manufacturer allows.' },

      { type: 'cards', title: 'Myth or field truth: up on the platform', mode: 'myth', cards: [
        { front: '"The guardrail is enough on a boom lift."', back: 'Myth. On a boom you\'re tied to the platform anchor at all times, because the basket can whip.', verdict: 'myth', cite: '1926.453(b)(2)(v)' },
        { front: '"Stand on the midrail for that last foot of reach."', back: 'Myth. Stand firmly on the floor. No sitting or climbing on the rails, no planks or ladders. Reposition the platform.', verdict: 'myth', cite: '1926.453(b)(2)(iv)' },
        { front: '"A body belt is fine on an aerial lift."', back: 'Only as restraint, where you can\'t reach a fall. Never for fall arrest since 1998. Our rule: harness.', verdict: 'myth', cite: '1926.502(d)' },
        { front: '"On a scissor with good rails, you don\'t have to tie off."', back: 'Field truth under federal OSHA, unless the manufacturer or your employer requires it. Then only to their anchors.', verdict: 'truth', cite: 'OSHA Hazard Alert 3842' },
        { front: '"Clip to your buddy if there\'s only one anchor."', back: 'Myth. One person per anchor point unless the manufacturer rates it for two. A person is never an anchor.', verdict: 'myth' }
      ],
        narration: 'Myth or field truth. Flip each card and decide before you read the back.',
        sb: { visual: 'Flashcards with MYTH / FIELD TRUTH stamp on the back.', build: 'Rise Flashcard Grid block.' } },

      { type: 'video', media: 'vid_m5', caption: 'Fall protection in a boom lift.',
        watchFor: 'Watch where the lanyard is attached and how short it is.',
        narration: 'Short one. Watch where the lanyard goes and how short it\'s adjusted.' },

      { type: 'continue' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm5-l3', title: 'The capacity check: people + tools + materials', minutes: 13, blocks: [
      { type: 'quote', speaker: 'nina', mood: 'proud',
        text: 'That unit\'s 280 pounds. Me, Andre, the cups and our bags. We\'ve done heavier.',
        narration: 'That unit\'s two hundred eighty pounds. Me, Andre, the cups and our bags. We\'ve done heavier.' },

      { type: 'text', heading: 'Read the decal, then do the math',
        body: ['Rated capacity covers <b>everything</b> on the platform: people, tools, materials. It comes with an occupant limit, and sometimes a different limit outdoors or on the extension deck.',
               'Don\'t guess weights. Ask. Packaging and delivery tickets have them.'],
        narration: 'Rated capacity covers everything on the platform: people, tools, materials. It comes with an occupant limit, and sometimes a different limit outdoors or on the extension deck. Don\'t guess weights. Ask. Packaging and delivery tickets have them.' },

      { type: 'table', title: 'This course\'s example machines (read your own decal)',
        headers: ['Machine', 'Rated load', 'Occupants', 'Notes'],
        rows: [
          ['60-ft telescopic boom', '500 lb unrestricted · 1,000 lb restricted', '2 · 3', 'Restricted rating only inside the smaller restricted envelope on the decal'],
          ['32-ft electric scissor', '700 lb', '2 indoor · 1 outdoor', 'Extension deck 250 lb; outdoor use only within its rated wind speed']
        ],
        note: 'Fictional machines for practice. Your machine\'s numbers are on its capacity decal and in its manual.',
        narration: 'Here are the two machines we\'ll work with. They\'re made-up examples. Your real numbers are on your machine\'s decal.',
        sb: { visual: 'Two capacity decals drawn as jobsite placards.', search: 'aerial work platform capacity decal', build: 'Rise table block.' } },

      { type: 'scenario', id: 'm5-cap-boom', title: 'Capacity check: Nina\'s glass unit',
        intro: 'North face, Level 3. The set point is 20 ft out past the planter, outside the restricted envelope. Weights: Nina 165 lb, Andre 190 lb, glass unit 280 lb, vacuum lifter 35 lb, tool bags 20 lb.',
        start: 'b1',
        narration: 'North face, level three. The set point is twenty feet out past the planter, outside the restricted envelope. Nina weighs one sixty-five, Andre one ninety. The glass unit is two eighty, the vacuum lifter thirty-five, tool bags twenty.',
        sb: { visual: 'Boom lift at the north face; decal "500 LB UNRESTRICTED · 1000 LB RESTRICTED"; scale graphic that fills as items are added.', search: 'boom lift glazing curtain wall',
              build: 'Storyline: number variables RatedLoad (500 or 1000 by mode), PlatformLoad = sum of selected items; true/false Over = PlatformLoad > RatedLoad; Persons ≤ MaxPersons. Load bar graphic tied to PlatformLoad. Each choice sets PlatformLoad and branches.' },
        nodes: {
          b1: { speaker: 'nina',
            text: 'Nina: "Let\'s load it all and go. One trip." What\'s your plan?',
            choices: [
              { text: 'Load it all: Nina, Andre, glass, lifter, bags.', next: 'over690', tone: 'bad',
                fb: '165 + 190 + 280 + 35 + 20 = <b>690 lb</b>. Unrestricted rating is 500. That\'s 190 lb over at full reach. <cite>1926.453(b)(2)(vi)</cite>' },
              { text: 'Leave Nina on the ground: Andre, glass, lifter, bags.', next: 'over525', tone: 'ok',
                fb: '190 + 280 + 35 + 20 = <b>525 lb</b>. Still 25 lb over. Close isn\'t under.' },
              { text: 'Move the chassis so the set point is inside the restricted envelope, select restricted mode per the manual, then load both glaziers and the unit.', next: 'restricted', tone: 'good',
                fb: '690 lb against a 1,000 lb restricted rating, 2 people of 3 allowed. Legal, if the set point is truly inside the restricted envelope.' }
            ] },
          over690: { speaker: 'tasha',
            text: 'The lift\'s load sensing alarms on the ground and won\'t elevate. Andre says he knows how to "trick" it by loading after it\'s up. Now what?',
            choices: [
              { text: 'No. Nobody defeats load sensing. Rework the plan.', next: 'b1retry', tone: 'good',
                fb: 'Right. Load sensing is required on most new MEWPs for a reason. A sensor you work around protects nobody.' },
              { text: 'Let him. It\'s only a few lifts.', next: 'endbad', tone: 'bad',
                fb: 'Overload at full reach is how booms tip and structures crack. And on older machines with no sensor, nothing warns you at all.' }
            ] },
          over525: { speaker: 'nina',
            text: 'Nina: "Twenty-five pounds? Drop a tool bag, then." What do you say?',
            choices: [
              { text: 'No trimming to the line. Reposition into the restricted envelope and load it properly.', next: 'restricted', tone: 'good',
                fb: 'Good. Trimming to exactly the rating with zero margin, at full reach, with a 280 lb sail in the wind, is a bad bet. Change the setup, not the paperwork.' },
              { text: 'Fine: drop one bag, 505 lb. Close enough.', next: 'endbad', tone: 'bad',
                fb: '505 is still over 500. "Load limits specified by the manufacturer shall not be exceeded." Not "mostly." <cite>1926.453(b)(2)(vi)</cite>' }
            ] },
          b1retry: { speaker: 'nina',
            text: 'Nina, a little cooler: "Okay, supervisor. Your plan?"',
            choices: [
              { text: 'Reposition into the restricted envelope, restricted mode, both glaziers and the unit.', next: 'restricted', tone: 'good',
                fb: '690 lb of 1,000 lb, 2 people of 3. And the set point inside the envelope the decal shows.' }
            ] },
          restricted: { speaker: 'tasha',
            text: 'Chassis moved, mats down, restricted mode set. One more thing before they go up: the glass unit is a big flat panel. Wind reads 18 mph, gusting 25. The machine is rated to 28 mph.',
            choices: [
              { text: 'Gusts are inside the rating, but a 280 lb panel acts like a sail. Check the manual for limits on carrying sheet material, and stop if gusts climb.', next: 'endgood', tone: 'good',
                fb: 'Right. The wind rating is for the machine as built. A big panel catches a lot more wind than two people do. Follow the manufacturer\'s limits for carrying panels.' },
              { text: 'Under 28, we\'re good. Go.', next: 'endok', tone: 'ok',
                fb: 'Technically under. But you didn\'t think about the panel. Big flat loads change what the wind does to the platform.' }
            ] },
          endgood: { end: true, outcome: 'good', title: 'Set, loaded, legal',
            text: 'People, tools and glass added up, checked against the right rating for where the platform is, and the wind thought through. That\'s a capacity check.', cite: '1926.453(b)(2)(vi)' },
          endok: { end: true, outcome: 'ok', title: 'Legal, but you got lucky',
            text: 'The weight was right. The wind call was thin. Next time, ask what a big panel does to the platform before it goes up.', cite: 'ANSI/SAIA A92.22' },
          endbad: { end: true, outcome: 'bad', title: 'Over capacity at full reach',
            text: 'Overloading a boom at full reach is a tip-over waiting for a gust or a bump. Rework the plan: restricted envelope, smaller load, or a different machine.', cite: '1926.453(b)(2)(vi)' }
        } },

      { type: 'scenario', id: 'm5-cap-scissor', title: 'Capacity check: Vic\'s scissor',
        intro: '32-ft scissor in the atrium: 700 lb rated, 2 occupants indoors, extension deck 250 lb. Vic 230 lb, Dee 160 lb, conduit bundle 120 lb, wire spool 90 lb, tool bag and bender 45 lb.',
        start: 's1',
        narration: 'Thirty-two foot scissor in the atrium. Seven hundred pounds rated, two occupants indoors, extension deck two fifty. Vic weighs two thirty, Dee one sixty. Conduit bundle one twenty, wire spool ninety, tool bag and bender forty-five.',
        sb: { visual: 'Top view of the scissor deck with the extension deck shaded; drag items onto the deck in the HTML version is shown as choices here.', search: 'scissor lift extension deck electrician conduit',
              build: 'Storyline: PlatformLoad = 230+160+120+90+45 = 645; ExtDeckLoad by choice; Over = PlatformLoad > 700 OR ExtDeckLoad > 250 OR (Outdoor AND Persons > 1).' },
        nodes: {
          s1: { speaker: 'vic',
            text: 'Vic: "Total\'s 645. We\'re under 700. Dee, take the conduit and the spool out on the extension so I can work the main deck." Okay?',
            choices: [
              { text: 'Yes. Total is under 700.', next: 'ext', tone: 'bad',
                fb: 'Total is fine. The extension deck isn\'t: Dee 160 + conduit 120 + spool 90 = <b>370 lb</b> on a deck rated 250.' },
              { text: 'Total is fine, but keep the extension deck under 250: Dee out there with the tool bag only (205 lb), material on the main deck.', next: 'out', tone: 'good',
                fb: '160 + 45 = 205 lb on the extension, 645 lb total. Both limits met.' }
            ] },
          ext: { speaker: 'tasha',
            text: 'You catch it while they\'re loading. Fix?',
            choices: [
              { text: 'Material on the main deck, Dee with the tool bag on the extension: 205 lb.', next: 'out', tone: 'good',
                fb: 'Good catch. Two limits on one machine: total and extension deck.' }
            ] },
          out: { speaker: 'marco',
            text: 'Marco radios: "Vic, when you\'re done, take that scissor out to the north canopy and both of you hang the light brackets." The decal says 1 occupant outdoors.',
            choices: [
              { text: 'Only one person goes up outdoors on this machine, and only within its wind rating. Second person stays on the ground.', next: 'sgood', tone: 'good',
                fb: 'Right. Some scissors carry fewer people outdoors because wind adds load. The decal\'s outdoor number is the number.' },
              { text: 'Same machine, same 700 lb. Both go.', next: 'sbad', tone: 'bad',
                fb: 'The outdoor rating is lower for a reason: wind pushes on people and material. Indoor numbers don\'t carry outside.' }
            ] },
          sgood: { end: true, outcome: 'good', title: 'Every limit checked',
            text: 'Total load, extension deck, occupant count indoors and outdoors. Four numbers, one decal. That\'s the whole check.', cite: '1926.454(a)(4); ANSI/SAIA A92.20' },
          sbad: { end: true, outcome: 'bad', title: 'Indoor numbers outdoors',
            text: 'The outdoor occupant limit isn\'t a suggestion. Read the decal for where you are, not where you were.', cite: 'ANSI/SAIA A92.20' }
        } },

      { type: 'checklist', id: 'm5-cap-checklist', title: 'Capacity check: before you load',
        items: [
          'Read the capacity decal out loud: rated load and occupant limit',
          'Restricted or unrestricted? Is the work point inside that envelope?',
          'Add it up: people + tools + materials (real weights)',
          'Extension deck has its own limit',
          'Outdoors: occupant limit and rated wind speed',
          'Big flat panels catch wind: check the manual',
          'Load sensing alarm? Unload. Never bypass it'
        ],
        narration: 'Here\'s the check, start to finish. Seven lines. Takes a minute.' },

      { type: 'callout', variant: 'monday', title: 'Monday',
        body: 'Before anything goes on the platform, read the capacity decal out loud to your crew: rated load, occupants, indoor or outdoor. Then add up what\'s going up.',
        narration: 'Monday. Before anything goes on the platform, read the capacity decal out loud to your crew. Rated load, occupants, indoor or outdoor. Then add up what\'s going up.' },

      { type: 'reflect', id: 'm5-reflect', prompt: 'When was the last time you actually added up what was on a platform? What would make it a habit on your crew?',
        placeholder: 'Private. Only you see this.' }
    ] }
  ],

  kc: {
    title: 'Module 5 knowledge check',
    questions: [
      { id: 'm5-kc1', question: 'Working from a boom lift, where does your lanyard attach?',
        options: [
          { text: 'The manufacturer\'s anchor on the platform', correct: true, fb: 'Right. It moves with the basket.' },
          { text: 'The nearest structural steel', correct: false, fb: 'No belting off to adjacent structures.' },
          { text: 'The top rail', correct: false, fb: 'Not unless the manufacturer labels it as an anchor.' }
        ],
        explain: 'Tie to the boom or basket at the manufacturer\'s anchor; belting off to an adjacent pole, structure or equipment is prohibited.',
        cite: '1926.453(b)(2)(iii), (v)' },
      { id: 'm5-kc2', question: 'A boom rated 500 lb unrestricted. Two workers (180 and 210 lb), tools 25 lb, materials 110 lb. Unrestricted?',
        options: [
          { text: 'Yes: 390 lb of people is under 500', correct: false, fb: 'Capacity covers tools and materials too.' },
          { text: 'No: 525 lb is over 500', correct: true, fb: '180 + 210 + 25 + 110 = 525 lb. Lighten it or use the restricted rating inside its envelope.' },
          { text: 'Yes, if the load sensor doesn\'t alarm', correct: false, fb: 'The decal decides, not whether the sensor trips.' }
        ],
        explain: 'Rated capacity includes people, tools and materials. Manufacturer load limits must not be exceeded.',
        cite: '1926.453(b)(2)(vi)' },
      { id: 'm5-kc3', question: 'Dee can\'t quite reach the sprinkler hanger from the scissor. Best move?',
        options: [
          { text: 'Lower, reposition the lift, raise again', correct: true, fb: 'Right. Move the machine, keep your feet on the deck.' },
          { text: 'Step up on the midrail', correct: false, fb: 'Never stand on the rails.' },
          { text: 'Set a stepladder on the deck', correct: false, fb: 'No ladders or planks on the platform.' }
        ],
        explain: 'Stand firmly on the platform floor. Don\'t sit or climb on the rails or use planks, ladders or other devices to gain height.',
        cite: '1926.453(b)(2)(iv); OSHA Hazard Alert 3842' },
      { id: 'm5-kc4', question: 'Why does a short lanyard to the platform anchor matter on a boom lift?',
        options: [
          { text: 'The basket can whip and throw you out (catapult effect)', correct: true, fb: 'Right. A bump at the wheels becomes a big jolt at the basket.' },
          { text: 'It\'s required only above 25 feet', correct: false, fb: 'There\'s no height exemption. Tie off whenever you\'re in a boom basket.' },
          { text: 'It keeps the boom from moving', correct: false, fb: 'It keeps you in the basket when the boom moves.' }
        ],
        explain: 'Employees tie off at all times in an aerial lift; a short lanyard to the boom or basket keeps them in the platform if it jolts.',
        cite: '1926.453(b)(2)(v); OSHA memo Aug 22 2011' }
    ]
  }
});
